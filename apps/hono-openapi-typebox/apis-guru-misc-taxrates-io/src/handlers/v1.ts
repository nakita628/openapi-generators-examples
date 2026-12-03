import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const v1Handler = new Hono()
  .get(
    '/v1/tax/countrycode',
    describeRoute({
      description:
        "Get request. This method returns all tax rates for country discovered based on country code. The country code must be 2 letters ISO 3166-1 alfa-2 country code (see <a href=\"https://en.wikipedia.org/wiki/List_of_ISO_3166_country_codes\">here</a> for more information). You can use 'filter' parameter to narrow results to selected type of tax\n<p>For US sales tax you can filter the tax rate you want for each state or zip code with one of the following: (they are case sensitive)</p>\n<ul>\n  <li>CombinedRate</li>\n  <li>StateRate</li>\n  <li>CountyRate</li>\n  <li>CityRate</li>\n  <li>SpecialRate</li>\n</ul>\n<pre><code class=\"js\">var taxrates_endpoint = 'tax/countrycode';\n  var taxrates_params = {'domain':'api.taxrates.io', 'country_code':'IE', 'product_code':'C010'};\n  var taxrates_url = '/api/v1/';\n  if ( localStorage.getItem(\"Taxrates_API_Client_Secret\") ){\n  jQuery.support.cors = true;\n  jQuery.ajax({\n      url: taxrates_url+taxrates_endpoint,\n      type: 'get',\n      method: 'get',\n      dataType: \"json\",\n      data: taxrates_params,\n      beforeSend: function (request) {\n              request.withCredentials = true;\n              request.setRequestHeader(\"Authorization\", \"Apikey \" + localStorage.getItem(\"Taxrates_API_Client_Secret\"));\n      },\n      headers: {\n        \"accept\": \"application/json\"\n      },\n      contentType: 'application/json; charset=utf-8',\n      success: function (data) {\n        //Maintain errors inside success because the API may return 200 in general, but different code inside\n          if(data.ErrorCode=='404' || data.ErrorCode=='500'){\n            //Maintain errors here\n            console.log(data.ErrorMessage);\n            return false;\n          }else{\n            var rates = [];\n            var i=0;\n            jQuery.each(data, function(k, v) {\n                if(v.hasOwnProperty(\"taxes\")){\n                    jQuery.each(v.taxes, function(m, w) {\n                        rates[i] = [];\n                        //Only showing standard rate type\n                        if( w.Type == \"standard\" ){\n                            rates[i][0] = w.Country;\n                            rates[i][1] = w.Type;\n                            rates[i][2] = w.data_value;\n                            i++;\n                        }\n                    });\n                }\n            //Now you have all your rates inside rates variable.\n            }).fail(function(xhr) {\n                    //Maintain your errors here\n                    return false;\n            });\n            return true;\n  }else{\n    //Not logged into taxrates.io\n    //Maintain your errors here\n    return false;\n  }</code></pre>\n",
      operationId: 'taxRatesByCountryCode',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                Success: {
                  value: {
                    country_name: '<string>',
                    taxes: [
                      {
                        Country: '<string>',
                        Type: '<string>',
                        data_name: '<string>',
                        data_value: '<string>',
                      },
                      {
                        Country: '<string>',
                        Type: '<string>',
                        data_name: '<string>',
                        data_value: '<string>',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    country_name: Type.Optional(Type.String({ examples: ['<string>'] })),
                    taxes: Type.Optional(
                      Type.Array(
                        Type.Object({
                          Country: Type.Optional(Type.String({ examples: ['<string>'] })),
                          Type: Type.Optional(Type.String({ examples: ['<string>'] })),
                          data_name: Type.Optional(Type.String({ examples: ['<string>'] })),
                          data_value: Type.Optional(Type.String({ examples: ['<string>'] })),
                        }),
                        {
                          examples: [
                            [
                              {
                                Country: '<string>',
                                Type: '<string>',
                                data_name: '<string>',
                                data_value: '<string>',
                              },
                              {
                                Country: '<string>',
                                Type: '<string>',
                                data_name: '<string>',
                                data_value: '<string>',
                              },
                            ],
                          ],
                        },
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Success',
        },
        '404': {
          content: {
            'text/plain': {
              examples: {
                'Country not found. Have you provided correct alpha-2 country code?': { value: '' },
              },
            },
          },
          description: 'Country not found. Have you provided correct alpha-2 country code?',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                'Unexpected error': {
                  value: { code: '<integer>', fields: '<string>', message: '<string>' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Optional(Type.String({ examples: ['<integer>'] })),
                    fields: Type.Optional(Type.String({ examples: ['<string>'] })),
                    message: Type.Optional(Type.String({ examples: ['<string>'] })),
                  }),
                ),
              ),
            },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Tax rates by Country Code',
      tags: ['v1/tax'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          domain: Type.Optional(Type.String({ examples: ['api.taxrates.io'] })),
          country_code: Type.Optional(Type.String({ examples: ['US'] })),
          filter: Type.Optional(Type.String({ examples: [''] })),
          zip: Type.Optional(Type.String({ examples: ['71642'] })),
          'product_codes[]': Type.Optional(Type.String({ examples: ['C010'] })),
          'province ': Type.Optional(Type.String({ examples: [''] })),
          date: Type.Optional(Type.String({ examples: ['2020-09-02'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tax/ip',
    describeRoute({
      description:
        "Get request. This method returns all tax rates for country discovered on either your IP address or IP address param. The IP param is not required. When empty, the taxrates.io will try to discover your IP address and based on this will retrieve the tax rates. You can use 'filter' parameter to narrow results to selected type of tax\n<p>For US sales tax you can filter the tax rate you want for each state or zip code with one of the following: (they are case sensitive)</p>\n<ul>\n  <li>CombinedRate</li>\n  <li>StateRate</li>\n  <li>CountyRate</li>\n  <li>CityRate</li>\n  <li>SpecialRate</li>\n</ul>\n<pre><code class=\"js\">var taxrates_endpoint = 'tax/ip';\n  var taxrates_params = {'domain':'api.taxrates.io', 'ip':'208.80.152.201', 'product_code':'C010'};\n  var taxrates_url = '/api/v1/';\n  if ( localStorage.getItem(\"Taxrates_API_Client_Secret\") ){\n  jQuery.support.cors = true;\n  jQuery.ajax({\n      url: taxrates_url+taxrates_endpoint,\n      type: 'get',\n      method: 'get',\n      dataType: \"json\",\n      data: taxrates_params,\n      beforeSend: function (request) {\n              request.withCredentials = true;\n              request.setRequestHeader(\"Authorization\", \"Apikey \" + localStorage.getItem(\"Taxrates_API_Client_Secret\"));\n      },\n      headers: {\n        \"accept\": \"application/json\"\n      },\n      contentType: 'application/json; charset=utf-8',\n      success: function (data) {\n        //Maintain errors inside success because the API may return 200 in general, but different code inside\n          if(data.ErrorCode=='404' || data.ErrorCode=='500'){\n            //Maintain errors here\n            console.log(data.ErrorMessage);\n            return false;\n          }else{\n            var rates = [];\n            var i=0;\n            jQuery.each(data, function(k, v) {\n                if(v.hasOwnProperty(\"taxes\")){\n                    jQuery.each(v.taxes, function(m, w) {\n                        rates[i] = [];\n                        //Only showing standard rate type\n                        if( w.Type == \"standard\" ){\n                            rates[i][0] = w.Country;\n                            rates[i][1] = w.Type;\n                            rates[i][2] = w.data_value;\n                            i++;\n                        }\n                    });\n                }\n            //Now you have all your rates inside rates variable.\n            }).fail(function(xhr) {\n                    //Maintain your errors here\n                    return false;\n            });\n            return true;\n  }else{\n    //Not logged into taxrates.io\n    //Maintain your errors here\n    return false;\n  }</code></pre>\n",
      operationId: 'taxRatesByIpAddress',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                'An array of tax rates for VAT, GST & TAX': {
                  value: [
                    {
                      country_name: '<string>',
                      taxes: [
                        {
                          Country: '<string>',
                          Type: '<string>',
                          data_name: '<string>',
                          data_value: '<string>',
                        },
                        {
                          Country: '<string>',
                          Type: '<string>',
                          data_name: '<string>',
                          data_value: '<string>',
                        },
                      ],
                    },
                    {
                      country_name: '<string>',
                      taxes: [
                        {
                          Country: '<string>',
                          Type: '<string>',
                          data_name: '<string>',
                          data_value: '<string>',
                        },
                        {
                          Country: '<string>',
                          Type: '<string>',
                          data_name: '<string>',
                          data_value: '<string>',
                        },
                      ],
                    },
                  ],
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      country_name: Type.Optional(Type.String({ examples: ['<string>'] })),
                      taxes: Type.Optional(
                        Type.Array(
                          Type.Object({
                            Country: Type.Optional(Type.String({ examples: ['<string>'] })),
                            Type: Type.Optional(Type.String({ examples: ['<string>'] })),
                            data_name: Type.Optional(Type.String({ examples: ['<string>'] })),
                            data_value: Type.Optional(Type.String({ examples: ['<string>'] })),
                          }),
                          {
                            examples: [
                              [
                                {
                                  Country: '<string>',
                                  Type: '<string>',
                                  data_name: '<string>',
                                  data_value: '<string>',
                                },
                                {
                                  Country: '<string>',
                                  Type: '<string>',
                                  data_name: '<string>',
                                  data_value: '<string>',
                                },
                              ],
                            ],
                          },
                        ),
                      ),
                    }),
                    {
                      examples: [
                        [
                          {
                            country_name: '<string>',
                            taxes: [
                              {
                                Country: '<string>',
                                Type: '<string>',
                                data_name: '<string>',
                                data_value: '<string>',
                              },
                              {
                                Country: '<string>',
                                Type: '<string>',
                                data_name: '<string>',
                                data_value: '<string>',
                              },
                            ],
                          },
                          {
                            country_name: '<string>',
                            taxes: [
                              {
                                Country: '<string>',
                                Type: '<string>',
                                data_name: '<string>',
                                data_value: '<string>',
                              },
                              {
                                Country: '<string>',
                                Type: '<string>',
                                data_name: '<string>',
                                data_value: '<string>',
                              },
                            ],
                          },
                        ],
                      ],
                    },
                  ),
                ),
              ),
            },
          },
          description: 'An array of tax rates for VAT, GST & TAX',
        },
        '404': {
          content: {
            'text/plain': {
              examples: {
                'Geolocation can not be processed/No matching country found': { value: '' },
              },
            },
          },
          description: 'Geolocation can not be processed/No matching country found',
        },
        '500': {
          content: {
            'application/json': {
              examples: {
                'Unexpected error': {
                  value: { code: '<integer>', fields: '<string>', message: '<string>' },
                },
              },
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Optional(Type.String({ examples: ['<integer>'] })),
                    fields: Type.Optional(Type.String({ examples: ['<string>'] })),
                    message: Type.Optional(Type.String({ examples: ['<string>'] })),
                  }),
                ),
              ),
            },
          },
          description: 'Unexpected error',
        },
      },
      summary: 'Tax rates by IP address',
      tags: ['v1/tax'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          domain: Type.Optional(Type.String({ examples: ['api.taxrates.io'] })),
          ip: Type.Optional(Type.String({ examples: ['86.139.70.49'] })),
          filter: Type.Optional(Type.String({ examples: [''] })),
          zip: Type.Optional(Type.String({ examples: [''] })),
          product_code: Type.Optional(Type.String({ examples: ['C010'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
