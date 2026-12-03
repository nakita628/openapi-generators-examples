import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
              type(
                type(
                  type(
                    type({
                      'currentPage?': type('number.integer').describe(
                        'Current page returned in the response',
                      ),
                      'pageSize?': type('number.integer').describe(
                        'Number of records in the response',
                      ),
                      'totalPages?': type('number.integer').describe('Number of pages available'),
                      'totalSize?': type('number.integer').describe(
                        'Total number of records, taking into account the given filter.',
                      ),
                    }).describe('data to be used for paging'),
                  ).and(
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
                  ),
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
                  '_embedded?': type(
                    type({
                      'id?': type('string.uuid')
                        .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                        .describe('The unique identifier of an object (GUID/UUID)'),
                      'lastModifiedVersionNumber?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'The version number reflects the latest version of all predefined underlying tables of this employer.',
                        ),
                      'providerId?': type('string.uuid')
                        .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                        .describe('The unique identifier of a provider (GUID/UUID)'),
                    }),
                  ).array(),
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
                  type(
                    type({
                      'currentPage?': type('number.integer').describe(
                        'Current page returned in the response',
                      ),
                      'pageSize?': type('number.integer').describe(
                        'Number of records in the response',
                      ),
                      'totalPages?': type('number.integer').describe('Number of pages available'),
                      'totalSize?': type('number.integer').describe(
                        'Total number of records, taking into account the given filter.',
                      ),
                    }).describe('data to be used for paging'),
                  ).and(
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
                  ),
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
              ).and(type({ '_embedded?': type(type({})).array() })),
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
    summary: 'List of employers using Qwoater',
    tags: ['Qwoater'],
  }),
  validator(
    'query',
    type({
      'filter?': 'string',
      'orderBy?': type('string').and(/^-?\w+(,-?\w+)*$/),
      'pageNumber?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'pageSize?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    }),
  ),
  validator(
    'header',
    type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
