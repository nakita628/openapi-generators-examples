import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const achmeainsurancecontractsHandler = new Hono()
  .get(
    '/achmeainsurancecontracts',
    describeRoute({
      description:
        '__Activity name :__ GetAchmeaInsuranceContractsByUserId\nGet a list of all Achmea insurance contracts accessible to the current user\n',
      operationId: 'GetAchmeaInsuranceContractsByUserId',
      responses: {
        '200': {
          content: {
            'application/json;version=2018-01-01': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.intersection(
                      z
                        .object({
                          currentPage: z
                            .int()
                            .meta({
                              description: 'Current page returned in the response',
                              examples: [2],
                            })
                            .exactOptional(),
                          pageSize: z
                            .int()
                            .meta({
                              description: 'Number of records in the response',
                              examples: [250],
                            })
                            .exactOptional(),
                          totalPages: z
                            .int()
                            .meta({ description: 'Number of pages available', examples: [3] })
                            .exactOptional(),
                          totalSize: z
                            .int()
                            .meta({
                              description:
                                'Total number of records, taking into account the given filter.',
                              examples: [650],
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'data to be used for paging' }),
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
                    ),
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
                    _embedded: z
                      .array(
                        z.object({
                          belongsToEmployerId: z
                            .uuid()
                            .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                            .meta({
                              description:
                                'The unique identifier (a GUID/UUID) for the employer to which the Achmea isurance contract belongs. This id can be used for acquiring the list of employees for the employer.\n',
                              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                              readOnly: true,
                            })
                            .exactOptional(),
                          contractNumber: z
                            .string()
                            .max(20)
                            .meta({
                              description:
                                'The contract number (Dutch: polisnummer) for the Achmea insurance contract.',
                              examples: ['0015697843'],
                              readOnly: true,
                            })
                            .exactOptional(),
                          endDate: z.iso
                            .date()
                            .nullable()
                            .meta({
                              description: 'The date at which the Achmea isurance contract ends.',
                              examples: ['2025-05-21'],
                              readOnly: false,
                            })
                            .exactOptional(),
                          id: z
                            .uuid()
                            .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                            .meta({
                              description: 'The unique identifier of an object (GUID/UUID)',
                              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                              readOnly: true,
                            })
                            .exactOptional(),
                          startDate: z.iso
                            .date()
                            .meta({
                              description: 'The date at which the Achmea isurance contract starts.',
                              examples: ['2018-05-21'],
                              readOnly: true,
                            })
                            .exactOptional(),
                        }),
                      )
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
                    z.intersection(
                      z
                        .object({
                          currentPage: z
                            .int()
                            .meta({
                              description: 'Current page returned in the response',
                              examples: [2],
                            })
                            .exactOptional(),
                          pageSize: z
                            .int()
                            .meta({
                              description: 'Number of records in the response',
                              examples: [250],
                            })
                            .exactOptional(),
                          totalPages: z
                            .int()
                            .meta({ description: 'Number of pages available', examples: [3] })
                            .exactOptional(),
                          totalSize: z
                            .int()
                            .meta({
                              description:
                                'Total number of records, taking into account the given filter.',
                              examples: [650],
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'data to be used for paging' }),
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
                    ),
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
                  z.object({ _embedded: z.array(z.object({})).exactOptional() }),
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
      summary: 'list of insurance contracts',
      tags: ['Achmea'],
    }),
    validator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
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
  .get(
    '/achmeainsurancecontracts/:achmeaInsuranceContractId/insuredwagecalculationpercentages',
    describeRoute({
      description:
        '__Activity name :__ GetWagePercentagesByAchmeaInsuranceContractId\n\nGet a list of all wage percentages (year-end bonus and holiday allowance percentages) for an Achmea insurance contract.\n',
      operationId: 'GetWagePercentagesByAchmeaInsuranceContractId',
      responses: {
        '200': {
          content: {
            'application/json;version=2018-01-01': {
              schema: resolver(
                z.intersection(
                  z.intersection(
                    z.intersection(
                      z
                        .object({
                          currentPage: z
                            .int()
                            .meta({
                              description: 'Current page returned in the response',
                              examples: [2],
                            })
                            .exactOptional(),
                          pageSize: z
                            .int()
                            .meta({
                              description: 'Number of records in the response',
                              examples: [250],
                            })
                            .exactOptional(),
                          totalPages: z
                            .int()
                            .meta({ description: 'Number of pages available', examples: [3] })
                            .exactOptional(),
                          totalSize: z
                            .int()
                            .meta({
                              description:
                                'Total number of records, taking into account the given filter.',
                              examples: [650],
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'data to be used for paging' }),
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
                    ),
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
                    _embedded: z
                      .array(
                        z.object({
                          endDate: z.iso
                            .date()
                            .nullable()
                            .meta({
                              description:
                                'The last day on which the percentages apply to the wages of all employees included in the Achmea insurance contract. This field is empty when the percentages currently apply.',
                              readOnly: false,
                            })
                            .exactOptional(),
                          holidayAllowancePercentage: z
                            .number()
                            .nullable()
                            .meta({
                              description:
                                'The percentage of the gross wage used to determine the holiday allowance.',
                              examples: [8],
                              readOnly: false,
                            })
                            .exactOptional(),
                          id: z
                            .uuid()
                            .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                            .meta({
                              description: 'The unique identifier of an object (GUID/UUID)',
                              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                              readOnly: true,
                            })
                            .exactOptional(),
                          startDate: z.iso
                            .date()
                            .meta({
                              description:
                                'The first day on which the percentages apply to the wages of all employees included in the Achmea insurance contract.',
                              examples: ['2018-01-21'],
                              readOnly: false,
                            })
                            .exactOptional(),
                          yearEndPercentage: z
                            .number()
                            .nullable()
                            .meta({
                              description:
                                'The percentage of the gross wage used to determine the year-end bonus.',
                              examples: [15],
                              readOnly: false,
                            })
                            .exactOptional(),
                        }),
                      )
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
                    z.intersection(
                      z
                        .object({
                          currentPage: z
                            .int()
                            .meta({
                              description: 'Current page returned in the response',
                              examples: [2],
                            })
                            .exactOptional(),
                          pageSize: z
                            .int()
                            .meta({
                              description: 'Number of records in the response',
                              examples: [250],
                            })
                            .exactOptional(),
                          totalPages: z
                            .int()
                            .meta({ description: 'Number of pages available', examples: [3] })
                            .exactOptional(),
                          totalSize: z
                            .int()
                            .meta({
                              description:
                                'Total number of records, taking into account the given filter.',
                              examples: [650],
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'data to be used for paging' }),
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
                    ),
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
                  z.object({ _embedded: z.array(z.object({})).exactOptional() }),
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
      summary: 'list of wage percentages for an insurance contract',
      tags: ['Achmea'],
    }),
    validator('param', z.object({ achmeaInsuranceContractId: z.uuid() })),
    validator(
      'query',
      z.object({
        filter: z
          .string()
          .meta({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })
          .exactOptional(),
        orderBy: z
          .string()
          .regex(/^-?\w+(,-?\w+)*$/)
          .meta({ examples: ['-companyName,address.houseNumber'] })
          .exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .meta({ examples: [2] })
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(250)
          .meta({ examples: [20] })
          .exactOptional(),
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
