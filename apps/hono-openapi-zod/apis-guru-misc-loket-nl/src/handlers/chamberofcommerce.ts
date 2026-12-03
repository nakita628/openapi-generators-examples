import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.intersection(
                z.intersection(
                  z
                    .object({
                      version: z
                        .object({
                          obsoleteDate: z.iso
                            .date()
                            .nullable()
                            .meta({
                              description:
                                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                            })
                            .exactOptional(),
                          resourceVersion: z.iso
                            .date()
                            .meta({
                              description: 'The resource version of the object in the response',
                              examples: ['2018-12-31'],
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'The version of the resource' }),
                  z
                    .object({
                      messages: z
                        .array(
                          z.object({
                            code: z
                              .int32()
                              .meta({
                                description: 'Identifying code for the message',
                                examples: [12],
                              })
                              .exactOptional(),
                            description: z
                              .string()
                              .meta({
                                description: 'Describes the message',
                                examples: ['<some warning>'],
                              })
                              .exactOptional(),
                            id: z
                              .uuid()
                              .nullable()
                              .meta({
                                description:
                                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                                examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                              })
                              .exactOptional(),
                            properties: z
                              .array(z.string())
                              .meta({
                                description: 'An array that can contain additional information',
                              })
                              .exactOptional(),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                examples: ['Warning'],
                              })
                              .exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                    }),
                ),
                z.object({
                  content: z
                    .object({
                      address: z
                        .object({
                          city: z
                            .string()
                            .max(24)
                            .meta({
                              description: 'City of the address',
                              examples: ['Leiden'],
                              readOnly: false,
                            })
                            .exactOptional(),
                          country: z
                            .object({
                              isoCode: z
                                .string()
                                .max(2)
                                .meta({
                                  description: 'The ISO 3166-1 alpha-2 value for the country',
                                  examples: ['NL'],
                                  readOnly: true,
                                })
                                .exactOptional(),
                              key: z
                                .int32()
                                .meta({
                                  description:
                                    'The key for the country. Posible values can be aquired via the metadata endpoint',
                                  examples: [1],
                                  readOnly: false,
                                })
                                .exactOptional(),
                              value: z
                                .string()
                                .max(50)
                                .meta({
                                  description: 'The name of the country',
                                  examples: ['Netherlands'],
                                  readOnly: true,
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          houseNumber: z
                            .int32()
                            .meta({
                              description: 'House number of the address',
                              examples: [12],
                              readOnly: false,
                            })
                            .exactOptional(),
                          houseNumberAddition: z
                            .string()
                            .max(4)
                            .nullable()
                            .meta({
                              description:
                                'An addition to further specify the house/door/postbox. For example used to specifty a room of floor number in addition to the house number.',
                              examples: ['D'],
                              readOnly: false,
                            })
                            .exactOptional(),
                          postalCode: z
                            .string()
                            .max(9)
                            .meta({
                              description: 'The postal code of the address',
                              examples: ['1234AA'],
                              readOnly: false,
                            })
                            .exactOptional(),
                          street: z
                            .string()
                            .max(24)
                            .meta({
                              description: 'Streetname of the address',
                              examples: ['Voordijk'],
                              readOnly: false,
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                      deviatingPostalAddress: z
                        .object({
                          city: z
                            .string()
                            .max(24)
                            .meta({
                              description: 'City of the address',
                              examples: ['Leiden'],
                              readOnly: false,
                            })
                            .exactOptional(),
                          country: z
                            .object({
                              isoCode: z
                                .string()
                                .max(2)
                                .meta({
                                  description: 'The ISO 3166-1 alpha-2 value for the country',
                                  examples: ['NL'],
                                  readOnly: true,
                                })
                                .exactOptional(),
                              key: z
                                .int32()
                                .meta({
                                  description:
                                    'The key for the country. Possible values can be aquired by the metadata endpoint',
                                  examples: [1],
                                  readOnly: false,
                                })
                                .exactOptional(),
                              value: z
                                .string()
                                .max(50)
                                .meta({
                                  description: 'The name of the country',
                                  examples: ['Netherlands'],
                                  readOnly: true,
                                })
                                .exactOptional(),
                            })
                            .exactOptional(),
                          houseNumber: z
                            .int32()
                            .nullable()
                            .meta({
                              description:
                                'House number of the address. Filled when poBox is empty.',
                              examples: [12],
                              readOnly: false,
                            })
                            .exactOptional(),
                          houseNumberAddition: z
                            .string()
                            .max(4)
                            .nullable()
                            .meta({
                              description:
                                'An addition to further specify the house/door/postbox. For example used to specifty a room of floor number in addition to the house number.',
                              examples: ['D'],
                              readOnly: false,
                            })
                            .exactOptional(),
                          poBox: z
                            .int32()
                            .nullable()
                            .meta({
                              description: 'Post office box',
                              examples: [5000],
                              readOnly: false,
                            })
                            .exactOptional(),
                          postalCode: z
                            .string()
                            .min(1)
                            .max(9)
                            .meta({
                              description:
                                'The postal code of the address, only nullable if country is not The Netherlands (NL).',
                              examples: ['1234 AA'],
                              readOnly: false,
                            })
                            .exactOptional(),
                          street: z
                            .string()
                            .max(24)
                            .nullable()
                            .meta({
                              description: 'Streetname of the address',
                              examples: ['Voordijk'],
                              readOnly: false,
                            })
                            .exactOptional(),
                        })
                        .nullable()
                        .exactOptional(),
                      legalForm: z
                        .object({
                          key: z
                            .int32()
                            .meta({
                              description:
                                'The key of the legal form. Possible values can be aquired via the metadata endpoint',
                              examples: [1],
                              readOnly: false,
                            })
                            .exactOptional(),
                          value: z
                            .string()
                            .max(50)
                            .meta({
                              description:
                                'Description of the legal form. Posible values are the legel forms supported by Dutch law',
                              examples: ['B.V.'],
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .nullable()
                        .exactOptional(),
                      name: z
                        .string()
                        .max(255)
                        .nullable()
                        .meta({
                          description: 'The company name',
                          examples: ['Bedrijf B.V.'],
                          readOnly: false,
                        })
                        .exactOptional(),
                      sbi: z
                        .object({
                          key: z
                            .int32()
                            .meta({
                              description:
                                'The key of the SBI code. Possible values can be aquired via the metadata endpoint',
                              examples: [12],
                              readOnly: false,
                            })
                            .exactOptional(),
                          sbiCode: z
                            .string()
                            .max(32)
                            .meta({
                              description: 'Posible values are the values from the Dutch SBI 2008',
                              examples: ['0116'],
                              readOnly: true,
                            })
                            .exactOptional(),
                          value: z
                            .string()
                            .max(255)
                            .meta({
                              description: 'Description of the SBI code',
                              examples: ['Agriculture, Forestry and Fishing'],
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .nullable()
                        .meta({
                          description:
                            "The 'Standard Industrial Classifications (Dutch SBI 2008, NACE and ISIC)' as defined bij the Dutch chamber of commerce",
                        })
                        .exactOptional(),
                      website: z
                        .url()
                        .max(255)
                        .nullable()
                        .meta({
                          description: 'The website of the employer',
                          examples: ['www.voorbeeldbv.nl'],
                          readOnly: false,
                        })
                        .exactOptional(),
                    })
                    .nullable()
                    .exactOptional(),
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
              z.intersection(
                z.intersection(
                  z
                    .object({
                      version: z
                        .object({
                          obsoleteDate: z.iso
                            .date()
                            .nullable()
                            .meta({
                              description:
                                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                            })
                            .exactOptional(),
                          resourceVersion: z.iso
                            .date()
                            .meta({
                              description: 'The resource version of the object in the response',
                              examples: ['2018-12-31'],
                            })
                            .exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .meta({ description: 'The version of the resource' }),
                  z
                    .object({
                      messages: z
                        .array(
                          z.object({
                            code: z
                              .int32()
                              .meta({
                                description: 'Identifying code for the message',
                                examples: [12],
                              })
                              .exactOptional(),
                            description: z
                              .string()
                              .meta({
                                description: 'Describes the message',
                                examples: ['Invalid value for <field>'],
                              })
                              .exactOptional(),
                            id: z
                              .uuid()
                              .nullable()
                              .meta({
                                description:
                                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                                examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                              })
                              .exactOptional(),
                            properties: z
                              .array(z.string())
                              .meta({
                                description: 'An array that can contain additional information',
                              })
                              .exactOptional(),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                examples: ['BrokenBusinessRule'],
                              })
                              .exactOptional(),
                          }),
                        )
                        .exactOptional(),
                    })
                    .meta({
                      description:
                        'a broken business rule indacateds that the given payload is not valide',
                    }),
                ),
                z.object({ content: z.object({}).exactOptional() }),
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
              z.object({
                message: z
                  .string()
                  .meta({ examples: ['Authorization has been denied for this request.'] })
                  .exactOptional(),
              }),
            ),
          },
        },
        description: 'Unauthorized',
      },
      '403': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                message: z
                  .string()
                  .meta({
                    examples: [
                      'Insufficient rights for this request, reason \\"User doesn\'t have rechten to perform activity for the given Id.\\"',
                    ],
                  })
                  .exactOptional(),
              }),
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
  validator('param', z.object({ chamberOfCommerceNumber: z.string() })),
  validator(
    'header',
    z.object({
      authorization: z
        .string()
        .regex(/^Bearer\s[\w-]+$/)
        .meta({ examples: ['Bearer <TOKEN>'] }),
      accept: z.string().meta({ examples: ['application/json;version=2018-01-01'] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
