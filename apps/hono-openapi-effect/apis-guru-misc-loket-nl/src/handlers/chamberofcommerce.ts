import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  ...Schema.Struct({
                    version: Schema.optionalKey(
                      Schema.Struct({
                        obsoleteDate: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ),
                          ).annotate({
                            description:
                              'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                          }),
                        ),
                        resourceVersion: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description: 'The resource version of the object in the response',
                            jsonSchemaExamples: ['2018-12-31'],
                          }),
                        ),
                      }),
                    ),
                  }).annotate({ description: 'The version of the resource' }).fields,
                  ...Schema.Struct({
                    messages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          code: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt32()).annotate({
                              description: 'Identifying code for the message',
                              jsonSchemaExamples: [12],
                            }),
                          ),
                          description: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Describes the message',
                              jsonSchemaExamples: ['<some warning>'],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                              description:
                                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                              jsonSchemaExamples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                            }),
                          ),
                          properties: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description: 'An array that can contain additional information',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                              jsonSchemaExamples: ['Warning'],
                            }),
                          ),
                        }),
                      ),
                    ),
                  }).annotate({
                    description:
                      'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                  }).fields,
                  ...Schema.Struct({
                    content: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.Struct({
                          address: Schema.optionalKey(
                            Schema.Struct({
                              city: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length <= 24, {
                                    expected: 'a string of at most 24 characters',
                                  }),
                                ).annotate({
                                  description: 'City of the address',
                                  jsonSchemaExamples: ['Leiden'],
                                  readOnly: false,
                                }),
                              ),
                              country: Schema.optionalKey(
                                Schema.Struct({
                                  isoCode: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length <= 2, {
                                        expected: 'a string of at most 2 characters',
                                      }),
                                    ).annotate({
                                      description: 'The ISO 3166-1 alpha-2 value for the country',
                                      jsonSchemaExamples: ['NL'],
                                      readOnly: true,
                                    }),
                                  ),
                                  key: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt32()).annotate({
                                      description:
                                        'The key for the country. Posible values can be aquired via the metadata endpoint',
                                      jsonSchemaExamples: [1],
                                      readOnly: false,
                                    }),
                                  ),
                                  value: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length <= 50, {
                                        expected: 'a string of at most 50 characters',
                                      }),
                                    ).annotate({
                                      description: 'The name of the country',
                                      jsonSchemaExamples: ['Netherlands'],
                                      readOnly: true,
                                    }),
                                  ),
                                }),
                              ),
                              houseNumber: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt32()).annotate({
                                  description: 'House number of the address',
                                  jsonSchemaExamples: [12],
                                  readOnly: false,
                                }),
                              ),
                              houseNumberAddition: Schema.optionalKey(
                                Schema.NullOr(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 4, {
                                      expected: 'a string of at most 4 characters',
                                    }),
                                  ),
                                ).annotate({
                                  description:
                                    'An addition to further specify the house/door/postbox. For example used to specifty a room of floor number in addition to the house number.',
                                  jsonSchemaExamples: ['D'],
                                  readOnly: false,
                                }),
                              ),
                              postalCode: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length <= 9, {
                                    expected: 'a string of at most 9 characters',
                                  }),
                                ).annotate({
                                  description: 'The postal code of the address',
                                  jsonSchemaExamples: ['1234AA'],
                                  readOnly: false,
                                }),
                              ),
                              street: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.makeFilter((input) => [...input].length <= 24, {
                                    expected: 'a string of at most 24 characters',
                                  }),
                                ).annotate({
                                  description: 'Streetname of the address',
                                  jsonSchemaExamples: ['Voordijk'],
                                  readOnly: false,
                                }),
                              ),
                            }),
                          ),
                          deviatingPostalAddress: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.Struct({
                                city: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 24, {
                                      expected: 'a string of at most 24 characters',
                                    }),
                                  ).annotate({
                                    description: 'City of the address',
                                    jsonSchemaExamples: ['Leiden'],
                                    readOnly: false,
                                  }),
                                ),
                                country: Schema.optionalKey(
                                  Schema.Struct({
                                    isoCode: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length <= 2, {
                                          expected: 'a string of at most 2 characters',
                                        }),
                                      ).annotate({
                                        description: 'The ISO 3166-1 alpha-2 value for the country',
                                        jsonSchemaExamples: ['NL'],
                                        readOnly: true,
                                      }),
                                    ),
                                    key: Schema.optionalKey(
                                      Schema.Number.check(Schema.isInt32()).annotate({
                                        description:
                                          'The key for the country. Possible values can be aquired by the metadata endpoint',
                                        jsonSchemaExamples: [1],
                                        readOnly: false,
                                      }),
                                    ),
                                    value: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length <= 50, {
                                          expected: 'a string of at most 50 characters',
                                        }),
                                      ).annotate({
                                        description: 'The name of the country',
                                        jsonSchemaExamples: ['Netherlands'],
                                        readOnly: true,
                                      }),
                                    ),
                                  }),
                                ),
                                houseNumber: Schema.optionalKey(
                                  Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
                                    description:
                                      'House number of the address. Filled when poBox is empty.',
                                    jsonSchemaExamples: [12],
                                    readOnly: false,
                                  }),
                                ),
                                houseNumberAddition: Schema.optionalKey(
                                  Schema.NullOr(
                                    Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length <= 4, {
                                        expected: 'a string of at most 4 characters',
                                      }),
                                    ),
                                  ).annotate({
                                    description:
                                      'An addition to further specify the house/door/postbox. For example used to specifty a room of floor number in addition to the house number.',
                                    jsonSchemaExamples: ['D'],
                                    readOnly: false,
                                  }),
                                ),
                                poBox: Schema.optionalKey(
                                  Schema.NullOr(Schema.Number.check(Schema.isInt32())).annotate({
                                    description: 'Post office box',
                                    jsonSchemaExamples: [5000],
                                    readOnly: false,
                                  }),
                                ),
                                postalCode: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length >= 1, {
                                      expected: 'a string of at least 1 character',
                                    }),
                                    Schema.makeFilter((input) => [...input].length <= 9, {
                                      expected: 'a string of at most 9 characters',
                                    }),
                                  ).annotate({
                                    description:
                                      'The postal code of the address, only nullable if country is not The Netherlands (NL).',
                                    jsonSchemaExamples: ['1234 AA'],
                                    readOnly: false,
                                  }),
                                ),
                                street: Schema.optionalKey(
                                  Schema.NullOr(
                                    Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length <= 24, {
                                        expected: 'a string of at most 24 characters',
                                      }),
                                    ),
                                  ).annotate({
                                    description: 'Streetname of the address',
                                    jsonSchemaExamples: ['Voordijk'],
                                    readOnly: false,
                                  }),
                                ),
                              }),
                            ),
                          ),
                          legalForm: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.Struct({
                                key: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt32()).annotate({
                                    description:
                                      'The key of the legal form. Possible values can be aquired via the metadata endpoint',
                                    jsonSchemaExamples: [1],
                                    readOnly: false,
                                  }),
                                ),
                                value: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 50, {
                                      expected: 'a string of at most 50 characters',
                                    }),
                                  ).annotate({
                                    description:
                                      'Description of the legal form. Posible values are the legel forms supported by Dutch law',
                                    jsonSchemaExamples: ['B.V.'],
                                    readOnly: true,
                                  }),
                                ),
                              }),
                            ),
                          ),
                          name: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.String.check(
                                Schema.makeFilter((input) => [...input].length <= 255, {
                                  expected: 'a string of at most 255 characters',
                                }),
                              ),
                            ).annotate({
                              description: 'The company name',
                              jsonSchemaExamples: ['Bedrijf B.V.'],
                              readOnly: false,
                            }),
                          ),
                          sbi: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.Struct({
                                key: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt32()).annotate({
                                    description:
                                      'The key of the SBI code. Possible values can be aquired via the metadata endpoint',
                                    jsonSchemaExamples: [12],
                                    readOnly: false,
                                  }),
                                ),
                                sbiCode: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 32, {
                                      expected: 'a string of at most 32 characters',
                                    }),
                                  ).annotate({
                                    description:
                                      'Posible values are the values from the Dutch SBI 2008',
                                    jsonSchemaExamples: ['0116'],
                                    readOnly: true,
                                  }),
                                ),
                                value: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 255, {
                                      expected: 'a string of at most 255 characters',
                                    }),
                                  ).annotate({
                                    description: 'Description of the SBI code',
                                    jsonSchemaExamples: ['Agriculture, Forestry and Fishing'],
                                    readOnly: true,
                                  }),
                                ),
                              }),
                            ).annotate({
                              description:
                                "The 'Standard Industrial Classifications (Dutch SBI 2008, NACE and ISIC)' as defined bij the Dutch chamber of commerce",
                            }),
                          ),
                          website: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.String.check(
                                Schema.makeFilter((input) => URL.canParse(input)),
                                Schema.makeFilter((input) => [...input].length <= 255, {
                                  expected: 'a string of at most 255 characters',
                                }),
                              ),
                            ).annotate({
                              description: 'The website of the employer',
                              jsonSchemaExamples: ['www.voorbeeldbv.nl'],
                              readOnly: false,
                            }),
                          ),
                        }),
                      ),
                    ),
                  }).fields,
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
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  ...Schema.Struct({
                    version: Schema.optionalKey(
                      Schema.Struct({
                        obsoleteDate: Schema.optionalKey(
                          Schema.NullOr(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ),
                          ).annotate({
                            description:
                              'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                          }),
                        ),
                        resourceVersion: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                            ),
                          ).annotate({
                            description: 'The resource version of the object in the response',
                            jsonSchemaExamples: ['2018-12-31'],
                          }),
                        ),
                      }),
                    ),
                  }).annotate({ description: 'The version of the resource' }).fields,
                  ...Schema.Struct({
                    messages: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          code: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt32()).annotate({
                              description: 'Identifying code for the message',
                              jsonSchemaExamples: [12],
                            }),
                          ),
                          description: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Describes the message',
                              jsonSchemaExamples: ['Invalid value for <field>'],
                            }),
                          ),
                          id: Schema.optionalKey(
                            Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                              description:
                                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                              jsonSchemaExamples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                            }),
                          ),
                          properties: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description: 'An array that can contain additional information',
                            }),
                          ),
                          type: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                              jsonSchemaExamples: ['BrokenBusinessRule'],
                            }),
                          ),
                        }),
                      ),
                    ),
                  }).annotate({
                    description:
                      'a broken business rule indacateds that the given payload is not valide',
                  }).fields,
                  ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
                }),
              ),
            ),
          },
        },
        description: 'Bad Request',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  message: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: ['Authorization has been denied for this request.'],
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Unauthorized',
      },
      '403': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  message: Schema.optionalKey(
                    Schema.String.annotate({
                      jsonSchemaExamples: [
                        'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
                      ],
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Forbidden',
      },
      '404': { description: 'Not Found' },
      '500': { description: 'Internal Server Error' },
    },
    summary: 'Acquire company information',
    tags: ['Chamber of commerce'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ chamberOfCommerceNumber: Schema.String })),
  ),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
          jsonSchemaExamples: ['Bearer <TOKEN>'],
        }),
        accept: Schema.String.annotate({
          jsonSchemaExamples: ['application/json;version=2018-01-01'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
