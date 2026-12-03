import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        currentPage: Type.Optional(
                          Type.Integer({
                            description: 'Current page returned in the response',
                            examples: [2],
                          }),
                        ),
                        pageSize: Type.Optional(
                          Type.Integer({
                            description: 'Number of records in the response',
                            examples: [250],
                          }),
                        ),
                        totalPages: Type.Optional(
                          Type.Integer({ description: 'Number of pages available', examples: [3] }),
                        ),
                        totalSize: Type.Optional(
                          Type.Integer({
                            description:
                              'Total number of records, taking into account the given filter.',
                            examples: [650],
                          }),
                        ),
                      },
                      { description: 'data to be used for paging' },
                    ),
                    Type.Object(
                      {
                        version: Type.Optional(
                          Type.Object({
                            obsoleteDate: Type.Optional(
                              Type.Union([
                                Type.String({
                                  format: 'date',
                                  description:
                                    'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            resourceVersion: Type.Optional(
                              Type.String({
                                format: 'date',
                                description: 'The resource version of the object in the response',
                                examples: ['2018-12-31'],
                              }),
                            ),
                          }),
                        ),
                      },
                      { description: 'The version of the resource' },
                    ),
                    Type.Object(
                      {
                        messages: Type.Optional(
                          Type.Array(
                            Type.Object({
                              code: Type.Optional(
                                Type.Integer({
                                  description: 'Identifying code for the message',
                                  examples: [12],
                                }),
                              ),
                              description: Type.Optional(
                                Type.String({
                                  description: 'Describes the message',
                                  examples: ['<some warning>'],
                                }),
                              ),
                              id: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    format: 'uuid',
                                    description:
                                      'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                                    examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              properties: Type.Optional(
                                Type.Array(Type.String(), {
                                  description: 'An array that can contain additional information',
                                }),
                              ),
                              type: Type.Optional(
                                Type.String({
                                  description:
                                    'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                  examples: ['Warning'],
                                }),
                              ),
                            }),
                          ),
                        ),
                      },
                      {
                        description:
                          'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                      },
                    ),
                    Type.Object({
                      _embedded: Type.Optional(
                        Type.Array(
                          Type.Object({
                            functionName: Type.Optional(
                              Type.String({
                                description: 'A function name in Dutch\n',
                                examples: ['architect'],
                                readOnly: true,
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        currentPage: Type.Optional(
                          Type.Integer({
                            description: 'Current page returned in the response',
                            examples: [2],
                          }),
                        ),
                        pageSize: Type.Optional(
                          Type.Integer({
                            description: 'Number of records in the response',
                            examples: [250],
                          }),
                        ),
                        totalPages: Type.Optional(
                          Type.Integer({ description: 'Number of pages available', examples: [3] }),
                        ),
                        totalSize: Type.Optional(
                          Type.Integer({
                            description:
                              'Total number of records, taking into account the given filter.',
                            examples: [650],
                          }),
                        ),
                      },
                      { description: 'data to be used for paging' },
                    ),
                    Type.Object(
                      {
                        version: Type.Optional(
                          Type.Object({
                            obsoleteDate: Type.Optional(
                              Type.Union([
                                Type.String({
                                  format: 'date',
                                  description:
                                    'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            resourceVersion: Type.Optional(
                              Type.String({
                                format: 'date',
                                description: 'The resource version of the object in the response',
                                examples: ['2018-12-31'],
                              }),
                            ),
                          }),
                        ),
                      },
                      { description: 'The version of the resource' },
                    ),
                    Type.Object(
                      {
                        messages: Type.Optional(
                          Type.Array(
                            Type.Object({
                              code: Type.Optional(
                                Type.Integer({
                                  description: 'Identifying code for the message',
                                  examples: [12],
                                }),
                              ),
                              description: Type.Optional(
                                Type.String({
                                  description: 'Describes the message',
                                  examples: ['Invalid value for <field>'],
                                }),
                              ),
                              id: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    format: 'uuid',
                                    description:
                                      'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                                    examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              properties: Type.Optional(
                                Type.Array(Type.String(), {
                                  description: 'An array that can contain additional information',
                                }),
                              ),
                              type: Type.Optional(
                                Type.String({
                                  description:
                                    'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                  examples: ['BrokenBusinessRule'],
                                }),
                              ),
                            }),
                          ),
                        ),
                      },
                      {
                        description:
                          'a broken business rule indacateds that the given payload is not valide',
                      },
                    ),
                    Type.Object({ _embedded: Type.Optional(Type.Array(Type.Object({}))) }),
                  ]),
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
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(
                      Type.String({
                        examples: ['Authorization has been denied for this request.'],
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
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(
                      Type.String({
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
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String({
            pattern: '^Bearer\\s[\\w-]+$',
            examples: ['Bearer <TOKEN>'],
          }),
          accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        version: Type.Optional(
                          Type.Object({
                            obsoleteDate: Type.Optional(
                              Type.Union([
                                Type.String({
                                  format: 'date',
                                  description:
                                    'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            resourceVersion: Type.Optional(
                              Type.String({
                                format: 'date',
                                description: 'The resource version of the object in the response',
                                examples: ['2018-12-31'],
                              }),
                            ),
                          }),
                        ),
                      },
                      { description: 'The version of the resource' },
                    ),
                    Type.Object(
                      {
                        messages: Type.Optional(
                          Type.Array(
                            Type.Object({
                              code: Type.Optional(
                                Type.Integer({
                                  description: 'Identifying code for the message',
                                  examples: [12],
                                }),
                              ),
                              description: Type.Optional(
                                Type.String({
                                  description: 'Describes the message',
                                  examples: ['<some warning>'],
                                }),
                              ),
                              id: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    format: 'uuid',
                                    description:
                                      'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity ',
                                    examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              properties: Type.Optional(
                                Type.Array(Type.String(), {
                                  description: 'An array that can contain additional information',
                                }),
                              ),
                              type: Type.Optional(
                                Type.String({
                                  description:
                                    'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                  examples: ['Warning'],
                                }),
                              ),
                            }),
                          ),
                        ),
                      },
                      {
                        description:
                          'a warning indacateds that the given payload is valide, however take notice of the warning this might ifluence behavour.',
                      },
                    ),
                    Type.Object({
                      content: Type.Optional(
                        Type.Object({
                          dataNewBusinessToken: Type.Optional(
                            Type.String({
                              description:
                                'The access token for calling the Data New Business (DNB) API.',
                              examples: [
                                'tKcYuqJtbo7Q0wBzRzDFN6mnDghfJfvMOLMj0mOj9W1EW0wk9k8bWmRLug-AprELWHqHIc9f7Q6rNQQ6U6MNDGvVkxcnZH62FCebdqPhquBUEI1q24eCiqsT3Vn8eC27sX5phOhgHK9_bP2lLnDbqZoo5Li7bKmpS75S0_U7SO_BLyl6p-5jJHV2ZS0XFzjEkwIYkW3rPq41nDmbpuh1kNOyxa1fRbfmGhVJnGmWsQBxPwwypC30wFPUcNHHIBXlrryAXESR5Kal8gOolC5n09FlBFKW2EnCDyC-Wl2I0j95MZTUXwr-5JqiOQNWsILLE0GVW5EPmfvXo7hIRhpi1nl-XyWgHEl6wah9mW0G2sVXnbD0oBfMbFSBXTTcZpsVo3yTJB',
                              ],
                              readOnly: true,
                            }),
                          ),
                          expiresIn: Type.Optional(
                            Type.Integer({
                              description: 'The number of seconds until the token expires.',
                              examples: [3600],
                              readOnly: true,
                            }),
                          ),
                        }),
                      ),
                    }),
                  ]),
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
                toStandardSchemaV1(
                  Type.Intersect([
                    Type.Object(
                      {
                        version: Type.Optional(
                          Type.Object({
                            obsoleteDate: Type.Optional(
                              Type.Union([
                                Type.String({
                                  format: 'date',
                                  description:
                                    'The date (can be null) on which the `resourceVersion` is no longer supported/available',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            resourceVersion: Type.Optional(
                              Type.String({
                                format: 'date',
                                description: 'The resource version of the object in the response',
                                examples: ['2018-12-31'],
                              }),
                            ),
                          }),
                        ),
                      },
                      { description: 'The version of the resource' },
                    ),
                    Type.Object(
                      {
                        messages: Type.Optional(
                          Type.Array(
                            Type.Object({
                              code: Type.Optional(
                                Type.Integer({
                                  description: 'Identifying code for the message',
                                  examples: [12],
                                }),
                              ),
                              description: Type.Optional(
                                Type.String({
                                  description: 'Describes the message',
                                  examples: ['Invalid value for <field>'],
                                }),
                              ),
                              id: Type.Optional(
                                Type.Union([
                                  Type.String({
                                    format: 'uuid',
                                    description:
                                      'In some cases when the message may relate to a specific entity, or specific group of entities, this field provides the identifier of that entity',
                                    examples: ['904d6856-6034-4624-bcbc-886188c115c5'],
                                  }),
                                  Type.Null(),
                                ]),
                              ),
                              properties: Type.Optional(
                                Type.Array(Type.String(), {
                                  description: 'An array that can contain additional information',
                                }),
                              ),
                              type: Type.Optional(
                                Type.String({
                                  description:
                                    'Indication of the type of message.\nSee [the general documentation for more information](./#section/Response/Messages)',
                                  examples: ['BrokenBusinessRule'],
                                }),
                              ),
                            }),
                          ),
                        ),
                      },
                      {
                        description:
                          'a broken business rule indacateds that the given payload is not valide',
                      },
                    ),
                    Type.Object({ content: Type.Optional(Type.Object({})) }),
                  ]),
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
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(
                      Type.String({
                        examples: ['Authorization has been denied for this request.'],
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
                toStandardSchemaV1(
                  Type.Object({
                    message: Type.Optional(
                      Type.String({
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
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String({
            pattern: '^Bearer\\s[\\w-]+$',
            examples: ['Bearer <TOKEN>'],
          }),
          accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
