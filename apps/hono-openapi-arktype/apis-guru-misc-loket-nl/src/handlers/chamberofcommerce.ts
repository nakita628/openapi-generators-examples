import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const chamberofcommerceHandler = new Hono().get(
  '/chamberofcommerce/:chamberOfCommerceNumber/companyinformation',
  describeRoute({
    description:
      '__Activity name:__ GetCompanyInformationByChamberOfCommerceNumber\n\nThis endpoint allows the user to acquire basic company information for a specific chamber of commerce number.\n',
    operationId: 'GetCompanyInformationByChamberOfCommerceNumber',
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
                  'content?': type(
                    type({
                      'address?': type({
                        'city?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
                          )
                          .describe('City of the address'),
                        'country?': type({
                          'isoCode?': type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
                            )
                            .describe('The ISO 3166-1 alpha-2 value for the country'),
                          'key?': type(
                            'number.integer >= -2147483648 & number.integer <= 2147483647',
                          ).describe(
                            'The key for the country. Posible values can be aquired via the metadata endpoint',
                          ),
                          'value?': type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                            )
                            .describe('The name of the country'),
                        }),
                        'houseNumber?': type(
                          'number.integer >= -2147483648 & number.integer <= 2147483647',
                        ).describe('House number of the address'),
                        'houseNumberAddition?': type(
                          type('string').narrow(
                            (data, ctx) =>
                              [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                          ),
                        )
                          .or('null')
                          .describe(
                            'An addition to further specify the house/door/postbox. For example used to specifty a room of floor number in addition to the house number.',
                          ),
                        'postalCode?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 9 || ctx.mustBe('at most 9 characters'),
                          )
                          .describe('The postal code of the address'),
                        'street?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
                          )
                          .describe('Streetname of the address'),
                      }),
                      'deviatingPostalAddress?': type(
                        type({
                          'city?': type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
                            )
                            .describe('City of the address'),
                          'country?': type({
                            'isoCode?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 2 || ctx.mustBe('at most 2 characters'),
                              )
                              .describe('The ISO 3166-1 alpha-2 value for the country'),
                            'key?': type(
                              'number.integer >= -2147483648 & number.integer <= 2147483647',
                            ).describe(
                              'The key for the country. Possible values can be aquired by the metadata endpoint',
                            ),
                            'value?': type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                              )
                              .describe('The name of the country'),
                          }),
                          'houseNumber?': type(
                            'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
                          ).describe('House number of the address. Filled when poBox is empty.'),
                          'houseNumberAddition?': type(
                            type('string').narrow(
                              (data, ctx) =>
                                [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
                            ),
                          )
                            .or('null')
                            .describe(
                              'An addition to further specify the house/door/postbox. For example used to specifty a room of floor number in addition to the house number.',
                            ),
                          'poBox?': type(
                            'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
                          ).describe('Post office box'),
                          'postalCode?': type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 9 || ctx.mustBe('at most 9 characters'),
                            )
                            .describe(
                              'The postal code of the address, only nullable if country is not The Netherlands (NL).',
                            ),
                          'street?': type(
                            type('string').narrow(
                              (data, ctx) =>
                                [...data].length <= 24 || ctx.mustBe('at most 24 characters'),
                            ),
                          )
                            .or('null')
                            .describe('Streetname of the address'),
                        }),
                      ).or('null'),
                      'legalForm?': type(
                        type({
                          'key?': type(
                            'number.integer >= -2147483648 & number.integer <= 2147483647',
                          ).describe(
                            'The key of the legal form. Possible values can be aquired via the metadata endpoint',
                          ),
                          'value?': type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 50 || ctx.mustBe('at most 50 characters'),
                            )
                            .describe(
                              'Description of the legal form. Posible values are the legel forms supported by Dutch law',
                            ),
                        }),
                      ).or('null'),
                      'name?': type(
                        type('string').narrow(
                          (data, ctx) =>
                            [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                        ),
                      )
                        .or('null')
                        .describe('The company name'),
                      'sbi?': type(
                        type({
                          'key?': type(
                            'number.integer >= -2147483648 & number.integer <= 2147483647',
                          ).describe(
                            'The key of the SBI code. Possible values can be aquired via the metadata endpoint',
                          ),
                          'sbiCode?': type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
                            )
                            .describe('Posible values are the values from the Dutch SBI 2008'),
                          'value?': type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                            )
                            .describe('Description of the SBI code'),
                        }),
                      )
                        .or('null')
                        .describe(
                          "The 'Standard Industrial Classifications (Dutch SBI 2008, NACE and ISIC)' as defined bij the Dutch chamber of commerce",
                        ),
                      'website?': type(
                        type('string.url').narrow(
                          (data, ctx) =>
                            [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
                        ),
                      )
                        .or('null')
                        .describe('The website of the employer'),
                    }),
                  ).or('null'),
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
    summary: 'Acquire company information',
    tags: ['Chamber of commerce'],
  }),
  validator('param', type({ chamberOfCommerceNumber: 'string' })),
  validator(
    'header',
    type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
