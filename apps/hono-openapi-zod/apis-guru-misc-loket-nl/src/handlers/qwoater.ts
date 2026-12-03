import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const qwoaterHandler = new Hono().get(
  '/qwoater/employers',
  describeRoute({
    description:
      "__Activity name :__ GetQwoaterEmployersByUser\n\nReturns a list of employerIds that have at least one Qwoater product enabled with the corresponding providerId and lastModifiedVersionNumber for the employer.\n\n**What does the 'last modified' version number reflect**\n\nThe sequence number of an employer is a sequential number that reflects whether any changes have occurred in any of its UNDERLYING employments.\n\nMore precisely, it reflects the sequence number after the latest change of any database record that relates to an employment within this employer.   What we consider to be 'underlying' employment data is based on a predefined set of tables, and of course given id.  This predefined set of tables can be found [here](../TablesLastModifiedVersionNumber.xlsx)\n\nThe scope of this predefined set is to represent 'static' employment data (vaste gegevens), and thus excludes payroll period data (variabele gegevens).\n\n**When to use**\n\nThis endpoint is most useful for integrations that regularly synchronize Loket employment data with another system.  As there are no webhooks available, in practice these integrations would need to regularly poll all data to see whether there any changes in the employment data.  The most elementary approach of getting all employment data every time you sync acquires a LOT of calls, in some cases even millions per day.  Even though we can handle quite a lot, this is not always the desired way for both client and server. Hence, this endpoint enables an alternative solution to set up such an integration.\n\n**How to use**\n\nWith every update (including additions and deletions) the version number will increase. I.e. the version number will NEVER decrease over time.  (Please note this is not only true within the context of a single employer (or any other entity) but applies to all changes in the database).\nConsequently, in practice one would use this endpoint to check if any empLoyer version numbers have increased by applying the filter query parameter to the version field, for example `?filter=lastModifiedVersionNumber gt 70429274`.\n\n*Recommended usage*\n\n* Perform your regular synchronization of static employment data\n* Store the highest version number, for which you have now processed all changes. (You may use the following parameter to do this `?orderBy=-lastModifiedVersionNumber` )\n* Next time you want to perform synchronization. Call this endpoint with parameter `?filter=lastModifiedVersionNumber gt {{YourVersionNumber}}`\n* Only get employment information for employers that are included in that filtered list. (exclude all other employers as you already know there have been no changes since the last synchronization)\n",
    operationId: 'GetQwoaterEmployersByUser',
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
                        id: z
                          .uuid()
                          .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                          .meta({
                            description: 'The unique identifier of an object (GUID/UUID)',
                            examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                            readOnly: true,
                          })
                          .exactOptional(),
                        lastModifiedVersionNumber: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64())
                          .meta({
                            description:
                              'The version number reflects the latest version of all predefined underlying tables of this employer.',
                            examples: [70429274999853],
                            readOnly: true,
                          })
                          .exactOptional(),
                        providerId: z
                          .uuid()
                          .regex(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                          .meta({
                            description: 'The unique identifier of a provider (GUID/UUID)',
                            examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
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
    summary: 'List of employers using Qwoater',
    tags: ['Qwoater'],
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
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(1)
        .meta({ examples: [2] })
        .exactOptional(),
      pageSize: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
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
