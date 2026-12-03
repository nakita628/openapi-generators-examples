import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                        'belongsToEmployerId?': type('string.uuid')
                          .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                          .describe(
                            'The unique identifier (a GUID/UUID) for the employer to which the Achmea isurance contract belongs. This id can be used for acquiring the list of employees for the employer.\n',
                          ),
                        'contractNumber?': type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
                          )
                          .describe(
                            'The contract number (Dutch: polisnummer) for the Achmea insurance contract.',
                          ),
                        'endDate?': type(
                          type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        )
                          .or('null')
                          .describe('The date at which the Achmea isurance contract ends.'),
                        'id?': type('string.uuid')
                          .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                          .describe('The unique identifier of an object (GUID/UUID)'),
                        'startDate?': type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ).describe('The date at which the Achmea isurance contract starts.'),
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
      summary: 'list of insurance contracts',
      tags: ['Achmea'],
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
                        'endDate?': type(
                          type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        )
                          .or('null')
                          .describe(
                            'The last day on which the percentages apply to the wages of all employees included in the Achmea insurance contract. This field is empty when the percentages currently apply.',
                          ),
                        'holidayAllowancePercentage?': type('number | null').describe(
                          'The percentage of the gross wage used to determine the holiday allowance.',
                        ),
                        'id?': type('string.uuid')
                          .and(/^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/)
                          .describe('The unique identifier of an object (GUID/UUID)'),
                        'startDate?': type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                        ).describe(
                          'The first day on which the percentages apply to the wages of all employees included in the Achmea insurance contract.',
                        ),
                        'yearEndPercentage?': type('number | null').describe(
                          'The percentage of the gross wage used to determine the year-end bonus.',
                        ),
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
      summary: 'list of wage percentages for an insurance contract',
      tags: ['Achmea'],
    }),
    validator('param', type({ achmeaInsuranceContractId: 'string.uuid' })),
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
