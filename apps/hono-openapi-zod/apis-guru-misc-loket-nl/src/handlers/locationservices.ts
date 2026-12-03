import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                      city: z
                        .string()
                        .max(24)
                        .meta({
                          description: 'City of the address',
                          examples: ['Leiden'],
                          readOnly: false,
                        })
                        .exactOptional(),
                      coordinates: z
                        .object({
                          latitude: z
                            .number()
                            .meta({
                              description: 'Lattitude of the location',
                              examples: [51.62132245],
                              readOnly: true,
                            })
                            .exactOptional(),
                          longitude: z
                            .number()
                            .meta({
                              description: 'Longitude of the location',
                              examples: [5.55417593],
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .nullable()
                        .meta({ readOnly: true })
                        .exactOptional(),
                      houseNumber: z
                        .int32()
                        .meta({
                          description: 'House number of the address',
                          examples: [12],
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
                      province: z
                        .object({
                          key: z
                            .int32()
                            .nullable()
                            .meta({
                              description:
                                'The key for the province. Posible values can be aquired via the metadata endpoint',
                              examples: [1],
                              readOnly: false,
                            })
                            .exactOptional(),
                          value: z
                            .string()
                            .max(50)
                            .nullable()
                            .meta({
                              description:
                                'The name of the province. Only the Dutch provices are supported and not translated',
                              examples: ['Noord-Holland'],
                              readOnly: true,
                            })
                            .exactOptional(),
                        })
                        .nullable()
                        .meta({ description: 'A Dutch province' })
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
    summary: 'Acquire the address for a combination of `postalCode` and `houseNumber`',
    tags: ['Address'],
  }),
  validator(
    'query',
    z.object({
      postalCode: z.string(),
      houseNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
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
