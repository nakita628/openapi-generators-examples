import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const datanewbusinessHandler = new Hono()
  .get(
    '/datanewbusiness/functions',
    describeRoute({
      description:
        '__Activity name :__  GetDataNewBusinessFunctions <br/> Get a list of functions known by Data New Business. <br/>\n',
      operationId: 'GetDataNewBusinessFunctions',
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
                        'functionName?': type('string').describe('A function name in Dutch\n'),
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
      summary: 'Get a list of functions',
      tags: ['Data New Business'],
    }),
    validator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/datanewbusiness/token',
    describeRoute({
      description:
        '__Activity name :__ GetDataNewBusinessToken\n\nGet a token for calling the Data New Business (DNB) API.  DNB is a part of Van Spaendonck and with its API, DNB provides users data-based insights such as the salary checker. \n',
      operationId: 'GetDataNewBusinessToken',
      responses: {
        '200': {
          content: {
            'application/json;version=2018-01-01': {
              schema: resolver(
                type(
                  type(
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
                    'content?': type({
                      'dataNewBusinessToken?': type('string.url').describe(
                        'The access token for calling the Data New Business (DNB) API.',
                      ),
                      'expiresIn?': type(
                        'number.integer >= -2147483648 & number.integer <= 2147483647',
                      ).describe('The number of seconds until the token expires.'),
                    }),
                  }),
                ),
              ),
            },
          },
          description: 'OK',
          headers: {
            ETag: {
              description:
                'The etag for concurrency control. If a PUT is performed this value has to be supplied in the if-match header of the request.\n',
              schema: { type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type(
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
                ).and(type({ 'content?': type({}) })),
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
      summary: 'Get Data New Business token',
      tags: ['Data New Business'],
    }),
    validator(
      'header',
      type({ authorization: type('string').and(/^Bearer\s[\w-]+$/), accept: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
