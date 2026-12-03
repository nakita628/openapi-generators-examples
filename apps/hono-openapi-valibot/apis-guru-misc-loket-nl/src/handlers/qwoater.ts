import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      currentPage: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Current page returned in the response'),
                        v.metadata({ examples: [2] }),
                      ),
                      pageSize: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of records in the response'),
                        v.metadata({ examples: [250] }),
                      ),
                      totalPages: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of pages available'),
                        v.metadata({ examples: [3] }),
                      ),
                      totalSize: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Total number of records, taking into account the given filter.',
                        ),
                        v.metadata({ examples: [650] }),
                      ),
                    }),
                  ),
                  v.description('data to be used for paging'),
                ),
                v.pipe(
                  v.partial(
                    v.object({
                      version: v.partial(
                        v.object({
                          obsoleteDate: v.pipe(
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ),
                            ),
                            v.description(
                              'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                            ),
                          ),
                          resourceVersion: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ),
                            v.description('The resource version of the object in the response'),
                            v.metadata({ examples: ['2018-12-31'] }),
                          ),
                        }),
                      ),
                    }),
                  ),
                  v.description('The version of the resource'),
                ),
                v.pipe(
                  v.partial(
                    v.object({
                      messages: v.array(
                        v.partial(
                          v.object({
                            code: v.pipe(
                              v.pipe(
                                v.number(),
                                v.integer(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                              v.description('Identifying code for the message'),
                              v.metadata({ examples: [12] }),
                            ),
                            description: v.pipe(
                              v.string(),
                              v.description('Describes the message'),
                              v.metadata({ examples: ['<some warning>'] }),
                            ),
                            id: v.pipe(
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                  ),
                                ),
                              ),
                              v.description(
                                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                              ),
                              v.metadata({ examples: ['904d6856-6034-4624-bcbc-886188c115c5'] }),
                            ),
                            properties: v.pipe(
                              v.array(v.string()),
                              v.description('An array that can contain additional information'),
                            ),
                            type: v.pipe(
                              v.string(),
                              v.description(
                                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                              ),
                              v.metadata({ examples: ['Warning'] }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                  ),
                ),
                v.partial(
                  v.object({
                    _embedded: v.array(
                      v.partial(
                        v.object({
                          id: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                              ),
                              v.regex(
                                /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                              ),
                            ),
                            v.description('The unique identifier of an object (GUID/UUID)'),
                            v.metadata({
                              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                              readOnly: true,
                            }),
                          ),
                          lastModifiedVersionNumber: v.pipe(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                            v.description(
                              'The version number reflects the latest version of all predefined underlying tables of this employer.',
                            ),
                            v.metadata({ examples: [70429274999853], readOnly: true }),
                          ),
                          providerId: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                              ),
                              v.regex(
                                /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                              ),
                            ),
                            v.description('The unique identifier of a provider (GUID/UUID)'),
                            v.metadata({
                              examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                              readOnly: true,
                            }),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ]),
            ),
          },
        },
        description: 'OK',
      },
      '400': {
        content: {
          'application/json': {
            schema: resolver(
              v.intersect([
                v.pipe(
                  v.partial(
                    v.object({
                      currentPage: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Current page returned in the response'),
                        v.metadata({ examples: [2] }),
                      ),
                      pageSize: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of records in the response'),
                        v.metadata({ examples: [250] }),
                      ),
                      totalPages: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Number of pages available'),
                        v.metadata({ examples: [3] }),
                      ),
                      totalSize: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Total number of records, taking into account the given filter.',
                        ),
                        v.metadata({ examples: [650] }),
                      ),
                    }),
                  ),
                  v.description('data to be used for paging'),
                ),
                v.pipe(
                  v.partial(
                    v.object({
                      version: v.partial(
                        v.object({
                          obsoleteDate: v.pipe(
                            v.nullable(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ),
                            ),
                            v.description(
                              'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                            ),
                          ),
                          resourceVersion: v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ),
                            v.description('The resource version of the object in the response'),
                            v.metadata({ examples: ['2018-12-31'] }),
                          ),
                        }),
                      ),
                    }),
                  ),
                  v.description('The version of the resource'),
                ),
                v.pipe(
                  v.partial(
                    v.object({
                      messages: v.array(
                        v.partial(
                          v.object({
                            code: v.pipe(
                              v.pipe(
                                v.number(),
                                v.integer(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                              v.description('Identifying code for the message'),
                              v.metadata({ examples: [12] }),
                            ),
                            description: v.pipe(
                              v.string(),
                              v.description('Describes the message'),
                              v.metadata({ examples: ['Invalid value for <field>'] }),
                            ),
                            id: v.pipe(
                              v.nullable(
                                v.pipe(
                                  v.string(),
                                  v.regex(
                                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                                  ),
                                ),
                              ),
                              v.description(
                                'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                              ),
                              v.metadata({ examples: ['904d6856-6034-4624-bcbc-886188c115c5'] }),
                            ),
                            properties: v.pipe(
                              v.array(v.string()),
                              v.description('An array that can contain additional information'),
                            ),
                            type: v.pipe(
                              v.string(),
                              v.description(
                                'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                              ),
                              v.metadata({ examples: ['BrokenBusinessRule'] }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                  v.description(
                    'a broken business rule indacateds that the given payload is not valide',
                  ),
                ),
                v.partial(v.object({ _embedded: v.array(v.partial(v.object({}))) })),
              ]),
            ),
          },
        },
        description: 'Bad Request',
      },
      '401': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(
                v.object({
                  message: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['Authorization has been denied for this request.'] }),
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
              v.partial(
                v.object({
                  message: v.pipe(
                    v.string(),
                    v.metadata({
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
    summary: 'List of employers using Qwoater',
    tags: ['Qwoater'],
  }),
  validator(
    'query',
    v.object({
      filter: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
      ),
      orderBy: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^-?\w+(,-?\w+)*$/)),
          v.metadata({ examples: ['-companyName,address.houseNumber'] }),
        ),
      ),
      pageNumber: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '1',
        ),
        v.metadata({ examples: [2], default: 1 }),
      ),
      pageSize: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '250',
        ),
        v.metadata({ examples: [20], default: 250 }),
      ),
    }),
  ),
  validator(
    'header',
    v.object({
      authorization: v.pipe(
        v.pipe(v.string(), v.regex(/^Bearer\s[\w-]+$/)),
        v.metadata({ examples: ['Bearer <TOKEN>'] }),
      ),
      accept: v.pipe(v.string(), v.metadata({ examples: ['application/json;version=2018-01-01'] })),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
