import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const usersHandler = new Hono()
  .put(
    '/users/applicationsets/:applicationSetId',
    describeRoute({
      description:
        '__Activity name:__ PutUserApplicationSetByApplicationSetId\n\n\n Edit the details for an applicationset.\n',
      operationId: 'PutUserApplicationSetByApplicationSetId',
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
                        Type.Union([
                          Type.Object({
                            applicationSetType: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('Products'),
                                  Type.Literal('ExportDataTemplate'),
                                  Type.Literal('Rights'),
                                ],
                                { description: 'The type of the set \n', readOnly: false },
                              ),
                            ),
                            data: Type.Optional(
                              Type.String({
                                description: 'Contains an array of objects in json structure.\n',
                                examples: ['json object'],
                                readOnly: false,
                              }),
                            ),
                            id: Type.Optional(
                              Type.String({
                                format: 'uuid',
                                pattern:
                                  '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
                                description: 'The unique identifier of an object (GUID/UUID)',
                                examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                readOnly: true,
                              }),
                            ),
                            name: Type.Optional(
                              Type.String({
                                description: 'Name of the exportset\n',
                                examples: ['Exportset Dienstverband'],
                                readOnly: false,
                              }),
                            ),
                          }),
                          Type.Null(),
                        ]),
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
        '409': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    content: Type.Optional(Type.Object({})),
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
                  }),
                ),
              ),
            },
          },
          description: 'Conflict',
        },
        '500': { description: 'Internal Server Error' },
      },
      summary: 'Edit the details of an applicationset for a user',
      tags: ['Applicationsets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ applicationSetId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String({
            pattern: '^Bearer\\s[\\w-]+$',
            examples: ['Bearer <TOKEN>'],
          }),
          accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
          'if-match': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/applicationsets/:applicationSetId',
    describeRoute({
      description:
        '__Activity name:__ DeleteUserApplicationSetByApplicationSetId\n\nDelete an applicationset for the user\n',
      operationId: 'DeleteUserApplicationSetByApplicationSetId',
      responses: {
        '200': {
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
      summary: 'Delete a specific applicationset for a user',
      tags: ['Applicationsets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ applicationSetId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          authorization: Type.String({
            pattern: '^Bearer\\s[\\w-]+$',
            examples: ['Bearer <TOKEN>'],
          }),
          accept: Type.String({ examples: ['application/json;version=2018-01-01'] }),
          'if-match': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/initiatedworkflows',
    describeRoute({
      description:
        '__Activity name:__ GetInitiatedWorkflowsByBearerToken\n    \n\nGet the workflows that are initiated by the user.\n',
      operationId: 'GetInitiatedWorkflowsByBearerToken',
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
                          Type.Union([
                            Type.Object({
                              allowedTransitions: Type.Optional(
                                Type.Union([
                                  Type.Array(
                                    Type.Object({
                                      description: Type.Optional(
                                        Type.Union([
                                          Type.String({
                                            maxLength: 256,
                                            description: 'The description of the transition (task)',
                                            examples: ['Controleer de vergoedingen'],
                                            readOnly: true,
                                          }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      href: Type.Optional(
                                        Type.String({
                                          examples: [
                                            'https://api.loket.nl/v2/providers/employers/workflows/{workflowId}/transition',
                                          ],
                                          readOnly: true,
                                        }),
                                      ),
                                      httpVerb: Type.Optional(
                                        Type.Union(
                                          [
                                            Type.Literal('POST'),
                                            Type.Literal('PATCH'),
                                            Type.Literal('PUT'),
                                          ],
                                          { readOnly: true },
                                        ),
                                      ),
                                      transitions: Type.Optional(
                                        Type.Array(
                                          Type.Object({
                                            action: Type.Optional(
                                              Type.String({
                                                format: 'uuid',
                                                pattern:
                                                  '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
                                                description:
                                                  'The unique identifier for the action to be taken',
                                                examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                                readOnly: true,
                                              }),
                                            ),
                                            description: Type.Optional(
                                              Type.String({
                                                description: 'Description of the action',
                                                examples: ['Approve'],
                                                readOnly: true,
                                              }),
                                            ),
                                          }),
                                          {
                                            examples: [
                                              [
                                                {
                                                  action: 'fabf3b25-abf9-4e8c-a8f7-81400d1b0e96',
                                                  description: 'Approve',
                                                },
                                                {
                                                  action: 'abc31d45-f593-4d73-8078-6caba9cebdcc',
                                                  description: 'Reject',
                                                },
                                              ],
                                            ],
                                            readOnly: true,
                                          },
                                        ),
                                      ),
                                    }),
                                    {
                                      description:
                                        'In this object the posible transitions are returned.\nBy sending a request to the `href` with the given `httpVerb` and one of the options given in `transitions` in the body. The workflow is transitioned to the given state.',
                                      readOnly: true,
                                    },
                                  ),
                                  Type.Null(),
                                ]),
                              ),
                              assignee: Type.Optional(
                                Type.Union([
                                  Type.Object(
                                    {
                                      role: Type.Optional(
                                        Type.Union([
                                          Type.Object({
                                            description: Type.Optional(
                                              Type.String({
                                                description: 'A description of the role.',
                                                examples: ['Employer'],
                                                readOnly: true,
                                              }),
                                            ),
                                            id: Type.Optional(
                                              Type.String({
                                                format: 'uuid',
                                                pattern:
                                                  '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
                                                description:
                                                  'The unique identifier of an object (GUID/UUID)',
                                                examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                                readOnly: false,
                                              }),
                                            ),
                                          }),
                                          Type.Null(),
                                        ]),
                                      ),
                                      user: Type.Optional(
                                        Type.Union([
                                          Type.Object({
                                            formattedName: Type.Optional(
                                              Type.String({
                                                description:
                                                  'preformatted user name for displaying. \\<lastname\\>\\", \\"\\<initials\\>\\" \\"\\<prefix\\>',
                                                examples: ['Jong, I'],
                                                readOnly: true,
                                              }),
                                            ),
                                            id: Type.Optional(
                                              Type.String({
                                                format: 'uuid',
                                                pattern:
                                                  '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
                                                description:
                                                  'The unique identifier of an object (GUID/UUID)',
                                                examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                                readOnly: false,
                                              }),
                                            ),
                                            initials: Type.Optional(
                                              Type.String({
                                                maxLength: 6,
                                                description: 'The initials of the user',
                                                examples: ['I'],
                                                readOnly: true,
                                              }),
                                            ),
                                            lastName: Type.Optional(
                                              Type.String({
                                                maxLength: 25,
                                                description: 'The last name of the user',
                                                examples: ['Jong'],
                                                readOnly: true,
                                              }),
                                            ),
                                            prefix: Type.Optional(
                                              Type.Union([
                                                Type.String({
                                                  maxLength: 10,
                                                  description: 'The prefix of the user',
                                                  examples: ['de'],
                                                  readOnly: true,
                                                }),
                                                Type.Null(),
                                              ]),
                                            ),
                                          }),
                                          Type.Null(),
                                        ]),
                                      ),
                                    },
                                    {
                                      description:
                                        'A workflow is either assigned to a user or a role. A role can be filled by multiple users.',
                                    },
                                  ),
                                  Type.Null(),
                                ]),
                              ),
                              data: Type.Optional(
                                Type.String({
                                  description:
                                    'A JSON representation of the mutation/data regarding this workflow',
                                  examples: [
                                    {
                                      address: {
                                        city: 'Leiden',
                                        country: { key: 1 },
                                        houseNumber: 12,
                                        houseNumberAddition: 'D',
                                        postalCode: '1234 AA',
                                        street: 'Voordijk',
                                      },
                                    },
                                  ],
                                  readOnly: true,
                                }),
                              ),
                              id: Type.Optional(
                                Type.String({
                                  format: 'uuid',
                                  pattern:
                                    '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
                                  description: 'The unique identifier of an object (GUID/UUID)',
                                  examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                  readOnly: true,
                                }),
                              ),
                              initiatedBy: Type.Optional(
                                Type.Object(
                                  {
                                    formattedName: Type.Optional(
                                      Type.String({
                                        description:
                                          'preformated user name for displaying. \\<lastname\\>\\", \\"\\<initials\\>\\" \\"\\<prefix\\>',
                                        examples: ['Jong, I'],
                                        readOnly: true,
                                      }),
                                    ),
                                    id: Type.Optional(
                                      Type.String({
                                        format: 'uuid',
                                        pattern:
                                          '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
                                        description:
                                          'The unique identifier of an object (GUID/UUID)',
                                        examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                        readOnly: true,
                                      }),
                                    ),
                                    initials: Type.Optional(
                                      Type.String({
                                        maxLength: 6,
                                        description: 'The initials of the user',
                                        examples: ['I'],
                                        readOnly: true,
                                      }),
                                    ),
                                    lastName: Type.Optional(
                                      Type.String({
                                        maxLength: 25,
                                        description: 'The last name of the user',
                                        examples: ['Jong'],
                                        readOnly: true,
                                      }),
                                    ),
                                    prefix: Type.Optional(
                                      Type.Union([
                                        Type.String({
                                          maxLength: 10,
                                          description: 'The prefix of the user',
                                          examples: ['de'],
                                          readOnly: true,
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                  },
                                  { readOnly: true },
                                ),
                              ),
                              initiatedOn: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  examples: ['2019-11-23T11:14:06Z'],
                                  readOnly: true,
                                }),
                              ),
                              lastModifiedBy: Type.Optional(
                                Type.Object(
                                  {
                                    formattedName: Type.Optional(
                                      Type.String({
                                        description:
                                          'preformated user name for displaying. \\<lastname\\>\\", \\"\\<initials\\>\\" \\"\\<prefix\\>',
                                        examples: ['Jong, I'],
                                        readOnly: true,
                                      }),
                                    ),
                                    id: Type.Optional(
                                      Type.String({
                                        format: 'uuid',
                                        pattern:
                                          '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
                                        description:
                                          'The unique identifier of an object (GUID/UUID)',
                                        examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                        readOnly: true,
                                      }),
                                    ),
                                    initials: Type.Optional(
                                      Type.String({
                                        maxLength: 6,
                                        description: 'The initials of the user',
                                        examples: ['I'],
                                        readOnly: true,
                                      }),
                                    ),
                                    lastName: Type.Optional(
                                      Type.String({
                                        maxLength: 25,
                                        description: 'The last name of the user',
                                        examples: ['Jong'],
                                        readOnly: true,
                                      }),
                                    ),
                                    prefix: Type.Optional(
                                      Type.Union([
                                        Type.String({
                                          maxLength: 10,
                                          description: 'The prefix of the user',
                                          examples: ['de'],
                                          readOnly: true,
                                        }),
                                        Type.Null(),
                                      ]),
                                    ),
                                  },
                                  { readOnly: true },
                                ),
                              ),
                              lastModifiedOn: Type.Optional(
                                Type.String({
                                  format: 'date-time',
                                  description:
                                    'date and time on which the last modification on the workflow was performed. This can be either by the system or a user.',
                                  examples: ['2019-11-23T11:14:06Z'],
                                  readOnly: true,
                                }),
                              ),
                              status: Type.Optional(
                                Type.Object(
                                  {
                                    key: Type.Optional(
                                      Type.Integer({
                                        description: 'The unique identifier',
                                        examples: [1],
                                        readOnly: false,
                                      }),
                                    ),
                                    value: Type.Optional(
                                      Type.String({ examples: ['In progress'], readOnly: true }),
                                    ),
                                  },
                                  {
                                    description: 'Indicates the status of the workflow as a whole.',
                                    readOnly: false,
                                  },
                                ),
                              ),
                              trigger: Type.Optional(
                                Type.Object(
                                  {
                                    description: Type.Optional(
                                      Type.String({
                                        examples: ['Address change for employee'],
                                        readOnly: true,
                                      }),
                                    ),
                                    id: Type.Optional(
                                      Type.String({
                                        format: 'uuid',
                                        pattern:
                                          '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
                                        description:
                                          'The unique identifier of an object (GUID/UUID)',
                                        examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                        readOnly: false,
                                      }),
                                    ),
                                  },
                                  {
                                    description:
                                      'Indicates the trigger that started the workflow.\n\n`trigger` is a metadata field within the employer context. Possible values can be managed by the user. ',
                                    readOnly: true,
                                  },
                                ),
                              ),
                              workflowTemplate: Type.Optional(
                                Type.Object(
                                  {
                                    description: Type.Optional(
                                      Type.String({
                                        maxLength: 256,
                                        examples: ['Approval by employer'],
                                        readOnly: true,
                                      }),
                                    ),
                                    id: Type.Optional(
                                      Type.String({
                                        format: 'uuid',
                                        pattern:
                                          '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
                                        description:
                                          'The unique identifier of an object (GUID/UUID)',
                                        examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                        readOnly: false,
                                      }),
                                    ),
                                    version: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'The version of the workflow template this workflow was based on. Changes to a workflow template do not affect existing workflows.',
                                        examples: [2],
                                        readOnly: true,
                                      }),
                                    ),
                                  },
                                  {
                                    description:
                                      'Indicates what workflow template was used to initiate the workflow.\n\n`workflowTemplate` is a metadata field within the employer context. Possible values can be managed by the user. ',
                                    readOnly: true,
                                  },
                                ),
                              ),
                            }),
                            Type.Null(),
                          ]),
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
      summary: 'Workflows initiated by the user',
      tags: ['Workflows'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
          orderBy: Type.Optional(
            Type.String({
              pattern: '^-?\\w+(,-?\\w+)*$',
              examples: ['-companyName,address.houseNumber'],
            }),
          ),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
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
    '/users/integrations',
    describeRoute({
      description:
        '__Activity name:__ GetIntegrationsByBearerToken\n    \n\nList of all the integrations for the logon user\n',
      operationId: 'GetIntegrationsByBearerToken',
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
                      _embedded: Type.Optional(
                        Type.Object({
                          application: Type.Optional(
                            Type.Object(
                              {
                                id: Type.Optional(
                                  Type.String({
                                    format: 'uuid',
                                    pattern:
                                      '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
                                    description: 'The unique identifier of an object (GUID/UUID)',
                                    examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                    readOnly: true,
                                  }),
                                ),
                                isBlocked: Type.Optional(
                                  Type.Boolean({
                                    description:
                                      'Indicates whether the application as a whole is blocked (for all users)',
                                    examples: [true],
                                    readOnly: true,
                                  }),
                                ),
                                logo: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      description: 'An URI to the logo of the client',
                                      examples: [
                                        'https://api.loket.nl/v2/application/{applicationId}/logo/{version}',
                                      ],
                                      readOnly: true,
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                name: Type.Optional(
                                  Type.Union([
                                    Type.String({
                                      maxLength: 100,
                                      examples: ['ABC international'],
                                      readOnly: true,
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                              },
                              { readOnly: true },
                            ),
                          ),
                          createdOn: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'The time the integration was succesfully initiated',
                              examples: ['2018-05-08T15:16:49+02:00'],
                              readOnly: true,
                            }),
                          ),
                          isBlocked: Type.Optional(
                            Type.Boolean({
                              description:
                                'Indicates whether the application user combination is blocked (for this single user)',
                              examples: [true],
                              readOnly: false,
                            }),
                          ),
                          lastLogin: Type.Optional(
                            Type.Union([
                              Type.String({
                                format: 'date-time',
                                description: 'The time the integration was last active',
                                examples: ['2018-05-08T15:16:49+02:00'],
                                readOnly: true,
                              }),
                              Type.Null(),
                            ]),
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
      summary: 'List of all the integrations for the logon user',
      tags: ['User'],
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
    '/users/:userId/applicationsets',
    describeRoute({
      description:
        '__Activity name:__ GetApplicationsetsByUserId\n    \n\nGet the list of Applicationsets for a user. \n',
      operationId: 'GetApplicationsetsByUserId',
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
                          Type.Union([
                            Type.Object({
                              applicationSetType: Type.Optional(
                                Type.Union(
                                  [
                                    Type.Literal('Products'),
                                    Type.Literal('ExportDataTemplate'),
                                    Type.Literal('Rights'),
                                  ],
                                  { description: 'The type of the set \n', readOnly: false },
                                ),
                              ),
                              data: Type.Optional(
                                Type.String({
                                  description: 'Contains an array of objects in json structure.\n',
                                  examples: ['json object'],
                                  readOnly: false,
                                }),
                              ),
                              id: Type.Optional(
                                Type.String({
                                  format: 'uuid',
                                  pattern:
                                    '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
                                  description: 'The unique identifier of an object (GUID/UUID)',
                                  examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                  readOnly: true,
                                }),
                              ),
                              name: Type.Optional(
                                Type.String({
                                  description: 'Name of the exportset\n',
                                  examples: ['Exportset Dienstverband'],
                                  readOnly: false,
                                }),
                              ),
                            }),
                            Type.Null(),
                          ]),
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
      summary: 'List of applicationsets for a user',
      tags: ['Applicationsets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(Type.String({ examples: ['cancellationPeriodTimeUnit.key eq 4'] })),
          orderBy: Type.Optional(
            Type.String({
              pattern: '^-?\\w+(,-?\\w+)*$',
              examples: ['-companyName,address.houseNumber'],
            }),
          ),
          pageNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '250' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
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
  .post(
    '/users/:userId/applicationsets',
    describeRoute({
      description:
        '__Activity name:__ PostApplicationSetByUserId\n    \n\nCreate an applicationset for a user.\n',
      operationId: 'PostApplicationSetByUserId',
      responses: {
        '201': {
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
                        Type.Union([
                          Type.Object({
                            applicationSetType: Type.Optional(
                              Type.Union(
                                [
                                  Type.Literal('Products'),
                                  Type.Literal('ExportDataTemplate'),
                                  Type.Literal('Rights'),
                                ],
                                { description: 'The type of the set \n', readOnly: false },
                              ),
                            ),
                            data: Type.Optional(
                              Type.String({
                                description: 'Contains an array of objects in json structure.\n',
                                examples: ['json object'],
                                readOnly: false,
                              }),
                            ),
                            id: Type.Optional(
                              Type.String({
                                format: 'uuid',
                                pattern:
                                  '^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$',
                                description: 'The unique identifier of an object (GUID/UUID)',
                                examples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                readOnly: true,
                              }),
                            ),
                            name: Type.Optional(
                              Type.String({
                                description: 'Name of the exportset\n',
                                examples: ['Exportset Dienstverband'],
                                readOnly: false,
                              }),
                            ),
                          }),
                          Type.Null(),
                        ]),
                      ),
                    }),
                  ]),
                ),
              ),
            },
          },
          description: 'Created',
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
      summary: 'Create an applicationset for a user',
      tags: ['Applicationsets'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    ),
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
    '/users/:userId/yourcampusurl',
    describeRoute({
      description:
        '__Activity name :__ GetYourcampusUrlByUserId\n\nGet a URL to access the Yourcampus portal for a user\n',
      operationId: 'GetYourcampusUrlByUserId',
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
                          url: Type.Optional(
                            Type.String({
                              description: 'The URL to access the Benify portal',
                              examples: ['https://www.yourcampus.nl'],
                              readOnly: true,
                            }),
                          ),
                          validUntilDate: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'The time at which the validity of the url ends',
                              examples: ['2022-05-08T15:16:49+02:00'],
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
      summary: 'Get Yourcampus URL for a user',
      tags: ['Employee benefits'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ userId: Type.String({ format: 'uuid' }) })),
    ),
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
