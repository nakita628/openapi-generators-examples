import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const locationservicesHandler = new Hono().get(
  '/locationservices/address',
  describeRoute({
    description:
      '__Activity name :__  GetAddressyByPostalCodeAndHouseNumber <br/> Acquire the address for a combination of `postalCode` and `houseNumber`.  Only Dutch addresses are supported. Both the postalCode and houseNumber have to be specified as query parameters to perform a succesful call to this endpoint. The city and street name returned by this endpoint are according to the nen standard     <br/>\n',
    operationId: 'GetAddressByPostalCodeAndHouseNumber',
    responses: {
      '200': {
        content: {
          'application/json;version=2018-01-01': {
            schema: resolver(
              type(
                type(
                  type({
                    'version?': type({
                      'obsoleteDate?': type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      )
                        .or('null')
                        .describe(
                          'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                        ),
                      'resourceVersion?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ).describe('The resource version of the object in the response'),
                    }),
                  }).describe('The version of the resource'),
                ).and(
                  type({
                    'messages?': type(
                      type({
                        'code?': type(
                          'number.integer >= -2147483648 & number.integer <= 2147483647',
                        ).describe('Identifying code for the message'),
                        'description?': type('string').describe('Describes the message'),
                        'id?': type('string.uuid | null').describe(
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                        ),
                        'properties?': type('string[]').describe(
                          'An array that can contain additional information',
                        ),
                        'type?': type('string').describe(
                          'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                        ),
                      }),
                    ).array(),
                  }).describe(
                    'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                  ),
                ),
              ).and(
                type({
                  'content?': type({
                    'city?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
                      )
                      .describe('City of the address'),
                    'coordinates?': type(
                      type({
                        'latitude?': type('number').describe('Lattitude of the location'),
                        'longitude?': type('number').describe('Longitude of the location'),
                      }),
                    ).or('null'),
                    'houseNumber?': type(
                      'number.integer >= -2147483648 & number.integer <= 2147483647',
                    ).describe('House number of the address'),
                    'postalCode?': type('string')
                      .narrow(
                        (data, ctx) => [...data].length <= 9 || ctx.mustBe('at most 9 characters'),
                      )
                      .describe('The postal code of the address'),
                    'province?': type(
                      type({
                        'key?': type(
                          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
                        ).describe(
                          'The key for the province. Posible values can be aquired via the metadata endpoint',
                        ),
                        'value?': type(
                          type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                          ),
                        )
                          .or('null')
                          .describe(
                            'The name of the province. Only the Dutch provices are supported and not translated',
                          ),
                      }),
                    )
                      .or('null')
                      .describe('A Dutch province'),
                    'street?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
                      )
                      .describe('Streetname of the address'),
                  }),
                }),
              ),
            ),
          },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              type(
                type(
                  type({
                    'version?': type({
                      'obsoleteDate?': type(
                        type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ),
                      )
                        .or('null')
                        .describe(
                          'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                        ),
                      'resourceVersion?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                      ).describe('The resource version of the object in the response'),
                    }),
                  }).describe('The version of the resource'),
                ).and(
                  type({
                    'messages?': type(
                      type({
                        'code?': type(
                          'number.integer >= -2147483648 & number.integer <= 2147483647',
                        ).describe('Identifying code for the message'),
                        'description?': type('string').describe('Describes the message'),
                        'id?': type('string.uuid | null').describe(
                          'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                        ),
                        'properties?': type('string[]').describe(
                          'An array that can contain additional information',
                        ),
                        'type?': type('string').describe(
                          'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                        ),
                      }),
                    ).array(),
                  }).describe(
                    'a broken business rule indacateds that the given payload is not valide',
                  ),
                ),
              ).and(type({ 'content?': type({}) })),
            ),
          },
        },
        description: 'Bad Request',
      },
      '401': {
        content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
        description: 'Unauthorized',
      },
      '403': {
        content: { 'application/json': { schema: resolver(type({ 'message?': 'string' })) } },
        description: 'Forbidden',
      },
      '404': { description: 'Not Found' },
      '500': { description: 'Internal Server Error' },
    },
    summary: 'Acquire the address for a combination of `postalCode` and `houseNumber`',
    tags: ['Address'],
  }),
  validator(
    'query',
    type({
      postalCode: 'string',
      houseNumber: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  validator(
    'header',
    type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
