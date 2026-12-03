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
              toStandardSchemaV1(
                Type.Intersect([
                  Type.Object(
                    {
                      version: Type.Optional(
                        Type.Object({
                          obsoleteDate: Type.Optional(
                            Type.Union([
                              Type.String({
                                format: 'date',
                                description:
                                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          resourceVersion: Type.Optional(
                            Type.String({
                              format: 'date',
                              description: 'The resource version of the object in the response',
                              examples: ['2018-12-31'],
                            }),
                          ),
                        }),
                      ),
                    },
                    { description: 'The version of the resource' },
                  ),
                  Type.Object(
                    {
                      messages: Type.Optional(
                        Type.Array(
                          Type.Object({
                            code: Type.Optional(
                              Type.Integer({
                                description: 'Identifying code for the message',
                                examples: [12],
                              }),
                            ),
                            description: Type.Optional(
                              Type.String({
                                description: 'Describes the message',
                                examples: ['<some warning>'],
                              }),
                            ),
                            id: Type.Optional(
                              Type.Union([
                                Type.String({
                                  format: 'uuid',
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            properties: Type.Optional(
                              Type.Array(Type.String(), {
                                description: 'An array that can contain additional information',
                              }),
                            ),
                            type: Type.Optional(
                              Type.String({
                                description:
                                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                examples: ['Warning'],
                              }),
                            ),
                          }),
                        ),
                      ),
                    },
                    {
                      description:
                        'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                    },
                  ),
                  Type.Object({
                    content: Type.Optional(
                      Type.Union([
                        Type.Object({
                          address: Type.Optional(
                            Type.Object({
                              city: Type.Optional(
                                Type.String({
                                  maxLength: 24,
                                  description: 'City of the address',
                                  examples: ['Leiden'],
                                  readOnly: false,
                                }),
                              ),
                              country: Type.Optional(
                                Type.Object({
                                  isoCode: Type.Optional(
                                    Type.String({
                                      maxLength: 2,
                                      description: 'The ISO 3166-1 alpha-2 value for the country',
                                      examples: ['NL'],
                                      readOnly: true,
                                    }),
                                  ),
                                  key: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'The key for the country. Posible values can be aquired via the metadata endpoint',
                                      examples: [1],
                                      readOnly: false,
                                    }),
                                  ),
                                  value: Type.Optional(
                                    Type.String({
                                      maxLength: 50,
                                      description: 'The name of the country',
                                      examples: ['Netherlands'],
                                      readOnly: true,
                                    }),
                                  ),
                                }),
                              ),
                              houseNumber: Type.Optional(
                                Type.Integer({
                                  description: 'House number of the address',
                                  examples: [12],
                                  readOnly: false,
                                }),
                              ),
                              houseNumberAddition: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    maxLength: 4,
                                    description:
                                      'An addition to further specify the house/door/postbox. For example used to specifty a room of floor number in addition to the house number.',
                                    examples: ['D'],
                                    readOnly: false,
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              postalCode: Type.Optional(
                                Type.String({
                                  maxLength: 9,
                                  description: 'The postal code of the address',
                                  examples: ['1234AA'],
                                  readOnly: false,
                                }),
                              ),
                              street: Type.Optional(
                                Type.String({
                                  maxLength: 24,
                                  description: 'Streetname of the address',
                                  examples: ['Voordijk'],
                                  readOnly: false,
                                }),
                              ),
                            }),
                          ),
                          deviatingPostalAddress: Type.Optional(
                            Type.Union([
                              Type.Object({
                                city: Type.Optional(
                                  Type.String({
                                    maxLength: 24,
                                    description: 'City of the address',
                                    examples: ['Leiden'],
                                    readOnly: false,
                                  }),
                                ),
                                country: Type.Optional(
                                  Type.Object({
                                    isoCode: Type.Optional(
                                      Type.String({
                                        maxLength: 2,
                                        description: 'The ISO 3166-1 alpha-2 value for the country',
                                        examples: ['NL'],
                                        readOnly: true,
                                      }),
                                    ),
                                    key: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'The key for the country. Possible values can be aquired by the metadata endpoint',
                                        examples: [1],
                                        readOnly: false,
                                      }),
                                    ),
                                    value: Type.Optional(
                                      Type.String({
                                        maxLength: 50,
                                        description: 'The name of the country',
                                        examples: ['Netherlands'],
                                        readOnly: true,
                                      }),
                                    ),
                                  }),
                                ),
                                houseNumber: Type.Optional(
                                  Type.Union([
                                    Type.Integer({
                                      description:
                                        'House number of the address. Filled when poBox is empty.',
                                      examples: [12],
                                      readOnly: false,
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                houseNumberAddition: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      maxLength: 4,
                                      description:
                                        'An addition to further specify the house/door/postbox. For example used to specifty a room of floor number in addition to the house number.',
                                      examples: ['D'],
                                      readOnly: false,
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                poBox: Type.Optional(
                                  Type.Union([
                                    Type.Integer({
                                      description: 'Post office box',
                                      examples: [5000],
                                      readOnly: false,
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                postalCode: Type.Optional(
                                  Type.String({
                                    minLength: 1,
                                    maxLength: 9,
                                    description:
                                      'The postal code of the address, only nullable if country is not The Netherlands (NL).',
                                    examples: ['1234 AA'],
                                    readOnly: false,
                                  }),
                                ),
                                street: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      maxLength: 24,
                                      description: 'Streetname of the address',
                                      examples: ['Voordijk'],
                                      readOnly: false,
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              }),
                              Type.Null(),
                            ]),
                          ),
                          legalForm: Type.Optional(
                            Type.Union([
                              Type.Object({
                                key: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'The key of the legal form. Possible values can be aquired via the metadata endpoint',
                                    examples: [1],
                                    readOnly: false,
                                  }),
                                ),
                                value: Type.Optional(
                                  Type.String({
                                    maxLength: 50,
                                    description:
                                      'Description of the legal form. Posible values are the legel forms supported by Dutch law',
                                    examples: ['B.V.'],
                                    readOnly: true,
                                  }),
                                ),
                              }),
                              Type.Null(),
                            ]),
                          ),
                          name: Type.Optional(
                            Type.Union([
                              Type.String({
                                maxLength: 255,
                                description: 'The company name',
                                examples: ['Bedrijf B.V.'],
                                readOnly: false,
                              }),
                              Type.Null(),
                            ]),
                          ),
                          sbi: Type.Optional(
                            Type.Union([
                              Type.Object(
                                {
                                  key: Type.Optional(
                                    Type.Integer({
                                      description:
                                        'The key of the SBI code. Possible values can be aquired via the metadata endpoint',
                                      examples: [12],
                                      readOnly: false,
                                    }),
                                  ),
                                  sbiCode: Type.Optional(
                                    Type.String({
                                      maxLength: 32,
                                      description:
                                        'Posible values are the values from the Dutch SBI 2008',
                                      examples: ['0116'],
                                      readOnly: true,
                                    }),
                                  ),
                                  value: Type.Optional(
                                    Type.String({
                                      maxLength: 255,
                                      description: 'Description of the SBI code',
                                      examples: ['Agriculture, Forestry and Fishing'],
                                      readOnly: true,
                                    }),
                                  ),
                                },
                                {
                                  description:
                                    "The 'Standard Industrial Classifications (Dutch SBI 2008, NACE and ISIC)' as defined bij the Dutch chamber of commerce",
                                },
                              ),
                              Type.Null(),
                            ]),
                          ),
                          website: Type.Optional(
                            Type.Union([
                              Type.String({
                                maxLength: 255,
                                description: 'The website of the employer',
                                examples: ['www.voorbeeldbv.nl'],
                                readOnly: false,
                              }),
                              Type.Null(),
                            ]),
                          ),
                        }),
                        Type.Null(),
                      ]),
                    ),
                  }),
                ]),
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
              toStandardSchemaV1(
                Type.Intersect([
                  Type.Object(
                    {
                      version: Type.Optional(
                        Type.Object({
                          obsoleteDate: Type.Optional(
                            Type.Union([
                              Type.String({
                                format: 'date',
                                description:
                                  'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          resourceVersion: Type.Optional(
                            Type.String({
                              format: 'date',
                              description: 'The resource version of the object in the response',
                              examples: ['2018-12-31'],
                            }),
                          ),
                        }),
                      ),
                    },
                    { description: 'The version of the resource' },
                  ),
                  Type.Object(
                    {
                      messages: Type.Optional(
                        Type.Array(
                          Type.Object({
                            code: Type.Optional(
                              Type.Integer({
                                description: 'Identifying code for the message',
                                examples: [12],
                              }),
                            ),
                            description: Type.Optional(
                              Type.String({
                                description: 'Describes the message',
                                examples: ['Invalid value for <field>'],
                              }),
                            ),
                            id: Type.Optional(
                              Type.Union([
                                Type.String({
                                  format: 'uuid',
                                  description:
                                    'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                                  examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                }),
                                Type.Null(),
                              ]),
                            ),
                            properties: Type.Optional(
                              Type.Array(Type.String(), {
                                description: 'An array that can contain additional information',
                              }),
                            ),
                            type: Type.Optional(
                              Type.String({
                                description:
                                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                examples: ['BrokenBusinessRule'],
                              }),
                            ),
                          }),
                        ),
                      ),
                    },
                    {
                      description:
                        'a broken business rule indacateds that the given payload is not valide',
                    },
                  ),
                  Type.Object({ content: Type.Optional(Type.Object({})) }),
                ]),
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
              toStandardSchemaV1(
                Type.Object({
                  message: Type.Optional(
                    Type.String({ examples: ['Authorization has been denied for this request.'] }),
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
              toStandardSchemaV1(
                Type.Object({
                  message: Type.Optional(
                    Type.String({
                      examples: [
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
  validator('param', toStandardSchemaV1(Type.Object({ chamberOfCommerceNumber: Type.String() }))),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        authorization: Type.String({ pattern: '^Bearer\\s[\\w-]+$', examples: ['Bearer <TOKEN>'] }),
        accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
