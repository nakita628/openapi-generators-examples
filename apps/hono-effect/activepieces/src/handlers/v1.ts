import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { EmbeddingInputSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/folders',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/folders',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ displayName: Schema.String, projectId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/folders/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ displayName: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/folders/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['ENABLED', 'DISABLED']))),
            ),
          ),
          projectId: Schema.String,
          name: Schema.optionalKey(Schema.String),
          agentExternalIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          versionState: Schema.optionalKey(Schema.Literals(['LOCKED', 'DRAFT'])),
          connectionExternalIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          externalIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayName: Schema.String,
          folderId: Schema.optionalKey(Schema.String),
          folderName: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          templateId: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            type: Schema.Literal('MOVE_ACTION'),
            request: Schema.Struct({
              name: Schema.String,
              newParentStep: Schema.String,
              stepLocationRelativeToNewParent: Schema.optionalKey(
                Schema.Literals(['AFTER', 'INSIDE_LOOP', 'INSIDE_BRANCH']),
              ),
              branchIndex: Schema.optionalKey(Schema.Number),
            }),
          }).annotate({ description: 'Move Action' }),
          Schema.Struct({
            type: Schema.Literal('CHANGE_STATUS'),
            request: Schema.Struct({ status: Schema.Literals(['ENABLED', 'DISABLED']) }),
          }).annotate({ description: 'Change Status' }),
          Schema.Struct({
            type: Schema.Literal('LOCK_AND_PUBLISH'),
            request: Schema.Struct({
              status: Schema.optionalKey(Schema.Literals(['ENABLED', 'DISABLED'])),
            }),
          }).annotate({ description: 'Lock and Publish' }),
          Schema.Struct({
            type: Schema.Literal('USE_AS_DRAFT'),
            request: Schema.Struct({ versionId: Schema.String }),
          }).annotate({ description: 'Copy as Draft' }),
          Schema.Struct({ type: Schema.Literal('LOCK_FLOW'), request: Schema.Struct({}) }).annotate(
            { description: 'Lock Flow' },
          ),
          Schema.Struct({
            type: Schema.Literal('IMPORT_FLOW'),
            request: Schema.Struct({
              displayName: Schema.String,
              trigger: Schema.Union([
                Schema.Struct({
                  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: Schema.Boolean,
                  displayName: Schema.String,
                  nextAction: Schema.optionalKey(Schema.Unknown),
                  lastUpdatedDate: Schema.String,
                  type: Schema.Literal('PIECE_TRIGGER'),
                  settings: Schema.Struct({
                    sampleData: Schema.optionalKey(
                      Schema.Struct({
                        sampleDataFileId: Schema.optionalKey(Schema.String),
                        sampleDataInputFileId: Schema.optionalKey(Schema.String),
                        lastTestDate: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    propertySettings: Schema.Record(
                      Schema.String,
                      Schema.Struct({
                        type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                        schema: Schema.optionalKey(Schema.Unknown),
                      }),
                    ),
                    customLogoUrl: Schema.optionalKey(Schema.String),
                    pieceName: Schema.String,
                    pieceVersion: Schema.String.check(
                      Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                    ),
                    triggerName: Schema.optionalKey(Schema.String),
                    input: Schema.Record(Schema.String, Schema.Unknown),
                  }),
                }),
                Schema.Struct({
                  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: Schema.Boolean,
                  displayName: Schema.String,
                  nextAction: Schema.optionalKey(Schema.Unknown),
                  lastUpdatedDate: Schema.String,
                  type: Schema.Literal('EMPTY'),
                  settings: Schema.Unknown,
                }),
              ]),
              schemaVersion: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              notes: Schema.optionalKey(
                Schema.Union([
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.String,
                      content: Schema.String,
                      ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      color: Schema.Literals([
                        'orange',
                        'red',
                        'green',
                        'blue',
                        'purple',
                        'yellow',
                      ]),
                      position: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                      size: Schema.Struct({ width: Schema.Number, height: Schema.Number }),
                      createdAt: Schema.String,
                      updatedAt: Schema.String,
                    }),
                  ),
                  Schema.Null,
                ]),
              ),
            }),
          }).annotate({ description: 'Import Flow' }),
          Schema.Struct({
            type: Schema.Literal('CHANGE_NAME'),
            request: Schema.Struct({ displayName: Schema.String }),
          }).annotate({ description: 'Change Name' }),
          Schema.Struct({
            type: Schema.Literal('DELETE_ACTION'),
            request: Schema.Struct({ names: Schema.Array(Schema.String) }),
          }).annotate({ description: 'Delete Action' }),
          Schema.Struct({
            type: Schema.Literal('UPDATE_ACTION'),
            request: Schema.Union([
              Schema.Struct({
                ...Schema.Struct({
                  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: Schema.Boolean,
                  displayName: Schema.String,
                  skip: Schema.optionalKey(Schema.Boolean),
                  type: Schema.Literal('CODE'),
                }).fields,
                ...Schema.Struct({
                  settings: Schema.Struct({
                    customLogoUrl: Schema.optionalKey(Schema.String),
                    sourceCode: Schema.Struct({ packageJson: Schema.String, code: Schema.String }),
                    input: Schema.Record(Schema.String, Schema.Unknown),
                    errorHandlingOptions: Schema.optionalKey(
                      Schema.Struct({
                        continueOnFailure: Schema.optionalKey(
                          Schema.Struct({ value: Schema.optionalKey(Schema.Boolean) }),
                        ),
                        retryOnFailure: Schema.optionalKey(
                          Schema.Struct({ value: Schema.optionalKey(Schema.Boolean) }),
                        ),
                      }),
                    ),
                  }),
                }).fields,
              }),
              Schema.Struct({
                ...Schema.Struct({
                  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: Schema.Boolean,
                  displayName: Schema.String,
                  skip: Schema.optionalKey(Schema.Boolean),
                  type: Schema.Literal('LOOP_ON_ITEMS'),
                }).fields,
                ...Schema.Struct({
                  settings: Schema.Struct({
                    customLogoUrl: Schema.optionalKey(Schema.String),
                    items: Schema.String,
                  }),
                }).fields,
              }),
              Schema.Struct({
                ...Schema.Struct({
                  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: Schema.Boolean,
                  displayName: Schema.String,
                  skip: Schema.optionalKey(Schema.Boolean),
                  type: Schema.Literal('PIECE'),
                }).fields,
                ...Schema.Struct({
                  settings: Schema.Struct({
                    customLogoUrl: Schema.optionalKey(Schema.String),
                    propertySettings: Schema.Record(
                      Schema.String,
                      Schema.Struct({
                        type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                        schema: Schema.optionalKey(Schema.Unknown),
                      }),
                    ),
                    pieceName: Schema.String,
                    pieceVersion: Schema.String.check(
                      Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                    ),
                    actionName: Schema.optionalKey(Schema.String),
                    input: Schema.Record(Schema.String, Schema.Unknown),
                    errorHandlingOptions: Schema.optionalKey(
                      Schema.Struct({
                        continueOnFailure: Schema.optionalKey(
                          Schema.Struct({ value: Schema.optionalKey(Schema.Boolean) }),
                        ),
                        retryOnFailure: Schema.optionalKey(
                          Schema.Struct({ value: Schema.optionalKey(Schema.Boolean) }),
                        ),
                      }),
                    ),
                  }),
                }).fields,
              }),
              Schema.Struct({
                ...Schema.Struct({
                  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: Schema.Boolean,
                  displayName: Schema.String,
                  skip: Schema.optionalKey(Schema.Boolean),
                  type: Schema.Literal('ROUTER'),
                }).fields,
                ...Schema.Struct({
                  settings: Schema.Struct({
                    customLogoUrl: Schema.optionalKey(Schema.String),
                    branches: Schema.Array(
                      Schema.Union([
                        Schema.Struct({
                          conditions: Schema.Array(
                            Schema.Array(
                              Schema.Union([
                                Schema.Struct({
                                  firstValue: Schema.String,
                                  secondValue: Schema.String,
                                  caseSensitive: Schema.optionalKey(Schema.Boolean),
                                  operator: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal('TEXT_CONTAINS'),
                                      Schema.Literal('TEXT_DOES_NOT_CONTAIN'),
                                      Schema.Literal('TEXT_EXACTLY_MATCHES'),
                                      Schema.Literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                      Schema.Literal('TEXT_START_WITH'),
                                      Schema.Literal('TEXT_DOES_NOT_START_WITH'),
                                      Schema.Literal('TEXT_ENDS_WITH'),
                                      Schema.Literal('TEXT_DOES_NOT_END_WITH'),
                                      Schema.Literal('LIST_CONTAINS'),
                                      Schema.Literal('LIST_DOES_NOT_CONTAIN'),
                                    ]),
                                  ),
                                }),
                                Schema.Struct({
                                  firstValue: Schema.String,
                                  secondValue: Schema.String,
                                  operator: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal('NUMBER_IS_GREATER_THAN'),
                                      Schema.Literal('NUMBER_IS_LESS_THAN'),
                                      Schema.Literal('NUMBER_IS_EQUAL_TO'),
                                    ]),
                                  ),
                                }),
                                Schema.Struct({
                                  firstValue: Schema.String,
                                  secondValue: Schema.String,
                                  operator: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal('DATE_IS_BEFORE'),
                                      Schema.Literal('DATE_IS_EQUAL'),
                                      Schema.Literal('DATE_IS_AFTER'),
                                    ]),
                                  ),
                                }),
                                Schema.Struct({
                                  firstValue: Schema.String,
                                  operator: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal('EXISTS'),
                                      Schema.Literal('DOES_NOT_EXIST'),
                                      Schema.Literal('BOOLEAN_IS_TRUE'),
                                      Schema.Literal('BOOLEAN_IS_FALSE'),
                                      Schema.Literal('LIST_IS_EMPTY'),
                                      Schema.Literal('LIST_IS_NOT_EMPTY'),
                                    ]),
                                  ),
                                }),
                              ]),
                            ),
                          ),
                          branchType: Schema.Literal('CONDITION'),
                          branchName: Schema.String,
                        }),
                        Schema.Struct({
                          branchType: Schema.Literal('FALLBACK'),
                          branchName: Schema.String,
                        }),
                      ]),
                    ),
                    executionType: Schema.Literals(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
                  }),
                }).fields,
              }),
            ]),
          }).annotate({ description: 'Update Action' }),
          Schema.Struct({
            type: Schema.Literal('ADD_ACTION'),
            request: Schema.Struct({
              parentStep: Schema.String,
              stepLocationRelativeToParent: Schema.optionalKey(
                Schema.Literals(['AFTER', 'INSIDE_LOOP', 'INSIDE_BRANCH']),
              ),
              branchIndex: Schema.optionalKey(Schema.Number),
              action: Schema.Union([
                Schema.Struct({
                  ...Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    skip: Schema.optionalKey(Schema.Boolean),
                    type: Schema.Literal('CODE'),
                  }).fields,
                  ...Schema.Struct({
                    settings: Schema.Struct({
                      customLogoUrl: Schema.optionalKey(Schema.String),
                      sourceCode: Schema.Struct({
                        packageJson: Schema.String,
                        code: Schema.String,
                      }),
                      input: Schema.Record(Schema.String, Schema.Unknown),
                      errorHandlingOptions: Schema.optionalKey(
                        Schema.Struct({
                          continueOnFailure: Schema.optionalKey(
                            Schema.Struct({ value: Schema.optionalKey(Schema.Boolean) }),
                          ),
                          retryOnFailure: Schema.optionalKey(
                            Schema.Struct({ value: Schema.optionalKey(Schema.Boolean) }),
                          ),
                        }),
                      ),
                    }),
                  }).fields,
                }),
                Schema.Struct({
                  ...Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    skip: Schema.optionalKey(Schema.Boolean),
                    type: Schema.Literal('LOOP_ON_ITEMS'),
                  }).fields,
                  ...Schema.Struct({
                    settings: Schema.Struct({
                      customLogoUrl: Schema.optionalKey(Schema.String),
                      items: Schema.String,
                    }),
                  }).fields,
                }),
                Schema.Struct({
                  ...Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    skip: Schema.optionalKey(Schema.Boolean),
                    type: Schema.Literal('PIECE'),
                  }).fields,
                  ...Schema.Struct({
                    settings: Schema.Struct({
                      customLogoUrl: Schema.optionalKey(Schema.String),
                      propertySettings: Schema.Record(
                        Schema.String,
                        Schema.Struct({
                          type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                          schema: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                      pieceName: Schema.String,
                      pieceVersion: Schema.String.check(
                        Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                      ),
                      actionName: Schema.optionalKey(Schema.String),
                      input: Schema.Record(Schema.String, Schema.Unknown),
                      errorHandlingOptions: Schema.optionalKey(
                        Schema.Struct({
                          continueOnFailure: Schema.optionalKey(
                            Schema.Struct({ value: Schema.optionalKey(Schema.Boolean) }),
                          ),
                          retryOnFailure: Schema.optionalKey(
                            Schema.Struct({ value: Schema.optionalKey(Schema.Boolean) }),
                          ),
                        }),
                      ),
                    }),
                  }).fields,
                }),
                Schema.Struct({
                  ...Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    skip: Schema.optionalKey(Schema.Boolean),
                    type: Schema.Literal('ROUTER'),
                  }).fields,
                  ...Schema.Struct({
                    settings: Schema.Struct({
                      customLogoUrl: Schema.optionalKey(Schema.String),
                      branches: Schema.Array(
                        Schema.Union([
                          Schema.Struct({
                            conditions: Schema.Array(
                              Schema.Array(
                                Schema.Union([
                                  Schema.Struct({
                                    firstValue: Schema.String,
                                    secondValue: Schema.String,
                                    caseSensitive: Schema.optionalKey(Schema.Boolean),
                                    operator: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal('TEXT_CONTAINS'),
                                        Schema.Literal('TEXT_DOES_NOT_CONTAIN'),
                                        Schema.Literal('TEXT_EXACTLY_MATCHES'),
                                        Schema.Literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                        Schema.Literal('TEXT_START_WITH'),
                                        Schema.Literal('TEXT_DOES_NOT_START_WITH'),
                                        Schema.Literal('TEXT_ENDS_WITH'),
                                        Schema.Literal('TEXT_DOES_NOT_END_WITH'),
                                        Schema.Literal('LIST_CONTAINS'),
                                        Schema.Literal('LIST_DOES_NOT_CONTAIN'),
                                      ]),
                                    ),
                                  }),
                                  Schema.Struct({
                                    firstValue: Schema.String,
                                    secondValue: Schema.String,
                                    operator: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal('NUMBER_IS_GREATER_THAN'),
                                        Schema.Literal('NUMBER_IS_LESS_THAN'),
                                        Schema.Literal('NUMBER_IS_EQUAL_TO'),
                                      ]),
                                    ),
                                  }),
                                  Schema.Struct({
                                    firstValue: Schema.String,
                                    secondValue: Schema.String,
                                    operator: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal('DATE_IS_BEFORE'),
                                        Schema.Literal('DATE_IS_EQUAL'),
                                        Schema.Literal('DATE_IS_AFTER'),
                                      ]),
                                    ),
                                  }),
                                  Schema.Struct({
                                    firstValue: Schema.String,
                                    operator: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal('EXISTS'),
                                        Schema.Literal('DOES_NOT_EXIST'),
                                        Schema.Literal('BOOLEAN_IS_TRUE'),
                                        Schema.Literal('BOOLEAN_IS_FALSE'),
                                        Schema.Literal('LIST_IS_EMPTY'),
                                        Schema.Literal('LIST_IS_NOT_EMPTY'),
                                      ]),
                                    ),
                                  }),
                                ]),
                              ),
                            ),
                            branchType: Schema.Literal('CONDITION'),
                            branchName: Schema.String,
                          }),
                          Schema.Struct({
                            branchType: Schema.Literal('FALLBACK'),
                            branchName: Schema.String,
                          }),
                        ]),
                      ),
                      executionType: Schema.Literals(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
                    }),
                  }).fields,
                }),
              ]),
            }),
          }).annotate({ description: 'Add Action' }),
          Schema.Struct({
            type: Schema.Literal('UPDATE_TRIGGER'),
            request: Schema.Union([
              Schema.Struct({
                name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: Schema.Boolean,
                displayName: Schema.String,
                nextAction: Schema.optionalKey(Schema.Unknown),
                type: Schema.Literal('EMPTY'),
                settings: Schema.Unknown,
              }),
              Schema.Struct({
                ...Schema.Struct({
                  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: Schema.Boolean,
                  displayName: Schema.String,
                  nextAction: Schema.optionalKey(Schema.Unknown),
                  type: Schema.Literal('PIECE_TRIGGER'),
                }).fields,
                ...Schema.Struct({
                  settings: Schema.Struct({
                    propertySettings: Schema.Record(
                      Schema.String,
                      Schema.Struct({
                        type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                        schema: Schema.optionalKey(Schema.Unknown),
                      }),
                    ),
                    customLogoUrl: Schema.optionalKey(Schema.String),
                    pieceName: Schema.String,
                    pieceVersion: Schema.String.check(
                      Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                    ),
                    triggerName: Schema.optionalKey(Schema.String),
                    input: Schema.Record(Schema.String, Schema.Unknown),
                  }),
                }).fields,
              }),
            ]),
          }).annotate({ description: 'Update Trigger' }),
          Schema.Struct({
            type: Schema.Literal('CHANGE_FOLDER'),
            request: Schema.Struct({
              folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            }),
          }).annotate({ description: 'Change Folder' }),
          Schema.Struct({
            type: Schema.Literal('DUPLICATE_ACTION'),
            request: Schema.Struct({ stepName: Schema.String }),
          }).annotate({ description: 'Duplicate Action' }),
          Schema.Struct({
            type: Schema.Literal('DELETE_BRANCH'),
            request: Schema.Struct({ branchIndex: Schema.Number, stepName: Schema.String }),
          }).annotate({ description: 'Delete Branch' }),
          Schema.Struct({
            type: Schema.Literal('ADD_BRANCH'),
            request: Schema.Struct({
              branchIndex: Schema.Number,
              stepName: Schema.String,
              conditions: Schema.optionalKey(
                Schema.Array(
                  Schema.Array(
                    Schema.Union([
                      Schema.Struct({
                        firstValue: Schema.String,
                        secondValue: Schema.String,
                        caseSensitive: Schema.optionalKey(Schema.Boolean),
                        operator: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal('TEXT_CONTAINS'),
                            Schema.Literal('TEXT_DOES_NOT_CONTAIN'),
                            Schema.Literal('TEXT_EXACTLY_MATCHES'),
                            Schema.Literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                            Schema.Literal('TEXT_START_WITH'),
                            Schema.Literal('TEXT_DOES_NOT_START_WITH'),
                            Schema.Literal('TEXT_ENDS_WITH'),
                            Schema.Literal('TEXT_DOES_NOT_END_WITH'),
                            Schema.Literal('LIST_CONTAINS'),
                            Schema.Literal('LIST_DOES_NOT_CONTAIN'),
                          ]),
                        ),
                      }),
                      Schema.Struct({
                        firstValue: Schema.String,
                        secondValue: Schema.String,
                        operator: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal('NUMBER_IS_GREATER_THAN'),
                            Schema.Literal('NUMBER_IS_LESS_THAN'),
                            Schema.Literal('NUMBER_IS_EQUAL_TO'),
                          ]),
                        ),
                      }),
                      Schema.Struct({
                        firstValue: Schema.String,
                        secondValue: Schema.String,
                        operator: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal('DATE_IS_BEFORE'),
                            Schema.Literal('DATE_IS_EQUAL'),
                            Schema.Literal('DATE_IS_AFTER'),
                          ]),
                        ),
                      }),
                      Schema.Struct({
                        firstValue: Schema.String,
                        operator: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal('EXISTS'),
                            Schema.Literal('DOES_NOT_EXIST'),
                            Schema.Literal('BOOLEAN_IS_TRUE'),
                            Schema.Literal('BOOLEAN_IS_FALSE'),
                            Schema.Literal('LIST_IS_EMPTY'),
                            Schema.Literal('LIST_IS_NOT_EMPTY'),
                          ]),
                        ),
                      }),
                    ]),
                  ),
                ),
              ),
              branchName: Schema.String,
            }),
          }).annotate({ description: 'Add Branch' }),
          Schema.Struct({
            type: Schema.Literal('DUPLICATE_BRANCH'),
            request: Schema.Struct({ branchIndex: Schema.Number, stepName: Schema.String }),
          }).annotate({ description: 'Duplicate Branch' }),
          Schema.Struct({
            type: Schema.Literal('SET_SKIP_ACTION'),
            request: Schema.Struct({ names: Schema.Array(Schema.String), skip: Schema.Boolean }),
          }).annotate({ description: 'Skip Action' }),
          Schema.Struct({
            type: Schema.Literal('UPDATE_METADATA'),
            request: Schema.Struct({
              metadata: Schema.optionalKey(
                Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
              ),
            }),
          }).annotate({ description: 'Update Metadata' }),
          Schema.Struct({
            type: Schema.Literal('MOVE_BRANCH'),
            request: Schema.Struct({
              sourceBranchIndex: Schema.Number,
              targetBranchIndex: Schema.Number,
              stepName: Schema.String,
            }),
          }),
          Schema.Struct({
            type: Schema.Literal('SAVE_SAMPLE_DATA'),
            request: Schema.Struct({
              stepName: Schema.String,
              payload: Schema.Unknown,
              type: Schema.Literals(['INPUT', 'OUTPUT']),
            }),
          }),
          Schema.Struct({
            type: Schema.Literal('UPDATE_MINUTES_SAVED'),
            request: Schema.Struct({
              timeSavedPerRun: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
            }),
          }).annotate({ description: 'Update Minutes Saved' }),
          Schema.Struct({
            type: Schema.Literal('UPDATE_OWNER'),
            request: Schema.Struct({ ownerId: Schema.String }),
          }).annotate({ description: 'Update Owner' }),
          Schema.Struct({
            type: Schema.Literal('UPDATE_NOTE'),
            request: Schema.Struct({
              id: Schema.String,
              content: Schema.String,
              ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              color: Schema.Literals(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
              position: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
              size: Schema.Struct({ width: Schema.Number, height: Schema.Number }),
            }),
          }).annotate({ description: 'Update Note' }),
          Schema.Struct({
            type: Schema.Literal('DELETE_NOTE'),
            request: Schema.Struct({ id: Schema.String }),
          }).annotate({ description: 'Delete Note' }),
          Schema.Struct({
            type: Schema.Literal('ADD_NOTE'),
            request: Schema.Struct({
              id: Schema.String,
              content: Schema.String,
              color: Schema.Literals(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
              position: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
              size: Schema.Struct({ width: Schema.Number, height: Schema.Number }),
            }),
          }).annotate({ description: 'Add Note' }),
          Schema.Struct({
            type: Schema.Literal('UPDATE_SAMPLE_DATA_INFO'),
            request: Schema.Struct({
              stepName: Schema.String,
              sampleDataSettings: Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    sampleDataFileId: Schema.optionalKey(Schema.String),
                    sampleDataInputFileId: Schema.optionalKey(Schema.String),
                  }),
                  Schema.Null,
                ]),
              ),
            }),
          }).annotate({ description: 'Update Sample Data Info' }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/flows/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/:id/template',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sample-data/test-step',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          flowVersionId: Schema.String,
          stepName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sample-data',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flowId: Schema.String,
          flowVersionId: Schema.String,
          stepName: Schema.String,
          projectId: Schema.String,
          type: Schema.Literals(['INPUT', 'OUTPUT']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flow-runs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flowId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/))),
              ),
            ),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
                    'FAILED',
                    'QUOTA_EXCEEDED',
                    'INTERNAL_ERROR',
                    'PAUSED',
                    'QUEUED',
                    'RUNNING',
                    'SUCCEEDED',
                    'MEMORY_LIMIT_EXCEEDED',
                    'TIMEOUT',
                    'CANCELED',
                    'LOG_SIZE_EXCEEDED',
                  ]),
                ),
              ),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          createdAfter: Schema.optionalKey(Schema.String),
          createdBefore: Schema.optionalKey(Schema.String),
          projectId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
          failedStepName: Schema.optionalKey(Schema.String),
          flowRunIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/))),
              ),
            ),
          ),
          includeArchived: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flow-runs/count-by-status',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
          createdAfter: Schema.optionalKey(Schema.String),
          createdBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flow-runs/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flow-runs/cancel',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
          flowRunIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/))),
          ),
          excludeFlowRunIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/))),
          ),
          status: Schema.optionalKey(
            Schema.Array(Schema.Union([Schema.Literal('PAUSED'), Schema.Literal('QUEUED')])),
          ),
          flowId: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/))),
          ),
          createdAfter: Schema.optionalKey(Schema.String),
          createdBefore: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/app-connections',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          scope: Schema.optionalKey(Schema.Literals(['PROJECT', 'PLATFORM'])),
          pieceName: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          displayName: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['ACTIVE', 'MISSING', 'ERROR']))),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/app-connections',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            externalId: Schema.String,
            displayName: Schema.String,
            pieceName: Schema.String,
            projectId: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('SECRET_TEXT'),
            value: Schema.Struct({
              type: Schema.Literal('SECRET_TEXT'),
              secret_text: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          }).annotate({ description: 'Secret Text' }),
          Schema.Struct({
            externalId: Schema.String,
            displayName: Schema.String,
            pieceName: Schema.String,
            projectId: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('OAUTH2'),
            value: Schema.Struct({
              client_id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code_challenge: Schema.optionalKey(Schema.String),
              scope: Schema.String,
              authorization_method: Schema.optionalKey(Schema.Literals(['HEADER', 'BODY'])),
              client_secret: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              grant_type: Schema.optionalKey(
                Schema.Literals(['authorization_code', 'client_credentials']),
              ),
              props: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              redirect_url: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              type: Schema.Literal('OAUTH2'),
            }),
          }).annotate({ description: 'OAuth2' }),
          Schema.Struct({
            externalId: Schema.String,
            displayName: Schema.String,
            pieceName: Schema.String,
            projectId: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('CLOUD_OAUTH2'),
            value: Schema.Struct({
              client_id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code_challenge: Schema.optionalKey(Schema.String),
              scope: Schema.String,
              authorization_method: Schema.optionalKey(Schema.Literals(['HEADER', 'BODY'])),
              props: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              type: Schema.Literal('CLOUD_OAUTH2'),
            }),
          }).annotate({ description: 'Cloud OAuth2' }),
          Schema.Struct({
            externalId: Schema.String,
            displayName: Schema.String,
            pieceName: Schema.String,
            projectId: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('PLATFORM_OAUTH2'),
            value: Schema.Struct({
              client_id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code_challenge: Schema.optionalKey(Schema.String),
              scope: Schema.String,
              authorization_method: Schema.optionalKey(Schema.Literals(['HEADER', 'BODY'])),
              props: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              type: Schema.Literal('PLATFORM_OAUTH2'),
              redirect_url: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          }).annotate({ description: 'Platform OAuth2' }),
          Schema.Struct({
            externalId: Schema.String,
            displayName: Schema.String,
            pieceName: Schema.String,
            projectId: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('BASIC_AUTH'),
            value: Schema.Struct({
              username: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              password: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              type: Schema.Literal('BASIC_AUTH'),
            }),
          }).annotate({ description: 'Basic Auth' }),
          Schema.Struct({
            externalId: Schema.String,
            displayName: Schema.String,
            pieceName: Schema.String,
            projectId: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('CUSTOM_AUTH'),
            value: Schema.Struct({
              type: Schema.Literal('CUSTOM_AUTH'),
              props: Schema.Record(Schema.String, Schema.Unknown),
            }),
          }).annotate({ description: 'Custom Auth' }),
          Schema.Struct({
            externalId: Schema.String,
            displayName: Schema.String,
            pieceName: Schema.String,
            projectId: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('NO_AUTH'),
            value: Schema.Struct({ type: Schema.Literal('NO_AUTH') }),
          }).annotate({ description: 'No Auth' }),
          Schema.Struct({
            externalId: Schema.String,
            displayName: Schema.String,
            pieceName: Schema.String,
            projectId: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('PLACEHOLDER'),
          }).annotate({ description: 'Placeholder' }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/app-connections/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/app-connections/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/app-connections/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/app-connections/owners',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/app-connections/replace',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceAppConnectionId: Schema.String,
          targetAppConnectionId: Schema.String,
          projectId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/app-connections/oauth2/authorization-url',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pieceName: Schema.String,
          pieceVersion: Schema.optionalKey(Schema.String),
          projectId: Schema.optionalKey(Schema.String),
          clientId: Schema.String,
          redirectUrl: Schema.String,
          props: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/variables',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/variables',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          name: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          value: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/variables/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/variables/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/platforms/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:projectId/mcp-server',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/mcp-server',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ disabledTools: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/mcp-server/rotate',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/mcp-server', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/mcp-server',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ disabledTools: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/mcp-server/rotate', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/mcp-oauth/approve',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authRequestId: Schema.String,
          projectId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/agent-tools/mcp/validate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literal('MCP'),
          toolName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          serverUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          protocol: Schema.Literals(['sse', 'streamable-http', 'http']),
          auth: Schema.Union([
            Schema.Struct({ type: Schema.Literal('none') }),
            Schema.Struct({ type: Schema.Literal('access_token'), accessToken: Schema.String }),
            Schema.Struct({
              type: Schema.Literal('api_key'),
              apiKey: Schema.String,
              apiKeyHeader: Schema.String,
            }),
            Schema.Struct({
              type: Schema.Literal('headers'),
              headers: Schema.Record(Schema.String, Schema.String),
            }),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          externalId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.Literals(['ACTIVE', 'INACTIVE'])),
          platformRole: Schema.optionalKey(Schema.Literals(['ADMIN', 'MEMBER', 'OPERATOR'])),
          externalId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user-invitations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          type: Schema.Literals(['PLATFORM', 'PROJECT']),
          projectId: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          status: Schema.optionalKey(Schema.Literals(['PENDING', 'ACCEPTED'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/user-invitations',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            type: Schema.Literal('PROJECT'),
            email: Schema.String,
            projectId: Schema.String,
            projectRole: Schema.String,
          }),
          Schema.Struct({
            type: Schema.Literal('PLATFORM'),
            email: Schema.String,
            platformRole: Schema.Literals(['ADMIN', 'MEMBER', 'OPERATOR']),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/user-invitations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/worker-machines/queue-metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/tables/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tables/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          trigger: Schema.optionalKey(Schema.Literals(['ON_NEW_RECORD', 'ON_UPDATE_RECORD'])),
          status: Schema.optionalKey(Schema.Literals(['ENABLED', 'DISABLED'])),
          folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tables/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tables',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          externalIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          folderId: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tables/:id/template',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tables/count',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, folderId: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tables/:id/export',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tables/:id/webhooks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          events: Schema.Array(
            Schema.Literals(['RECORD_CREATED', 'RECORD_UPDATED', 'RECORD_DELETED']),
          ),
          webhookUrl: Schema.String,
          flowId: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tables/:id/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, webhookId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tables/:id/clear',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/records/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cells: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                fieldId: Schema.String,
                value: Schema.Union([Schema.String, Schema.Null]),
              }),
            ),
          ),
          tableId: Schema.String,
          agentUpdate: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/records',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableId: Schema.String,
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.Struct({
                      fieldId: Schema.String,
                      operator: Schema.Literal('eq'),
                      value: Schema.String,
                    }),
                    Schema.Struct({
                      fieldId: Schema.String,
                      operator: Schema.Literal('neq'),
                      value: Schema.String,
                    }),
                    Schema.Struct({
                      fieldId: Schema.String,
                      operator: Schema.Literal('gt'),
                      value: Schema.String,
                    }),
                    Schema.Struct({
                      fieldId: Schema.String,
                      operator: Schema.Literal('gte'),
                      value: Schema.String,
                    }),
                    Schema.Struct({
                      fieldId: Schema.String,
                      operator: Schema.Literal('lt'),
                      value: Schema.String,
                    }),
                    Schema.Struct({
                      fieldId: Schema.String,
                      operator: Schema.Literal('lte'),
                      value: Schema.String,
                    }),
                    Schema.Struct({
                      fieldId: Schema.String,
                      operator: Schema.Literal('co'),
                      value: Schema.String,
                    }),
                    Schema.Struct({ fieldId: Schema.String, operator: Schema.Literal('exists') }),
                    Schema.Struct({
                      fieldId: Schema.String,
                      operator: Schema.Literal('not_exists'),
                    }),
                  ]),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/records',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ tableId: Schema.String, ids: Schema.Array(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/knowledge-base/files',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ fileId: Schema.String, displayName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/upload',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.Struct({
            filename: Schema.String,
            data: Schema.Unknown,
            type: Schema.Literal('file'),
            mimetype: Schema.optionalKey(Schema.String),
          }),
          displayName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/knowledge-base/files/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/knowledge-base/files/:id/chunks/count',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/:id/extract-chunks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/:id/store-chunks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chunks: Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String),
              content: Schema.optionalKey(Schema.String),
              embedding: Schema.optionalKey(
                Schema.Array(Schema.Number).check(Schema.isBetweenLength(768, 768)),
              ),
              chunkIndex: Schema.optionalKey(Schema.Number),
              metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/knowledge-base/files/:id/chunks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ embedded: Schema.optionalKey(Schema.Literals(['true', 'false'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/search',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          knowledgeBaseFileIds: Schema.Array(Schema.String),
          queryEmbedding: Schema.Array(Schema.Number).check(Schema.isBetweenLength(768, 768)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(5))),
          similarityThreshold: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/templates/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/templates/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          summary: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                title: Schema.String,
                color: Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/)),
                icon: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          blogUrl: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(
            Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
          ),
          status: Schema.optionalKey(Schema.Literals(['PUBLISHED', 'ARCHIVED'])),
          categories: Schema.optionalKey(Schema.Array(Schema.String)),
          flows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                displayName: Schema.String,
                trigger: Schema.Union([
                  Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    nextAction: Schema.optionalKey(Schema.Unknown),
                    lastUpdatedDate: Schema.String,
                    type: Schema.Literal('PIECE_TRIGGER'),
                    settings: Schema.Struct({
                      sampleData: Schema.optionalKey(
                        Schema.Struct({
                          sampleDataFileId: Schema.optionalKey(Schema.String),
                          sampleDataInputFileId: Schema.optionalKey(Schema.String),
                          lastTestDate: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      propertySettings: Schema.Record(
                        Schema.String,
                        Schema.Struct({
                          type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                          schema: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                      customLogoUrl: Schema.optionalKey(Schema.String),
                      pieceName: Schema.String,
                      pieceVersion: Schema.String.check(
                        Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                      ),
                      triggerName: Schema.optionalKey(Schema.String),
                      input: Schema.Record(Schema.String, Schema.Unknown),
                    }),
                  }),
                  Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    nextAction: Schema.optionalKey(Schema.Unknown),
                    lastUpdatedDate: Schema.String,
                    type: Schema.Literal('EMPTY'),
                    settings: Schema.Unknown,
                  }),
                ]),
                valid: Schema.Boolean,
                schemaVersion: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                description: Schema.optionalKey(Schema.String),
                notes: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.String,
                      content: Schema.String,
                      ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      color: Schema.Literals([
                        'orange',
                        'red',
                        'green',
                        'blue',
                        'purple',
                        'yellow',
                      ]),
                      position: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                      size: Schema.Struct({ width: Schema.Number, height: Schema.Number }),
                      createdAt: Schema.String,
                      updatedAt: Schema.String,
                    }),
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/templates/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/templates/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/templates',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals(['OFFICIAL', 'SHARED', 'CUSTOM'])),
          pieces: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
          category: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/templates',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          summary: Schema.String,
          description: Schema.String,
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                title: Schema.String,
                color: Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/)),
                icon: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          blogUrl: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(
            Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
          ),
          author: Schema.String,
          categories: Schema.Array(Schema.String),
          type: Schema.Literals(['OFFICIAL', 'SHARED', 'CUSTOM']),
          flows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                displayName: Schema.String,
                trigger: Schema.Union([
                  Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    nextAction: Schema.optionalKey(Schema.Unknown),
                    lastUpdatedDate: Schema.String,
                    type: Schema.Literal('PIECE_TRIGGER'),
                    settings: Schema.Struct({
                      sampleData: Schema.optionalKey(
                        Schema.Struct({
                          sampleDataFileId: Schema.optionalKey(Schema.String),
                          sampleDataInputFileId: Schema.optionalKey(Schema.String),
                          lastTestDate: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      propertySettings: Schema.Record(
                        Schema.String,
                        Schema.Struct({
                          type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                          schema: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                      customLogoUrl: Schema.optionalKey(Schema.String),
                      pieceName: Schema.String,
                      pieceVersion: Schema.String.check(
                        Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                      ),
                      triggerName: Schema.optionalKey(Schema.String),
                      input: Schema.Record(Schema.String, Schema.Unknown),
                    }),
                  }),
                  Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    nextAction: Schema.optionalKey(Schema.Unknown),
                    lastUpdatedDate: Schema.String,
                    type: Schema.Literal('EMPTY'),
                    settings: Schema.Unknown,
                  }),
                ]),
                valid: Schema.Boolean,
                schemaVersion: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                description: Schema.optionalKey(Schema.String),
                notes: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.String,
                      content: Schema.String,
                      ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      color: Schema.Literals([
                        'orange',
                        'red',
                        'green',
                        'blue',
                        'purple',
                        'yellow',
                      ]),
                      position: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                      size: Schema.Struct({ width: Schema.Number, height: Schema.Number }),
                      createdAt: Schema.String,
                      updatedAt: Schema.String,
                    }),
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalId: Schema.optionalKey(Schema.String),
          externalUserId: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          displayName: Schema.optionalKey(Schema.String),
          types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['TEAM', 'PERSONAL']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayName: Schema.String.check(Schema.isPattern(/^[^.\/]+$/)),
          externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          metadata: Schema.optionalKey(
            Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
          ),
          maxConcurrentJobs: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          globalConnectionExternalIds: Schema.optionalKey(Schema.Array(Schema.String)),
          alertReceiverEmail: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                Schema.isPattern(
                  /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
                ),
              ),
              Schema.Null,
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          releasesEnabled: Schema.optionalKey(Schema.Boolean),
          displayName: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^.\/]+$/))),
          externalId: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          icon: Schema.optionalKey(
            Schema.Struct({
              color: Schema.Literals([
                'RED',
                'BLUE',
                'YELLOW',
                'PURPLE',
                'GREEN',
                'PINK',
                'VIOLET',
                'ORANGE',
                'DARK_GREEN',
                'CYAN',
                'LAVENDER',
                'DEEP_ORANGE',
              ]),
            }),
          ),
          plan: Schema.optionalKey(
            Schema.Struct({
              pieces: Schema.optionalKey(Schema.Array(Schema.String)),
              piecesFilterType: Schema.optionalKey(Schema.Literals(['NONE', 'ALLOWED'])),
            }),
          ),
          globalConnectionExternalIds: Schema.optionalKey(Schema.Array(Schema.String)),
          maxConcurrentJobs: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThan(0),
                Schema.isLessThanOrEqualTo(9007199254740991),
              ),
              Schema.Null,
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/projects/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/project-members',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          projectRoleId: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/project-members/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/pieces',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            packageType: Schema.Literal('ARCHIVE'),
            scope: Schema.Literal('PLATFORM'),
            pieceName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            pieceVersion: Schema.String.check(Schema.isPattern(/^[0-9]+\.[0-9]+\.[0-9]+$/)),
            pieceArchive: Schema.Struct({
              filename: Schema.String,
              data: Schema.Unknown,
              type: Schema.Literal('file'),
              mimetype: Schema.optionalKey(Schema.String),
            }),
          }).annotate({ description: 'Private Piece' }),
          Schema.Struct({
            packageType: Schema.Literal('REGISTRY'),
            scope: Schema.Literal('PLATFORM'),
            pieceName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            pieceVersion: Schema.String.check(Schema.isPattern(/^[0-9]+\.[0-9]+\.[0-9]+$/)),
          }).annotate({ description: 'NPM Piece' }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/git-repos',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          remoteUrl: Schema.String.check(
            Schema.isPattern(/^git@[A-Za-z0-9.-]+:[A-Za-z0-9._\/-]+(\.git)?$/),
          ),
          branch: Schema.String.check(Schema.isPattern(/^(?!-)[A-Za-z0-9._\/-]{1,255}$/)),
          branchType: Schema.Literals(['PRODUCTION', 'DEVELOPMENT']),
          sshPrivateKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          slug: Schema.String.check(Schema.isPattern(/^(?!\.{1,2}$)[A-Za-z0-9._-]{1,128}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/event-destinations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/project-roles/:id/project-members',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/project-releases',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            type: Schema.Literal('ROLLBACK'),
            name: Schema.String,
            description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            selectedFlowsIds: Schema.optionalKey(
              Schema.Union([Schema.Array(Schema.String), Schema.Null]),
            ),
            projectId: Schema.String,
            projectReleaseId: Schema.String,
          }),
          Schema.Struct({
            type: Schema.Literal('PROJECT'),
            name: Schema.String,
            description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            selectedFlowsIds: Schema.optionalKey(
              Schema.Union([Schema.Array(Schema.String), Schema.Null]),
            ),
            projectId: Schema.String,
            targetProjectId: Schema.String,
          }),
          Schema.Struct({
            type: Schema.Literal('GIT'),
            name: Schema.String,
            description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            selectedFlowsIds: Schema.optionalKey(
              Schema.Union([Schema.Array(Schema.String), Schema.Null]),
            ),
            projectId: Schema.String,
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/global-connections',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.Literals(['PROJECT', 'PLATFORM'])),
          pieceName: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          displayName: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['ACTIVE', 'MISSING', 'ERROR']))),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/global-connections',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            displayName: Schema.String,
            pieceName: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('SECRET_TEXT'),
            value: Schema.Struct({
              type: Schema.Literal('SECRET_TEXT'),
              secret_text: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
            scope: Schema.Literal('PLATFORM'),
            projectIds: Schema.Array(Schema.String),
            externalId: Schema.optionalKey(Schema.String),
            preSelectForNewProjects: Schema.optionalKey(Schema.Boolean),
          }),
          Schema.Struct({
            displayName: Schema.String,
            pieceName: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('OAUTH2'),
            value: Schema.Struct({
              client_id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code_challenge: Schema.optionalKey(Schema.String),
              scope: Schema.String,
              authorization_method: Schema.optionalKey(Schema.Literals(['HEADER', 'BODY'])),
              client_secret: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              grant_type: Schema.optionalKey(
                Schema.Literals(['authorization_code', 'client_credentials']),
              ),
              props: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              redirect_url: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              type: Schema.Literal('OAUTH2'),
            }),
            scope: Schema.Literal('PLATFORM'),
            projectIds: Schema.Array(Schema.String),
            externalId: Schema.optionalKey(Schema.String),
            preSelectForNewProjects: Schema.optionalKey(Schema.Boolean),
          }),
          Schema.Struct({
            displayName: Schema.String,
            pieceName: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('CLOUD_OAUTH2'),
            value: Schema.Struct({
              client_id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code_challenge: Schema.optionalKey(Schema.String),
              scope: Schema.String,
              authorization_method: Schema.optionalKey(Schema.Literals(['HEADER', 'BODY'])),
              props: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              type: Schema.Literal('CLOUD_OAUTH2'),
            }),
            scope: Schema.Literal('PLATFORM'),
            projectIds: Schema.Array(Schema.String),
            externalId: Schema.optionalKey(Schema.String),
            preSelectForNewProjects: Schema.optionalKey(Schema.Boolean),
          }),
          Schema.Struct({
            displayName: Schema.String,
            pieceName: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('PLATFORM_OAUTH2'),
            value: Schema.Struct({
              client_id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code_challenge: Schema.optionalKey(Schema.String),
              scope: Schema.String,
              authorization_method: Schema.optionalKey(Schema.Literals(['HEADER', 'BODY'])),
              props: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              type: Schema.Literal('PLATFORM_OAUTH2'),
              redirect_url: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
            scope: Schema.Literal('PLATFORM'),
            projectIds: Schema.Array(Schema.String),
            externalId: Schema.optionalKey(Schema.String),
            preSelectForNewProjects: Schema.optionalKey(Schema.Boolean),
          }),
          Schema.Struct({
            displayName: Schema.String,
            pieceName: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('BASIC_AUTH'),
            value: Schema.Struct({
              username: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              password: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              type: Schema.Literal('BASIC_AUTH'),
            }),
            scope: Schema.Literal('PLATFORM'),
            projectIds: Schema.Array(Schema.String),
            externalId: Schema.optionalKey(Schema.String),
            preSelectForNewProjects: Schema.optionalKey(Schema.Boolean),
          }),
          Schema.Struct({
            displayName: Schema.String,
            pieceName: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('CUSTOM_AUTH'),
            value: Schema.Struct({
              type: Schema.Literal('CUSTOM_AUTH'),
              props: Schema.Record(Schema.String, Schema.Unknown),
            }),
            scope: Schema.Literal('PLATFORM'),
            projectIds: Schema.Array(Schema.String),
            externalId: Schema.optionalKey(Schema.String),
            preSelectForNewProjects: Schema.optionalKey(Schema.Boolean),
          }),
          Schema.Struct({
            displayName: Schema.String,
            pieceName: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('NO_AUTH'),
            value: Schema.Struct({ type: Schema.Literal('NO_AUTH') }),
            scope: Schema.Literal('PLATFORM'),
            projectIds: Schema.Array(Schema.String),
            externalId: Schema.optionalKey(Schema.String),
            preSelectForNewProjects: Schema.optionalKey(Schema.Boolean),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/global-connections/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          projectIds: Schema.optionalKey(Schema.Array(Schema.String)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          preSelectForNewProjects: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/global-connections/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/embed-subdomain/allowed-embed-origins',
    sValidator('json', Schema.toStandardSchemaV1(EmbeddingInputSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/conversations',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          modelName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/conversations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          modelName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/agents/conversations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/conversations/:id/messages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations/:id/messages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 51200, {
              expected: 'a string of at most 51200 characters',
            }),
          ),
          files: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
                mimeType: Schema.Literals([
                  'image/png',
                  'image/jpeg',
                  'image/gif',
                  'image/webp',
                  'text/plain',
                  'text/csv',
                  'text/markdown',
                  'application/json',
                  'application/pdf',
                ]),
                data: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 13981014, {
                    expected: 'a string of at most 13981014 characters',
                  }),
                ),
              }),
            ).check(Schema.isMaxLength(10)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/tool-approvals/:gateId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ gateId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ approved: Schema.Boolean }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/platform-configurations',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isProductTelemetryEnabled: Schema.optionalKey(Schema.Boolean),
          isInfraSetupTelemetryEnabled: Schema.optionalKey(Schema.Boolean),
          maxBarrierSignals: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10000),
            ),
          ),
          aiSpecificModelsVisible: Schema.optionalKey(Schema.Boolean),
          defaultChatModel: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Struct({ type: Schema.Literal('tier'), tierId: Schema.String }),
                Schema.Struct({
                  type: Schema.Literal('model'),
                  provider: Schema.Literals([
                    'openai',
                    'openrouter',
                    'anthropic',
                    'azure',
                    'google',
                    'activepieces',
                    'cloudflare-gateway',
                    'custom',
                    'bedrock',
                    'vertex',
                    'mistral',
                    'xai',
                    'deepseek',
                    'zai',
                    'qwen',
                    'minimax',
                    'moonshot',
                    'meta',
                    'nvidia',
                  ]),
                  providerConfigId: Schema.String,
                  modelId: Schema.String,
                }),
              ]),
              Schema.Null,
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/ai-providers/configs', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/ai-providers/configs/:id/models',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-providers/configs/:id/suggested-models',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-providers/model-options/platform',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ surface: Schema.Literals(['flow', 'agent', 'chat']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ai-providers',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('openai'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('openrouter'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('anthropic'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('azure'),
            config: Schema.Struct({
              resourceName: Schema.String,
              apiVersion: Schema.optionalKey(Schema.String),
            }),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('google'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('cloudflare-gateway'),
            config: Schema.Struct({
              accountId: Schema.String,
              gatewayId: Schema.String,
              models: Schema.Array(
                Schema.Struct({
                  modelId: Schema.String,
                  modelName: Schema.String,
                  modelType: Schema.Literals(['image', 'text']),
                }),
              ),
              vertexProject: Schema.optionalKey(Schema.String),
              vertexRegion: Schema.optionalKey(Schema.String),
            }),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('custom'),
            config: Schema.Struct({
              apiKeyHeader: Schema.String,
              baseUrl: Schema.String,
              models: Schema.Array(
                Schema.Struct({
                  modelId: Schema.String,
                  modelName: Schema.String,
                  modelType: Schema.Literals(['image', 'text']),
                }),
              ),
              defaultHeaders: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
              apiStyle: Schema.optionalKey(Schema.Literals(['chat', 'responses'])),
            }),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('activepieces'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(
              Schema.Struct({ apiKey: Schema.String, apiKeyHash: Schema.String }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey', 'apiKeyHash'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('bedrock'),
            config: Schema.Struct({
              region: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
            auth: Schema.StructWithRest(
              Schema.Struct({
                accessKeyId: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
                secretAccessKey: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
                sessionToken: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['accessKeyId', 'secretAccessKey', 'sessionToken'].includes(key),
                ),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('vertex'),
            config: Schema.Struct({
              project: Schema.String.check(Schema.isPattern(/^[a-z0-9][a-z0-9-]{0,62}$/)),
              region: Schema.String.check(Schema.isPattern(/^[a-z0-9][a-z0-9-]{0,62}$/)),
              models: Schema.Array(
                Schema.Struct({
                  modelId: Schema.String,
                  modelName: Schema.String,
                  modelType: Schema.Literals(['image', 'text']),
                }),
              ),
            }),
            auth: Schema.StructWithRest(
              Schema.Struct({
                serviceAccountJson: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['serviceAccountJson'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('mistral'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('xai'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('deepseek'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('zai'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('qwen'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('minimax'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('moonshot'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('meta'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('nvidia'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
        ]),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ai-providers/:id/recheck',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ai-providers/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          config: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                apiKeyHeader: Schema.String,
                baseUrl: Schema.String,
                models: Schema.Array(
                  Schema.Struct({
                    modelId: Schema.String,
                    modelName: Schema.String,
                    modelType: Schema.Literals(['image', 'text']),
                  }),
                ),
                defaultHeaders: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                apiStyle: Schema.optionalKey(Schema.Literals(['chat', 'responses'])),
              }),
              Schema.Struct({
                accountId: Schema.String,
                gatewayId: Schema.String,
                models: Schema.Array(
                  Schema.Struct({
                    modelId: Schema.String,
                    modelName: Schema.String,
                    modelType: Schema.Literals(['image', 'text']),
                  }),
                ),
                vertexProject: Schema.optionalKey(Schema.String),
                vertexRegion: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                resourceName: Schema.String,
                apiVersion: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                project: Schema.String.check(Schema.isPattern(/^[a-z0-9][a-z0-9-]{0,62}$/)),
                region: Schema.String.check(Schema.isPattern(/^[a-z0-9][a-z0-9-]{0,62}$/)),
                models: Schema.Array(
                  Schema.Struct({
                    modelId: Schema.String,
                    modelName: Schema.String,
                    modelType: Schema.Literals(['image', 'text']),
                  }),
                ),
              }),
              Schema.Struct({
                region: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              }),
              Schema.Struct({}),
              Schema.Struct({}),
              Schema.Struct({}),
              Schema.Struct({}),
              Schema.Struct({}),
              Schema.Struct({}),
              Schema.Struct({}),
            ]),
          ),
          auth: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['apiKey'].includes(key)),
                ),
              ),
              Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['apiKey'].includes(key)),
                ),
              ),
              Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['apiKey'].includes(key)),
                ),
              ),
              Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['apiKey'].includes(key)),
                ),
              ),
              Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['apiKey'].includes(key)),
                ),
              ),
              Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['apiKey'].includes(key)),
                ),
              ),
              Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['apiKey'].includes(key)),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({ apiKey: Schema.String, apiKeyHash: Schema.String }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['apiKey', 'apiKeyHash'].includes(key)),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  accessKeyId: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ),
                  secretAccessKey: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ),
                  sessionToken: Schema.optionalKey(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['accessKeyId', 'secretAccessKey', 'sessionToken'].includes(key),
                  ),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  serviceAccountJson: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['serviceAccountJson'].includes(key)),
                ),
              ),
              Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['apiKey'].includes(key)),
                ),
              ),
            ]),
          ),
          enabledForChat: Schema.optionalKey(Schema.Boolean),
          modelScope: Schema.optionalKey(Schema.Literals(['all', 'selected'])),
          modelIds: Schema.optionalKey(Schema.Array(Schema.String)),
          projectScope: Schema.optionalKey(Schema.Literals(['all', 'selected', 'except'])),
          projectIds: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/ai-providers/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/platform-model-tiers/admin', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/platform-model-tiers',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ),
          emoji: Schema.String.check(
            Schema.isPattern(/^(\p{Extended_Pictographic}|\p{Regional_Indicator})/u),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 16, {
              expected: 'a string of at most 16 characters',
            }),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 120, {
                  expected: 'a string of at most 120 characters',
                }),
              ),
              Schema.Null,
            ]),
          ),
          entries: Schema.Array(
            Schema.Struct({
              configId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
              modelId: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            }),
          ).check(Schema.isMinLength(1), Schema.isMaxLength(5)),
          thinkingBudget: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-9007199254740991),
                Schema.isLessThanOrEqualTo(64000),
              ),
              Schema.Null,
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/platform-model-tiers/reorder',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tierIds: Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/))).check(
            Schema.isMinLength(1),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/platform-model-tiers/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 40, {
                expected: 'a string of at most 40 characters',
              }),
            ),
          ),
          emoji: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(\p{Extended_Pictographic}|\p{Regional_Indicator})/u),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 16, {
                expected: 'a string of at most 16 characters',
              }),
            ),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 120, {
                  expected: 'a string of at most 120 characters',
                }),
              ),
              Schema.Null,
            ]),
          ),
          entries: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                configId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
                modelId: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ),
              }),
            ).check(Schema.isMinLength(1), Schema.isMaxLength(5)),
          ),
          thinkingBudget: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-9007199254740991),
                Schema.isLessThanOrEqualTo(64000),
              ),
              Schema.Null,
            ]),
          ),
          isDefault: Schema.optionalKey(Schema.Literal(true)),
          isFast: Schema.optionalKey(Schema.Literal(true)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/platform-model-tiers/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          replacedBy: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/ai-tools', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/ai-tools',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capability: Schema.Literals([
            'WEB_SEARCH',
            'WEB_SCRAPING',
            'IMAGE_GENERATION',
            'EMBEDDINGS',
          ]),
          provider: Schema.Literals(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']),
          auth: Schema.optionalKey(
            Schema.Struct({
              apiKey: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ),
          config: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          enabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ai-tools/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.optionalKey(
            Schema.Literals(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']),
          ),
          auth: Schema.optionalKey(
            Schema.Struct({
              apiKey: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ),
          config: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          enabled: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/ai-tools/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-usage/overview',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          period: Schema.Literals([
            '1h',
            '6h',
            '12h',
            '24h',
            '7d',
            '30d',
            '90d',
            'this-month',
            'last-month',
          ]),
          scope: Schema.Literals(['all', 'production', 'testing']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-usage/items',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          period: Schema.Literals([
            '1h',
            '6h',
            '12h',
            '24h',
            '7d',
            '30d',
            '90d',
            'this-month',
            'last-month',
          ]),
          scope: Schema.Literals(['all', 'production', 'testing']),
          dimension: Schema.Literals(['project', 'flow', 'agent', 'user', 'key', 'model']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-usage/items/:dimension/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dimension: Schema.Literals(['project', 'flow', 'agent', 'user', 'key', 'model']),
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 512, {
              expected: 'a string of at most 512 characters',
            }),
          ),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          period: Schema.Literals([
            '1h',
            '6h',
            '12h',
            '24h',
            '7d',
            '30d',
            '90d',
            'this-month',
            'last-month',
          ]),
          scope: Schema.Literals(['all', 'production', 'testing']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
