import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const rdwservicesHandler = new Hono().get(
  '/rdwservices/additionaltaxliability',
  describeRoute({
    description:
      '__Activity name:__ GetAdditionalTaxliabilityByLicensePlateNumber\n\nThis endpoint allows the user to acquire values for specific properties in the company car resource. This endpoint will require a license plate number (vehicle registration number), and will return aggregated data based on its RDW-registration.\n',
    operationId: 'GetAdditionalTaxliabilityByLicensePlateNumber',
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
                      additionalTaxLiabilityGroup: z
                        .object({
                          key: z
                            .int32()
                            .meta({ examples: [1], readOnly: false })
                            .exactOptional(),
                          value: z
                            .string()
                            .min(0)
                            .max(100)
                            .meta({ examples: ['Standaard tarief (25% tot 2017)'], readOnly: true })
                            .exactOptional(),
                        })
                        .nullable()
                        .meta({
                          description:
                            'Indicates what additional tax liability percentage (bijtelling) should be used for calculating the tax liabiltiy in the payroll process.\n',
                        })
                        .exactOptional(),
                      dateOfFirstAdmission: z.iso
                        .date()
                        .meta({
                          description:
                            'First day of admission for the vehicle (datum eerste toelating). ',
                          examples: ['2018-01-01'],
                          readOnly: false,
                        })
                        .exactOptional(),
                      licensePlateNumber: z
                        .string()
                        .min(0)
                        .max(15)
                        .meta({
                          description:
                            'Vehicle registration (license plate of the vehicle). The number should be provided with or without any hyphens (-).\n',
                          examples: ['GP586D'],
                          readOnly: false,
                        })
                        .exactOptional(),
                      valueForTaxPurposes: z
                        .number()
                        .min(0.01)
                        .max(999999.99)
                        .meta({
                          description:
                            'The value of the vehicle for tax purposes. This field may only be NULL if a reason for no additional tax liability (reden voor geen bijtelling) is provided.\n',
                          examples: [20000],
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
    summary: 'Acquire the additional tax liability by the license plate number (company car)',
    tags: ['Fiscal company car'],
  }),
  validator('query', z.object({ licensePlateNumber: z.string() })),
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
