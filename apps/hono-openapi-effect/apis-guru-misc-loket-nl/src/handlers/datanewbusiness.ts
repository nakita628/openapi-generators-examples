import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      currentPage: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Current page returned in the response',
                          jsonSchemaExamples: [2],
                        }),
                      ),
                      pageSize: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of records in the response',
                          jsonSchemaExamples: [250],
                        }),
                      ),
                      totalPages: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of pages available',
                          jsonSchemaExamples: [3],
                        }),
                      ),
                      totalSize: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Total number of records, taking into account the given filter.',
                          jsonSchemaExamples: [650],
                        }),
                      ),
                    }).annotate({ description: 'data to be used for paging' }).fields,
                    ...Schema.Struct({
                      version: Schema.optionalKey(
                        Schema.Struct({
                          obsoleteDate: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ),
                            ).annotate({
                              description:
                                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                            }),
                          ),
                          resourceVersion: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({
                              description: 'The resource version of the object in the response',
                              jsonSchemaExamples: ['2018-12-31'],
                            }),
                          ),
                        }),
                      ),
                    }).annotate({ description: 'The version of the resource' }).fields,
                    ...Schema.Struct({
                      messages: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            code: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt32()).annotate({
                                description: 'Identifying code for the message',
                                jsonSchemaExamples: [12],
                              }),
                            ),
                            description: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Describes the message',
                                jsonSchemaExamples: ['<some warning>'],
                              }),
                            ),
                            id: Schema.optionalKey(
                              Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                                description:
                                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                                jsonSchemaExamples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                              }),
                            ),
                            properties: Schema.optionalKey(
                              Schema.Array(Schema.String).annotate({
                                description: 'An array that can contain additional information',
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                jsonSchemaExamples: ['Warning'],
                              }),
                            ),
                          }),
                        ),
                      ),
                    }).annotate({
                      description:
                        'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                    }).fields,
                    ...Schema.Struct({
                      _embedded: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            functionName: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'A function name in Dutch\n',
                                jsonSchemaExamples: ['architect'],
                                readOnly: true,
                              }),
                            ),
                          }),
                        ),
                      ),
                    }).fields,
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      currentPage: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Current page returned in the response',
                          jsonSchemaExamples: [2],
                        }),
                      ),
                      pageSize: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of records in the response',
                          jsonSchemaExamples: [250],
                        }),
                      ),
                      totalPages: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description: 'Number of pages available',
                          jsonSchemaExamples: [3],
                        }),
                      ),
                      totalSize: Schema.optionalKey(
                        Schema.Number.check(Schema.isInt()).annotate({
                          description:
                            'Total number of records, taking into account the given filter.',
                          jsonSchemaExamples: [650],
                        }),
                      ),
                    }).annotate({ description: 'data to be used for paging' }).fields,
                    ...Schema.Struct({
                      version: Schema.optionalKey(
                        Schema.Struct({
                          obsoleteDate: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ),
                            ).annotate({
                              description:
                                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                            }),
                          ),
                          resourceVersion: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({
                              description: 'The resource version of the object in the response',
                              jsonSchemaExamples: ['2018-12-31'],
                            }),
                          ),
                        }),
                      ),
                    }).annotate({ description: 'The version of the resource' }).fields,
                    ...Schema.Struct({
                      messages: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            code: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt32()).annotate({
                                description: 'Identifying code for the message',
                                jsonSchemaExamples: [12],
                              }),
                            ),
                            description: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Describes the message',
                                jsonSchemaExamples: ['Invalid value for <field>'],
                              }),
                            ),
                            id: Schema.optionalKey(
                              Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                                description:
                                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                                jsonSchemaExamples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                              }),
                            ),
                            properties: Schema.optionalKey(
                              Schema.Array(Schema.String).annotate({
                                description: 'An array that can contain additional information',
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                jsonSchemaExamples: ['BrokenBusinessRule'],
                              }),
                            ),
                          }),
                        ),
                      ),
                    }).annotate({
                      description:
                        'a broken business rule indacateds that the given payload is not valide',
                    }).fields,
                    ...Schema.Struct({
                      _embedded: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    }).fields,
                  }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Authorization has been denied for this request.'],
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
            jsonSchemaExamples: ['Bearer <TOKEN>'],
          }),
          accept: Schema.String.annotate({
            jsonSchemaExamples: ['application/json;version=2018-01-01'],
          }),
        }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      version: Schema.optionalKey(
                        Schema.Struct({
                          obsoleteDate: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ),
                            ).annotate({
                              description:
                                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                            }),
                          ),
                          resourceVersion: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({
                              description: 'The resource version of the object in the response',
                              jsonSchemaExamples: ['2018-12-31'],
                            }),
                          ),
                        }),
                      ),
                    }).annotate({ description: 'The version of the resource' }).fields,
                    ...Schema.Struct({
                      messages: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            code: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt32()).annotate({
                                description: 'Identifying code for the message',
                                jsonSchemaExamples: [12],
                              }),
                            ),
                            description: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Describes the message',
                                jsonSchemaExamples: ['<some warning>'],
                              }),
                            ),
                            id: Schema.optionalKey(
                              Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                                description:
                                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                                jsonSchemaExamples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                              }),
                            ),
                            properties: Schema.optionalKey(
                              Schema.Array(Schema.String).annotate({
                                description: 'An array that can contain additional information',
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                jsonSchemaExamples: ['Warning'],
                              }),
                            ),
                          }),
                        ),
                      ),
                    }).annotate({
                      description:
                        'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                    }).fields,
                    ...Schema.Struct({
                      content: Schema.optionalKey(
                        Schema.Struct({
                          dataNewBusinessToken: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description:
                                'The access token for calling the Data New Business (DNB) API.',
                              jsonSchemaExamples: [
                                'tKcYuqJtbo7Q0wBzRzDFN6mnDghfJfvMOLMj0mOj9W1EW0wk9k8bWmRLug-AprELWHqHIc9f7Q6rNQQ6U6MNDGvVkxcnZH62FCebdqPhquBUEI1q24eCiqsT3Vn8eC27sX5phOhgHK9_bP2lLnDbqZoo5Li7bKmpS75S0_U7SO_BLyl6p-5jJHV2ZS0XFzjEkwIYkW3rPq41nDmbpuh1kNOyxa1fRbfmGhVJnGmWsQBxPwwypC30wFPUcNHHIBXlrryAXESR5Kal8gOolC5n09FlBFKW2EnCDyC-Wl2I0j95MZTUXwr-5JqiOQNWsILLE0GVW5EPmfvXo7hIRhpi1nl-XyWgHEl6wah9mW0G2sVXnbD0oBfMbFSBXTTcZpsVo3yTJB',
                              ],
                              readOnly: true,
                            }),
                          ),
                          expiresIn: Schema.optionalKey(
                            Schema.Number.check(Schema.isInt32()).annotate({
                              description: 'The number of seconds until the token expires.',
                              jsonSchemaExamples: [3600],
                              readOnly: true,
                            }),
                          ),
                        }),
                      ),
                    }).fields,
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    ...Schema.Struct({
                      version: Schema.optionalKey(
                        Schema.Struct({
                          obsoleteDate: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                                ),
                              ),
                            ).annotate({
                              description:
                                'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                            }),
                          ),
                          resourceVersion: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                              ),
                            ).annotate({
                              description: 'The resource version of the object in the response',
                              jsonSchemaExamples: ['2018-12-31'],
                            }),
                          ),
                        }),
                      ),
                    }).annotate({ description: 'The version of the resource' }).fields,
                    ...Schema.Struct({
                      messages: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            code: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt32()).annotate({
                                description: 'Identifying code for the message',
                                jsonSchemaExamples: [12],
                              }),
                            ),
                            description: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Describes the message',
                                jsonSchemaExamples: ['Invalid value for <field>'],
                              }),
                            ),
                            id: Schema.optionalKey(
                              Schema.NullOr(Schema.String.check(Schema.isUUID())).annotate({
                                description:
                                  'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                                jsonSchemaExamples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                              }),
                            ),
                            properties: Schema.optionalKey(
                              Schema.Array(Schema.String).annotate({
                                description: 'An array that can contain additional information',
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                jsonSchemaExamples: ['BrokenBusinessRule'],
                              }),
                            ),
                          }),
                        ),
                      ),
                    }).annotate({
                      description:
                        'a broken business rule indacateds that the given payload is not valide',
                    }).fields,
                    ...Schema.Struct({ content: Schema.optionalKey(Schema.Struct({})) }).fields,
                  }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Authorization has been denied for this request.'],
                      }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    message: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.check(Schema.isPattern(/^Bearer\s[\w-]+$/)).annotate({
            jsonSchemaExamples: ['Bearer <TOKEN>'],
          }),
          accept: Schema.String.annotate({
            jsonSchemaExamples: ['application/json;version=2018-01-01'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
