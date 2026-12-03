import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                            functionName: v.pipe(
                              v.string(),
                              v.description('A function name in Dutch\n'),
                              v.metadata({ examples: ['architect'], readOnly: true }),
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
      summary: 'Get a list of functions',
      tags: ['Data New Business'],
    }),
    validator(
      'header',
      v.object({
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s[\w-]+$/)),
          v.metadata({ examples: ['Bearer <TOKEN>'] }),
        ),
        accept: v.pipe(
          v.string(),
          v.metadata({ examples: ['application/json;version=2018-01-01'] }),
        ),
      }),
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
                v.intersect([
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
                      content: v.partial(
                        v.object({
                          dataNewBusinessToken: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description(
                              'The access token for calling the Data New Business (DNB) API.',
                            ),
                            v.metadata({
                              examples: [
                                'tKcYuqJtbo7Q0wBzRzDFN6mnDghfJfvMOLMj0mOj9W1EW0wk9k8bWmRLug-AprELWHqHIc9f7Q6rNQQ6U6MNDGvVkxcnZH62FCebdqPhquBUEI1q24eCiqsT3Vn8eC27sX5phOhgHK9_bP2lLnDbqZoo5Li7bKmpS75S0_U7SO_BLyl6p-5jJHV2ZS0XFzjEkwIYkW3rPq41nDmbpuh1kNOyxa1fRbfmGhVJnGmWsQBxPwwypC30wFPUcNHHIBXlrryAXESR5Kal8gOolC5n09FlBFKW2EnCDyC-Wl2I0j95MZTUXwr-5JqiOQNWsILLE0GVW5EPmfvXo7hIRhpi1nl-XyWgHEl6wah9mW0G2sVXnbD0oBfMbFSBXTTcZpsVo3yTJB',
                              ],
                              readOnly: true,
                            }),
                          ),
                          expiresIn: v.pipe(
                            v.pipe(
                              v.number(),
                              v.integer(),
                              v.minValue(-2147483648),
                              v.maxValue(2147483647),
                            ),
                            v.description('The number of seconds until the token expires.'),
                            v.metadata({ examples: [3600], readOnly: true }),
                          ),
                        }),
                      ),
                    }),
                  ),
                ]),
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
                v.intersect([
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
                  v.partial(v.object({ content: v.partial(v.object({})) })),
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
      summary: 'Get Data New Business token',
      tags: ['Data New Business'],
    }),
    validator(
      'header',
      v.object({
        authorization: v.pipe(
          v.pipe(v.string(), v.regex(/^Bearer\s[\w-]+$/)),
          v.metadata({ examples: ['Bearer <TOKEN>'] }),
        ),
        accept: v.pipe(
          v.string(),
          v.metadata({ examples: ['application/json;version=2018-01-01'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
