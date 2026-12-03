import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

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
                        Schema.NullOr(
                          Schema.Struct({
                            applicationSetType: Schema.optionalKey(
                              Schema.Literals([
                                'Products',
                                'ExportDataTemplate',
                                'Rights',
                              ]).annotate({
                                description: 'The type of the set \n',
                                readOnly: false,
                              }),
                            ),
                            data: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Contains an array of objects in json structure.\n',
                                jsonSchemaExamples: ['json object'],
                                readOnly: false,
                              }),
                            ),
                            id: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isUUID(),
                                Schema.isPattern(
                                  /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                ),
                              ).annotate({
                                description: 'The unique identifier of an object (GUID/UUID)',
                                jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                readOnly: true,
                              }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Name of the exportset\n',
                                jsonSchemaExamples: ['Exportset Dienstverband'],
                                readOnly: false,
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
        '409': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    content: Schema.optionalKey(Schema.Struct({})),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationSetId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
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
          'if-match': Schema.optionalKey(Schema.String),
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
          description: 'OK',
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
      summary: 'Delete a specific applicationset for a user',
      tags: ['Applicationsets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ applicationSetId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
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
          'if-match': Schema.optionalKey(Schema.String),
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
                          Schema.NullOr(
                            Schema.Struct({
                              allowedTransitions: Schema.optionalKey(
                                Schema.NullOr(
                                  Schema.Array(
                                    Schema.Struct({
                                      description: Schema.optionalKey(
                                        Schema.NullOr(
                                          Schema.String.check(
                                            Schema.makeFilter((input) => [...input].length <= 256, {
                                              expected: 'a string of at most 256 characters',
                                            }),
                                          ),
                                        ).annotate({
                                          description: 'The description of the transition (task)',
                                          jsonSchemaExamples: ['Controleer de vergoedingen'],
                                          readOnly: true,
                                        }),
                                      ),
                                      href: Schema.optionalKey(
                                        Schema.String.annotate({
                                          jsonSchemaExamples: [
                                            'https://api.loket.nl/v2/providers/employers/workflows/{workflowId}/transition',
                                          ],
                                          readOnly: true,
                                        }),
                                      ),
                                      httpVerb: Schema.optionalKey(
                                        Schema.Literals(['POST', 'PATCH', 'PUT']).annotate({
                                          readOnly: true,
                                        }),
                                      ),
                                      transitions: Schema.optionalKey(
                                        Schema.Array(
                                          Schema.Struct({
                                            action: Schema.optionalKey(
                                              Schema.String.check(
                                                Schema.isUUID(),
                                                Schema.isPattern(
                                                  /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                                ),
                                              ).annotate({
                                                description:
                                                  'The unique identifier for the action to be taken',
                                                jsonSchemaExamples: [
                                                  'b14acd0d-75d7-4fc8-8b22-4a3924585cab',
                                                ],
                                                readOnly: true,
                                              }),
                                            ),
                                            description: Schema.optionalKey(
                                              Schema.String.annotate({
                                                description: 'Description of the action',
                                                jsonSchemaExamples: ['Approve'],
                                                readOnly: true,
                                              }),
                                            ),
                                          }),
                                        ).annotate({
                                          jsonSchemaExamples: [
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
                                        }),
                                      ),
                                    }),
                                  ),
                                ).annotate({
                                  description:
                                    'In this object the posible transitions are returned.\nBy sending a request to the `href` with the given `httpVerb` and one of the options given in `transitions` in the body. The workflow is transitioned to the given state.',
                                  readOnly: true,
                                }),
                              ),
                              assignee: Schema.optionalKey(
                                Schema.NullOr(
                                  Schema.Struct({
                                    role: Schema.optionalKey(
                                      Schema.NullOr(
                                        Schema.Struct({
                                          description: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description: 'A description of the role.',
                                              jsonSchemaExamples: ['Employer'],
                                              readOnly: true,
                                            }),
                                          ),
                                          id: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isUUID(),
                                              Schema.isPattern(
                                                /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                              ),
                                            ).annotate({
                                              description:
                                                'The unique identifier of an object (GUID/UUID)',
                                              jsonSchemaExamples: [
                                                'b14acd0d-75d7-4fc8-8b22-4a3924585cab',
                                              ],
                                              readOnly: false,
                                            }),
                                          ),
                                        }),
                                      ),
                                    ),
                                    user: Schema.optionalKey(
                                      Schema.NullOr(
                                        Schema.Struct({
                                          formattedName: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'preformatted user name for displaying. \\<lastname\\>\\", \\"\\<initials\\>\\" \\"\\<prefix\\>',
                                              jsonSchemaExamples: ['Jong, I'],
                                              readOnly: true,
                                            }),
                                          ),
                                          id: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isUUID(),
                                              Schema.isPattern(
                                                /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                              ),
                                            ).annotate({
                                              description:
                                                'The unique identifier of an object (GUID/UUID)',
                                              jsonSchemaExamples: [
                                                'b14acd0d-75d7-4fc8-8b22-4a3924585cab',
                                              ],
                                              readOnly: false,
                                            }),
                                          ),
                                          initials: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.makeFilter((input) => [...input].length <= 6, {
                                                expected: 'a string of at most 6 characters',
                                              }),
                                            ).annotate({
                                              description: 'The initials of the user',
                                              jsonSchemaExamples: ['I'],
                                              readOnly: true,
                                            }),
                                          ),
                                          lastName: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.makeFilter(
                                                (input) => [...input].length <= 25,
                                                { expected: 'a string of at most 25 characters' },
                                              ),
                                            ).annotate({
                                              description: 'The last name of the user',
                                              jsonSchemaExamples: ['Jong'],
                                              readOnly: true,
                                            }),
                                          ),
                                          prefix: Schema.optionalKey(
                                            Schema.NullOr(
                                              Schema.String.check(
                                                Schema.makeFilter(
                                                  (input) => [...input].length <= 10,
                                                  { expected: 'a string of at most 10 characters' },
                                                ),
                                              ),
                                            ).annotate({
                                              description: 'The prefix of the user',
                                              jsonSchemaExamples: ['de'],
                                              readOnly: true,
                                            }),
                                          ),
                                        }),
                                      ),
                                    ),
                                  }),
                                ).annotate({
                                  description:
                                    'A workflow is either assigned to a user or a role. A role can be filled by multiple users.',
                                }),
                              ),
                              data: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'A JSON representation of the mutation/data regarding this workflow',
                                  jsonSchemaExamples: [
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
                              id: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isUUID(),
                                  Schema.isPattern(
                                    /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                  ),
                                ).annotate({
                                  description: 'The unique identifier of an object (GUID/UUID)',
                                  jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                  readOnly: true,
                                }),
                              ),
                              initiatedBy: Schema.optionalKey(
                                Schema.Struct({
                                  formattedName: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'preformated user name for displaying. \\<lastname\\>\\", \\"\\<initials\\>\\" \\"\\<prefix\\>',
                                      jsonSchemaExamples: ['Jong, I'],
                                      readOnly: true,
                                    }),
                                  ),
                                  id: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isUUID(),
                                      Schema.isPattern(
                                        /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                      ),
                                    ).annotate({
                                      description: 'The unique identifier of an object (GUID/UUID)',
                                      jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                      readOnly: true,
                                    }),
                                  ),
                                  initials: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length <= 6, {
                                        expected: 'a string of at most 6 characters',
                                      }),
                                    ).annotate({
                                      description: 'The initials of the user',
                                      jsonSchemaExamples: ['I'],
                                      readOnly: true,
                                    }),
                                  ),
                                  lastName: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length <= 25, {
                                        expected: 'a string of at most 25 characters',
                                      }),
                                    ).annotate({
                                      description: 'The last name of the user',
                                      jsonSchemaExamples: ['Jong'],
                                      readOnly: true,
                                    }),
                                  ),
                                  prefix: Schema.optionalKey(
                                    Schema.NullOr(
                                      Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length <= 10, {
                                          expected: 'a string of at most 10 characters',
                                        }),
                                      ),
                                    ).annotate({
                                      description: 'The prefix of the user',
                                      jsonSchemaExamples: ['de'],
                                      readOnly: true,
                                    }),
                                  ),
                                }).annotate({ readOnly: true }),
                              ),
                              initiatedOn: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ).annotate({
                                  jsonSchemaExamples: ['2019-11-23T11:14:06Z'],
                                  readOnly: true,
                                }),
                              ),
                              lastModifiedBy: Schema.optionalKey(
                                Schema.Struct({
                                  formattedName: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'preformated user name for displaying. \\<lastname\\>\\", \\"\\<initials\\>\\" \\"\\<prefix\\>',
                                      jsonSchemaExamples: ['Jong, I'],
                                      readOnly: true,
                                    }),
                                  ),
                                  id: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isUUID(),
                                      Schema.isPattern(
                                        /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                      ),
                                    ).annotate({
                                      description: 'The unique identifier of an object (GUID/UUID)',
                                      jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                      readOnly: true,
                                    }),
                                  ),
                                  initials: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length <= 6, {
                                        expected: 'a string of at most 6 characters',
                                      }),
                                    ).annotate({
                                      description: 'The initials of the user',
                                      jsonSchemaExamples: ['I'],
                                      readOnly: true,
                                    }),
                                  ),
                                  lastName: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length <= 25, {
                                        expected: 'a string of at most 25 characters',
                                      }),
                                    ).annotate({
                                      description: 'The last name of the user',
                                      jsonSchemaExamples: ['Jong'],
                                      readOnly: true,
                                    }),
                                  ),
                                  prefix: Schema.optionalKey(
                                    Schema.NullOr(
                                      Schema.String.check(
                                        Schema.makeFilter((input) => [...input].length <= 10, {
                                          expected: 'a string of at most 10 characters',
                                        }),
                                      ),
                                    ).annotate({
                                      description: 'The prefix of the user',
                                      jsonSchemaExamples: ['de'],
                                      readOnly: true,
                                    }),
                                  ),
                                }).annotate({ readOnly: true }),
                              ),
                              lastModifiedOn: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                  ),
                                ).annotate({
                                  description:
                                    'date and time on which the last modification on the workflow was performed. This can be either by the system or a user.',
                                  jsonSchemaExamples: ['2019-11-23T11:14:06Z'],
                                  readOnly: true,
                                }),
                              ),
                              status: Schema.optionalKey(
                                Schema.Struct({
                                  key: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt32()).annotate({
                                      description: 'The unique identifier',
                                      jsonSchemaExamples: [1],
                                      readOnly: false,
                                    }),
                                  ),
                                  value: Schema.optionalKey(
                                    Schema.String.annotate({
                                      jsonSchemaExamples: ['In progress'],
                                      readOnly: true,
                                    }),
                                  ),
                                }).annotate({
                                  description: 'Indicates the status of the workflow as a whole.',
                                  readOnly: false,
                                }),
                              ),
                              trigger: Schema.optionalKey(
                                Schema.Struct({
                                  description: Schema.optionalKey(
                                    Schema.String.annotate({
                                      jsonSchemaExamples: ['Address change for employee'],
                                      readOnly: true,
                                    }),
                                  ),
                                  id: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isUUID(),
                                      Schema.isPattern(
                                        /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                      ),
                                    ).annotate({
                                      description: 'The unique identifier of an object (GUID/UUID)',
                                      jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                      readOnly: false,
                                    }),
                                  ),
                                }).annotate({
                                  description:
                                    'Indicates the trigger that started the workflow.\n\n`trigger` is a metadata field within the employer context. Possible values can be managed by the user. ',
                                  readOnly: true,
                                }),
                              ),
                              workflowTemplate: Schema.optionalKey(
                                Schema.Struct({
                                  description: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length <= 256, {
                                        expected: 'a string of at most 256 characters',
                                      }),
                                    ).annotate({
                                      jsonSchemaExamples: ['Approval by employer'],
                                      readOnly: true,
                                    }),
                                  ),
                                  id: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isUUID(),
                                      Schema.isPattern(
                                        /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                      ),
                                    ).annotate({
                                      description: 'The unique identifier of an object (GUID/UUID)',
                                      jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                      readOnly: false,
                                    }),
                                  ),
                                  version: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt32()).annotate({
                                      description:
                                        'The version of the workflow template this workflow was based on. Changes to a workflow template do not affect existing workflows.',
                                      jsonSchemaExamples: [2],
                                      readOnly: true,
                                    }),
                                  ),
                                }).annotate({
                                  description:
                                    'Indicates what workflow template was used to initiate the workflow.\n\n`workflowTemplate` is a metadata field within the employer context. Possible values can be managed by the user. ',
                                  readOnly: true,
                                }),
                              ),
                            }),
                          ),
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
      summary: 'Workflows initiated by the user',
      tags: ['Workflows'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['cancellationPeriodTimeUnit.key eq 4'] }),
          ),
          orderBy: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?\w+(,-?\w+)*$/)).annotate({
              jsonSchemaExamples: ['-companyName,address.houseNumber'],
            }),
          ),
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [2] }),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(250)))
            .annotate({ jsonSchemaExamples: [20] }),
        }),
      ),
    ),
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
                      _embedded: Schema.optionalKey(
                        Schema.Struct({
                          application: Schema.optionalKey(
                            Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isUUID(),
                                  Schema.isPattern(
                                    /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                  ),
                                ).annotate({
                                  description: 'The unique identifier of an object (GUID/UUID)',
                                  jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                  readOnly: true,
                                }),
                              ),
                              isBlocked: Schema.optionalKey(
                                Schema.Boolean.annotate({
                                  description:
                                    'Indicates whether the application as a whole is blocked (for all users)',
                                  jsonSchemaExamples: [true],
                                  readOnly: true,
                                }),
                              ),
                              logo: Schema.optionalKey(
                                Schema.NullOr(Schema.String).annotate({
                                  description: 'An URI to the logo of the client',
                                  jsonSchemaExamples: [
                                    'https://api.loket.nl/v2/application/{applicationId}/logo/{version}',
                                  ],
                                  readOnly: true,
                                }),
                              ),
                              name: Schema.optionalKey(
                                Schema.NullOr(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => [...input].length <= 100, {
                                      expected: 'a string of at most 100 characters',
                                    }),
                                  ),
                                ).annotate({
                                  jsonSchemaExamples: ['ABC international'],
                                  readOnly: true,
                                }),
                              ),
                            }).annotate({ readOnly: true }),
                          ),
                          createdOn: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'The time the integration was succesfully initiated',
                              jsonSchemaExamples: ['2018-05-08T15:16:49+02:00'],
                              readOnly: true,
                            }),
                          ),
                          isBlocked: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Indicates whether the application user combination is blocked (for this single user)',
                              jsonSchemaExamples: [true],
                              readOnly: false,
                            }),
                          ),
                          lastLogin: Schema.optionalKey(
                            Schema.NullOr(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ).annotate({
                              description: 'The time the integration was last active',
                              jsonSchemaExamples: ['2018-05-08T15:16:49+02:00'],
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
      summary: 'List of all the integrations for the logon user',
      tags: ['User'],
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
                          Schema.NullOr(
                            Schema.Struct({
                              applicationSetType: Schema.optionalKey(
                                Schema.Literals([
                                  'Products',
                                  'ExportDataTemplate',
                                  'Rights',
                                ]).annotate({
                                  description: 'The type of the set \n',
                                  readOnly: false,
                                }),
                              ),
                              data: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Contains an array of objects in json structure.\n',
                                  jsonSchemaExamples: ['json object'],
                                  readOnly: false,
                                }),
                              ),
                              id: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isUUID(),
                                  Schema.isPattern(
                                    /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                  ),
                                ).annotate({
                                  description: 'The unique identifier of an object (GUID/UUID)',
                                  jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                  readOnly: true,
                                }),
                              ),
                              name: Schema.optionalKey(
                                Schema.String.annotate({
                                  description: 'Name of the exportset\n',
                                  jsonSchemaExamples: ['Exportset Dienstverband'],
                                  readOnly: false,
                                }),
                              ),
                            }),
                          ),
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
      summary: 'List of applicationsets for a user',
      tags: ['Applicationsets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['cancellationPeriodTimeUnit.key eq 4'] }),
          ),
          orderBy: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?\w+(,-?\w+)*$/)).annotate({
              jsonSchemaExamples: ['-companyName,address.houseNumber'],
            }),
          ),
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [2] }),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(250)))
            .annotate({ jsonSchemaExamples: [20] }),
        }),
      ),
    ),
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
                        Schema.NullOr(
                          Schema.Struct({
                            applicationSetType: Schema.optionalKey(
                              Schema.Literals([
                                'Products',
                                'ExportDataTemplate',
                                'Rights',
                              ]).annotate({
                                description: 'The type of the set \n',
                                readOnly: false,
                              }),
                            ),
                            data: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Contains an array of objects in json structure.\n',
                                jsonSchemaExamples: ['json object'],
                                readOnly: false,
                              }),
                            ),
                            id: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isUUID(),
                                Schema.isPattern(
                                  /^[{(]?[0-9A-F]{8}[-]?([0-9A-F]{4}[-]?){3}[0-9A-F]{12}[)}]?$/,
                                ),
                              ).annotate({
                                description: 'The unique identifier of an object (GUID/UUID)',
                                jsonSchemaExamples: ['b14acd0d-75d7-4fc8-8b22-4a3924585cab'],
                                readOnly: true,
                              }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Name of the exportset\n',
                                jsonSchemaExamples: ['Exportset Dienstverband'],
                                readOnly: false,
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
          description: 'Created',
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
      summary: 'Create an applicationset for a user',
      tags: ['Applicationsets'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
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
                          url: Schema.optionalKey(
                            Schema.String.check(
                              Schema.makeFilter((input) => URL.canParse(input)),
                            ).annotate({
                              description: 'The URL to access the Benify portal',
                              jsonSchemaExamples: ['https://www.yourcampus.nl'],
                              readOnly: true,
                            }),
                          ),
                          validUntilDate: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description: 'The time at which the validity of the url ends',
                              jsonSchemaExamples: ['2022-05-08T15:16:49+02:00'],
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
      summary: 'Get Yourcampus URL for a user',
      tags: ['Employee benefits'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ userId: Schema.String.check(Schema.isUUID()) })),
    ),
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
