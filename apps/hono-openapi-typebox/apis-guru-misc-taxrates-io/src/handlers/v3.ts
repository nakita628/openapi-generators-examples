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

export const v3Handler = new Hono().get(
  '/v3/tax/rates',
  describeRoute({
    description:
      "<p>Get request. This method returns all tax rates configured on your account. Based on your country selection the endpoint will return all taxes for all countries. You can use the 'filter' parameter to narrow results to selected type of tax. Use 'zip' parameter when you have selected the United States.</p>\n<p>We have development an easy to use scheduler so you can call the API to get the rates every hour or day. Please click on the following link to see the <a href=\"https://gist.github.com/gregbird/cd904ff230cdf86253716aa351154edb\">code on Github</a>.</p>\n<p><b>Please note</b> in cases when a US state doesn't have sales tax and when a product is tax exempt for a zip code or for a state the API response will be \"null\"</p>\n<p>To get a response you need to have selected a product code in your Taxrates.io dashboard, please see the Introduction section above for description of the different types of product codes.</p>\n<p>For US sales tax you can filter the tax rate you want for each state or zip code with one of the following: (they are case sensitive)</p>\n<ul>\n  <li>CombinedRate</li>\n  <li>StateRate</li>\n  <li>CountyRate</li>\n  <li>CityRate</li>\n  <li>SpecialRate</li>\n</ul>\n<pre><code class=\"js\">\n  var taxrates_endpoint = 'tax/rates';\n  var taxrates_params = {'domain':'api.taxrates.io'};\n  var taxrates_url = '/api/v3/';\n  if ( localStorage.getItem(\"Taxrates_API_Client_Secret\") ){\n  jQuery.support.cors = true;\n  jQuery.ajax({\n      url: taxrates_url+taxrates_endpoint,\n      type: 'get',\n      method: 'get',\n      dataType: \"json\",\n      data: taxrates_params,\n      beforeSend: function (request) {\n              request.withCredentials = true;\n              request.setRequestHeader(\"Authorization\", \"Apikey \" + localStorage.getItem(\"Taxrates_API_Client_Secret\"));\n      },\n      headers: {\n        \"accept\": \"application/json\"\n      },\n      contentType: 'application/json; charset=utf-8',\n      success: function (data, textStatus, jqXHR) {\n        //Maintain errors inside success because the API may return 200 in general, but different code inside\n          if(data.ErrorCode=='404' || data.ErrorCode=='500'){\n            //Maintain errors here\n            console.log(data.ErrorMessage);\n            return false;\n          }else{\n            var rates = [];\n            var i=0;\n            var taxrates_range = '';\n            jQuery.each(data, function(k, v) {\n                if(v.hasOwnProperty(\"rates\")){\n                    jQuery.each(v.rates, function(m, w) {\n                        rates[i] = [];\n                        //Only showing standard rate type\n                        if( w.Type == \"standard\" ){\n                            rates[i][0] = w.Type;\n                            rates[i][1] = w.data_value;\n                            rates[i][2] = w.product_code;\n                            i++;\n                        }\n                    });\n                }\n            }).fail(function(xhr) {\n                    //Maintain your errors here\n                    return false;\n            });\n            var cursor = jqXHR.getResponseHeader('X-Cursor-Next');\n            if (cursor) {\n              // get next page...\n            }\n            return true;\n  }else{\n    //Not logged into taxrates.io\n    //Maintain your errors here\n    return false;\n  }</code></pre>\n",
    operationId: 'allTaxRates',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              'An array of locations with tax rates': {
                value: [
                  {
                    id: '<integer>',
                    name: '<string>',
                    rates: [
                      {
                        data_name: '<string>',
                        data_value: '<string>',
                        product_code: '<string>',
                        type: '<string>',
                      },
                      {
                        data_name: '<string>',
                        data_value: '<string>',
                        product_code: '<string>',
                        type: '<string>',
                      },
                    ],
                    state: '<string>',
                    zip: '<string>',
                  },
                  {
                    id: '<integer>',
                    name: '<string>',
                    rates: [
                      {
                        data_name: '<string>',
                        data_value: '<string>',
                        product_code: '<string>',
                        type: '<string>',
                      },
                      {
                        data_name: '<string>',
                        data_value: '<string>',
                        product_code: '<string>',
                        type: '<string>',
                      },
                    ],
                    state: '<string>',
                    zip: '<string>',
                  },
                ],
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Array(
                  Type.Object({
                    id: Type.Optional(Type.String({ examples: ['<integer>'] })),
                    name: Type.Optional(Type.String({ examples: ['<string>'] })),
                    rates: Type.Optional(
                      Type.Array(
                        Type.Object({
                          data_name: Type.Optional(Type.String({ examples: ['<string>'] })),
                          data_value: Type.Optional(Type.String({ examples: ['<string>'] })),
                          product_code: Type.Optional(Type.String({ examples: ['<string>'] })),
                          type: Type.Optional(Type.String({ examples: ['<string>'] })),
                        }),
                        {
                          examples: [
                            [
                              {
                                data_name: '<string>',
                                data_value: '<string>',
                                product_code: '<string>',
                                type: '<string>',
                              },
                              {
                                data_name: '<string>',
                                data_value: '<string>',
                                product_code: '<string>',
                                type: '<string>',
                              },
                            ],
                          ],
                        },
                      ),
                    ),
                    state: Type.Optional(Type.String({ examples: ['<string>'] })),
                    zip: Type.Optional(Type.String({ examples: ['<string>'] })),
                  }),
                  {
                    examples: [
                      [
                        {
                          id: '<integer>',
                          name: '<string>',
                          rates: [
                            {
                              data_name: '<string>',
                              data_value: '<string>',
                              product_code: '<string>',
                              type: '<string>',
                            },
                            {
                              data_name: '<string>',
                              data_value: '<string>',
                              product_code: '<string>',
                              type: '<string>',
                            },
                          ],
                          state: '<string>',
                          zip: '<string>',
                        },
                        {
                          id: '<integer>',
                          name: '<string>',
                          rates: [
                            {
                              data_name: '<string>',
                              data_value: '<string>',
                              product_code: '<string>',
                              type: '<string>',
                            },
                            {
                              data_name: '<string>',
                              data_value: '<string>',
                              product_code: '<string>',
                              type: '<string>',
                            },
                          ],
                          state: '<string>',
                          zip: '<string>',
                        },
                      ],
                    ],
                  },
                ),
              ),
            ),
          },
        },
        description: 'An array of locations with tax rates',
      },
      '404': {
        content: {
          'text/plain': {
            examples: {
              'No configured tax rates found. Have you added any country to your account?': {
                value: '',
              },
            },
          },
        },
        description: 'No configured tax rates found. Have you added any country to your account?',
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
    summary: 'All tax rates',
    tags: ['v3/tax'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        domain: Type.Optional(Type.String({ examples: ['<string>'] })),
        filter: Type.Optional(Type.String({ examples: [''] })),
        cursor: Type.Optional(Type.String({ examples: [''] })),
        Product_code: Type.Optional(Type.String({ examples: ['C012'] })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
