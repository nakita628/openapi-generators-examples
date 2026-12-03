import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const UserSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    email: Schema.String,
    firstName: Schema.String,
    status: Schema.Literals(['ACTIVE', 'INACTIVE']),
    externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    platformId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    platformRole: Schema.Literals(['ADMIN', 'MEMBER', 'OPERATOR']),
    lastName: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    lastActiveDate: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    imageUrl: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'email',
        'firstName',
        'status',
        'externalId',
        'platformId',
        'platformRole',
        'lastName',
        'created',
        'updated',
        'lastActiveDate',
        'imageUrl',
      ].includes(key),
    ),
  ),
)

export type User = Schema.Schema.Type<typeof UserSchema>

export const AppConnectionSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    externalId: Schema.String,
    displayName: Schema.String,
    type: Schema.Literals([
      'OAUTH2',
      'PLATFORM_OAUTH2',
      'CLOUD_OAUTH2',
      'SECRET_TEXT',
      'BASIC_AUTH',
      'CUSTOM_AUTH',
      'NO_AUTH',
    ]),
    pieceName: Schema.String,
    projectIds: Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/))),
    platformId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    scope: Schema.Literals(['PROJECT', 'PLATFORM']),
    status: Schema.Literals(['ACTIVE', 'MISSING', 'ERROR']),
    ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    owner: Schema.optionalKey(Schema.Union([UserSchema, Schema.Null])),
    metadata: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
    flowIds: Schema.optionalKey(
      Schema.Union([
        Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/))),
        Schema.Null,
      ]),
    ),
    pieceVersion: Schema.String,
    preSelectForNewProjects: Schema.Boolean,
    usingSecretManager: Schema.Boolean,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'externalId',
        'displayName',
        'type',
        'pieceName',
        'projectIds',
        'platformId',
        'scope',
        'status',
        'ownerId',
        'owner',
        'metadata',
        'flowIds',
        'pieceVersion',
        'preSelectForNewProjects',
        'usingSecretManager',
      ].includes(key),
    ),
  ),
)

export type AppConnection = Schema.Schema.Type<typeof AppConnectionSchema>

export const GlobalConnectionSchema = AppConnectionSchema

export type GlobalConnection = Schema.Schema.Type<typeof GlobalConnectionSchema>

export const FlowCreatedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('flow.created'),
  data: Schema.Struct({
    flow: Schema.Struct({
      id: Schema.String,
      externalId: Schema.String,
      created: Schema.String,
      updated: Schema.String,
    }),
    project: Schema.optionalKey(
      Schema.Struct({
        displayName: Schema.String,
        externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
    ),
  }),
})

export type FlowCreatedInput = Schema.Schema.Type<typeof FlowCreatedInputSchema>

export const FlowUpdatedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('flow.updated'),
  data: Schema.Struct({
    flow: Schema.Struct({
      id: Schema.String,
      externalId: Schema.String,
      created: Schema.String,
      updated: Schema.String,
    }),
    flowVersion: Schema.Struct({
      id: Schema.String,
      displayName: Schema.String,
      flowId: Schema.String,
      created: Schema.String,
      updated: Schema.String,
    }),
    request: Schema.Union([
      Schema.Struct({
        type: Schema.Literal('MOVE_ACTION'),
        request: Schema.Struct({
          name: Schema.String,
          newParentStep: Schema.String,
          stepLocationRelativeToNewParent: Schema.optionalKey(
            Schema.Literals([
              'AFTER',
              'INSIDE_LOOP',
              'INSIDE_BATCH',
              'INSIDE_BRANCH',
              'INSIDE_ON_SUCCESS_BRANCH',
              'INSIDE_ON_FAILURE_BRANCH',
            ]),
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
      Schema.Struct({ type: Schema.Literal('LOCK_FLOW'), request: Schema.Struct({}) }).annotate({
        description: 'Lock Flow',
      }),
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
                  color: Schema.Literals(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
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
                useDeno: Schema.optionalKey(Schema.Boolean),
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
              type: Schema.Literal('PROCESS_IN_BATCHES'),
            }).fields,
            ...Schema.Struct({
              settings: Schema.Struct({
                customLogoUrl: Schema.optionalKey(Schema.String),
                items: Schema.String,
                batchSize: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))),
                timeoutSeconds: Schema.optionalKey(Schema.Number),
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
          Schema.Struct({
            ...Schema.Struct({
              name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
              valid: Schema.Boolean,
              displayName: Schema.String,
              skip: Schema.optionalKey(Schema.Boolean),
              type: Schema.Literal('AI_ROUTER'),
            }).fields,
            ...Schema.Struct({
              settings: Schema.Struct({
                customLogoUrl: Schema.optionalKey(Schema.String),
                text: Schema.String,
                question: Schema.String,
                branches: Schema.Array(
                  Schema.Union([
                    Schema.Struct({
                      branchType: Schema.Literal('CONDITION'),
                      branchName: Schema.String,
                      description: Schema.optionalKey(Schema.String),
                    }),
                    Schema.Struct({
                      branchType: Schema.Literal('FALLBACK'),
                      branchName: Schema.String,
                      description: Schema.optionalKey(Schema.String),
                    }),
                  ]),
                ),
                matchMode: Schema.optionalKey(Schema.Literals(['BEST_MATCH', 'ALL_MATCHES'])),
                minConfidence: Schema.optionalKey(
                  Schema.Number.check(
                    Schema.isGreaterThanOrEqualTo(0),
                    Schema.isLessThanOrEqualTo(1),
                  ),
                ),
                model: Schema.optionalKey(Schema.String),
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
            Schema.Literals([
              'AFTER',
              'INSIDE_LOOP',
              'INSIDE_BATCH',
              'INSIDE_BRANCH',
              'INSIDE_ON_SUCCESS_BRANCH',
              'INSIDE_ON_FAILURE_BRANCH',
            ]),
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
                  useDeno: Schema.optionalKey(Schema.Boolean),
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
                type: Schema.Literal('PROCESS_IN_BATCHES'),
              }).fields,
              ...Schema.Struct({
                settings: Schema.Struct({
                  customLogoUrl: Schema.optionalKey(Schema.String),
                  items: Schema.String,
                  batchSize: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(10))),
                  timeoutSeconds: Schema.optionalKey(Schema.Number),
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
            Schema.Struct({
              ...Schema.Struct({
                name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: Schema.Boolean,
                displayName: Schema.String,
                skip: Schema.optionalKey(Schema.Boolean),
                type: Schema.Literal('AI_ROUTER'),
              }).fields,
              ...Schema.Struct({
                settings: Schema.Struct({
                  customLogoUrl: Schema.optionalKey(Schema.String),
                  text: Schema.String,
                  question: Schema.String,
                  branches: Schema.Array(
                    Schema.Union([
                      Schema.Struct({
                        branchType: Schema.Literal('CONDITION'),
                        branchName: Schema.String,
                        description: Schema.optionalKey(Schema.String),
                      }),
                      Schema.Struct({
                        branchType: Schema.Literal('FALLBACK'),
                        branchName: Schema.String,
                        description: Schema.optionalKey(Schema.String),
                      }),
                    ]),
                  ),
                  matchMode: Schema.optionalKey(Schema.Literals(['BEST_MATCH', 'ALL_MATCHES'])),
                  minConfidence: Schema.optionalKey(
                    Schema.Number.check(
                      Schema.isGreaterThanOrEqualTo(0),
                      Schema.isLessThanOrEqualTo(1),
                    ),
                  ),
                  model: Schema.optionalKey(Schema.String),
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
          description: Schema.optionalKey(Schema.String),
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
    reason: Schema.optionalKey(Schema.String),
    project: Schema.optionalKey(
      Schema.Struct({
        displayName: Schema.String,
        externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
    ),
  }),
})

export type FlowUpdatedInput = Schema.Schema.Type<typeof FlowUpdatedInputSchema>

export const FlowDeletedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('flow.deleted'),
  data: Schema.Struct({
    flow: Schema.Struct({
      id: Schema.String,
      externalId: Schema.String,
      created: Schema.String,
      updated: Schema.String,
    }),
    flowVersion: Schema.Struct({
      id: Schema.String,
      displayName: Schema.String,
      flowId: Schema.String,
      created: Schema.String,
      updated: Schema.String,
    }),
    project: Schema.optionalKey(
      Schema.Struct({
        displayName: Schema.String,
        externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
    ),
  }),
})

export type FlowDeletedInput = Schema.Schema.Type<typeof FlowDeletedInputSchema>

export const FlowPublishedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('flow.published'),
  data: Schema.Struct({
    flow: Schema.Struct({
      id: Schema.String,
      externalId: Schema.String,
      created: Schema.String,
      updated: Schema.String,
    }),
    flowVersion: Schema.Struct({
      id: Schema.String,
      displayName: Schema.String,
      flowId: Schema.String,
      created: Schema.String,
      updated: Schema.String,
    }),
    project: Schema.optionalKey(
      Schema.Struct({
        displayName: Schema.String,
        externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
    ),
  }),
})

export type FlowPublishedInput = Schema.Schema.Type<typeof FlowPublishedInputSchema>

export const FlowActivatedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('flow.activated'),
  data: Schema.Struct({
    flow: Schema.Struct({
      id: Schema.String,
      externalId: Schema.String,
      created: Schema.String,
      updated: Schema.String,
    }),
    flowVersion: Schema.Struct({
      id: Schema.String,
      displayName: Schema.String,
      flowId: Schema.String,
      created: Schema.String,
      updated: Schema.String,
    }),
    project: Schema.optionalKey(
      Schema.Struct({
        displayName: Schema.String,
        externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
    ),
  }),
})

export type FlowActivatedInput = Schema.Schema.Type<typeof FlowActivatedInputSchema>

export const FlowDeactivatedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('flow.deactivated'),
  data: Schema.Struct({
    flow: Schema.Struct({
      id: Schema.String,
      externalId: Schema.String,
      created: Schema.String,
      updated: Schema.String,
    }),
    flowVersion: Schema.Struct({
      id: Schema.String,
      displayName: Schema.String,
      flowId: Schema.String,
      created: Schema.String,
      updated: Schema.String,
    }),
    project: Schema.optionalKey(
      Schema.Struct({
        displayName: Schema.String,
        externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
    ),
  }),
})

export type FlowDeactivatedInput = Schema.Schema.Type<typeof FlowDeactivatedInputSchema>

export const ConnectionUpsertedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('connection.upserted'),
  data: Schema.Struct({
    connection: Schema.Struct({
      displayName: Schema.String,
      externalId: Schema.String,
      pieceName: Schema.String,
      status: Schema.String,
      type: Schema.String,
      id: Schema.String,
      created: Schema.String,
      updated: Schema.String,
    }),
    project: Schema.optionalKey(Schema.Struct({ displayName: Schema.String })),
  }),
})

export type ConnectionUpsertedInput = Schema.Schema.Type<typeof ConnectionUpsertedInputSchema>

export const ConnectionDeletedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('connection.deleted'),
  data: Schema.Struct({
    connection: Schema.Struct({
      displayName: Schema.String,
      externalId: Schema.String,
      pieceName: Schema.String,
      status: Schema.String,
      type: Schema.String,
      id: Schema.String,
      created: Schema.String,
      updated: Schema.String,
    }),
    project: Schema.optionalKey(Schema.Struct({ displayName: Schema.String })),
  }),
})

export type ConnectionDeletedInput = Schema.Schema.Type<typeof ConnectionDeletedInputSchema>

export const FolderCreatedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('folder.created'),
  data: Schema.Struct({
    folder: Schema.Struct({
      id: Schema.String,
      displayName: Schema.String,
      created: Schema.String,
      updated: Schema.String,
    }),
    project: Schema.optionalKey(Schema.Struct({ displayName: Schema.String })),
  }),
})

export type FolderCreatedInput = Schema.Schema.Type<typeof FolderCreatedInputSchema>

export const FolderUpdatedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('folder.updated'),
  data: Schema.Struct({
    folder: Schema.Struct({
      id: Schema.String,
      displayName: Schema.String,
      created: Schema.String,
      updated: Schema.String,
    }),
    project: Schema.optionalKey(Schema.Struct({ displayName: Schema.String })),
  }),
})

export type FolderUpdatedInput = Schema.Schema.Type<typeof FolderUpdatedInputSchema>

export const FolderDeletedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('folder.deleted'),
  data: Schema.Struct({
    folder: Schema.Struct({
      id: Schema.String,
      displayName: Schema.String,
      created: Schema.String,
      updated: Schema.String,
    }),
    project: Schema.optionalKey(Schema.Struct({ displayName: Schema.String })),
  }),
})

export type FolderDeletedInput = Schema.Schema.Type<typeof FolderDeletedInputSchema>

export const FlowRunStartedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('flow.run.started'),
  data: Schema.Struct({
    flowRun: Schema.Struct({
      id: Schema.String,
      startTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      finishTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      duration: Schema.optionalKey(Schema.Number),
      triggeredBy: Schema.optionalKey(Schema.String),
      environment: Schema.String,
      flowId: Schema.String,
      flowVersionId: Schema.String,
      stepNameToTest: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      flowDisplayName: Schema.optionalKey(Schema.String),
      status: Schema.String,
    }),
    project: Schema.optionalKey(Schema.Struct({ displayName: Schema.String })),
  }),
})

export type FlowRunStartedInput = Schema.Schema.Type<typeof FlowRunStartedInputSchema>

export const FlowRunFinishedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('flow.run.finished'),
  data: Schema.Struct({
    flowRun: Schema.Struct({
      id: Schema.String,
      startTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      finishTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      duration: Schema.optionalKey(Schema.Number),
      triggeredBy: Schema.optionalKey(Schema.String),
      environment: Schema.String,
      flowId: Schema.String,
      flowVersionId: Schema.String,
      stepNameToTest: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      flowDisplayName: Schema.optionalKey(Schema.String),
      status: Schema.String,
    }),
    project: Schema.optionalKey(Schema.Struct({ displayName: Schema.String })),
  }),
})

export type FlowRunFinishedInput = Schema.Schema.Type<typeof FlowRunFinishedInputSchema>

export const FlowRunRetriedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('flow.run.retried'),
  data: Schema.Struct({
    flowRun: Schema.Struct({
      id: Schema.String,
      startTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      finishTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      duration: Schema.optionalKey(Schema.Number),
      triggeredBy: Schema.optionalKey(Schema.String),
      environment: Schema.String,
      flowId: Schema.String,
      flowVersionId: Schema.String,
      stepNameToTest: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      flowDisplayName: Schema.optionalKey(Schema.String),
      status: Schema.String,
    }),
    project: Schema.optionalKey(Schema.Struct({ displayName: Schema.String })),
  }),
})

export type FlowRunRetriedInput = Schema.Schema.Type<typeof FlowRunRetriedInputSchema>

export const AgentActionExecutedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('agent.action.executed'),
  data: Schema.Struct({
    source: Schema.Literals(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER']),
    conversation: Schema.optionalKey(
      Schema.Struct({
        id: Schema.String,
        source: Schema.Literals(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER']),
      }),
    ),
    agent: Schema.optionalKey(
      Schema.Struct({ id: Schema.String, displayName: Schema.optionalKey(Schema.String) }),
    ),
    flow: Schema.optionalKey(Schema.Struct({ id: Schema.String, runId: Schema.String })),
    action: Schema.Union([
      Schema.Struct({
        kind: Schema.Literal('PIECE'),
        pieceName: Schema.String,
        pieceDisplayName: Schema.String,
        actionName: Schema.String,
        displayName: Schema.String,
      }),
      Schema.Struct({
        kind: Schema.Literal('FLOW'),
        flowId: Schema.String,
        displayName: Schema.String,
      }),
    ]),
    outcome: Schema.optionalKey(Schema.Literals(['SUCCEEDED', 'FAILED'])),
    connection: Schema.optionalKey(
      Schema.Struct({ externalId: Schema.String, label: Schema.optionalKey(Schema.String) }),
    ),
  }),
})

export type AgentActionExecutedInput = Schema.Schema.Type<typeof AgentActionExecutedInputSchema>

export const UserSignedUpInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('user.signed.up'),
  data: Schema.Struct({
    source: Schema.optionalKey(
      Schema.Union([
        Schema.Literal('credentials'),
        Schema.Literal('sso'),
        Schema.Literal('managed'),
      ]),
    ),
    method: Schema.optionalKey(Schema.Literals(['EMAIL', 'GOOGLE', 'SAML', 'JWT'])),
    user: Schema.optionalKey(
      Schema.Struct({
        email: Schema.String,
        id: Schema.String,
        firstName: Schema.String,
        lastName: Schema.String,
      }),
    ),
  }),
})

export type UserSignedUpInput = Schema.Schema.Type<typeof UserSignedUpInputSchema>

export const UserSignedInInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('user.signed.in'),
  data: Schema.Struct({
    user: Schema.optionalKey(
      Schema.Struct({
        email: Schema.String,
        id: Schema.String,
        firstName: Schema.String,
        lastName: Schema.String,
      }),
    ),
    method: Schema.optionalKey(Schema.Literals(['EMAIL', 'GOOGLE', 'SAML', 'JWT'])),
  }),
})

export type UserSignedInInput = Schema.Schema.Type<typeof UserSignedInInputSchema>

export const UserPasswordResetInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('user.password.reset'),
  data: Schema.Struct({
    user: Schema.optionalKey(
      Schema.Struct({
        email: Schema.String,
        id: Schema.String,
        firstName: Schema.String,
        lastName: Schema.String,
      }),
    ),
  }),
})

export type UserPasswordResetInput = Schema.Schema.Type<typeof UserPasswordResetInputSchema>

export const UserInvitationSentInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('user.invitation.sent'),
  data: Schema.Struct({
    invitation: Schema.Struct({
      id: Schema.String,
      email: Schema.String,
      type: Schema.Literals(['PLATFORM', 'PROJECT']),
      platformRole: Schema.optionalKey(
        Schema.Union([Schema.Literals(['ADMIN', 'MEMBER', 'OPERATOR']), Schema.Null]),
      ),
      projectId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    }),
    projectRole: Schema.optionalKey(
      Schema.Union([Schema.Struct({ id: Schema.String, name: Schema.String }), Schema.Null]),
    ),
  }),
})

export type UserInvitationSentInput = Schema.Schema.Type<typeof UserInvitationSentInputSchema>

export const UserInvitationAcceptedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('user.invitation.accepted'),
  data: Schema.Struct({
    invitation: Schema.Struct({
      id: Schema.String,
      email: Schema.String,
      type: Schema.Literals(['PLATFORM', 'PROJECT']),
      platformRole: Schema.optionalKey(
        Schema.Union([Schema.Literals(['ADMIN', 'MEMBER', 'OPERATOR']), Schema.Null]),
      ),
      projectId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    }),
    projectRole: Schema.optionalKey(
      Schema.Union([Schema.Struct({ id: Schema.String, name: Schema.String }), Schema.Null]),
    ),
  }),
})

export type UserInvitationAcceptedInput = Schema.Schema.Type<
  typeof UserInvitationAcceptedInputSchema
>

export const UserInvitationDeletedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('user.invitation.deleted'),
  data: Schema.Struct({
    invitation: Schema.Struct({
      id: Schema.String,
      email: Schema.String,
      type: Schema.Literals(['PLATFORM', 'PROJECT']),
      platformRole: Schema.optionalKey(
        Schema.Union([Schema.Literals(['ADMIN', 'MEMBER', 'OPERATOR']), Schema.Null]),
      ),
      projectId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    }),
    projectRole: Schema.optionalKey(
      Schema.Union([Schema.Struct({ id: Schema.String, name: Schema.String }), Schema.Null]),
    ),
  }),
})

export type UserInvitationDeletedInput = Schema.Schema.Type<typeof UserInvitationDeletedInputSchema>

export const UserEmailVerifiedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('user.email.verified'),
  data: Schema.Struct({
    user: Schema.optionalKey(
      Schema.Struct({
        email: Schema.String,
        id: Schema.String,
        firstName: Schema.String,
        lastName: Schema.String,
      }),
    ),
  }),
})

export type UserEmailVerifiedInput = Schema.Schema.Type<typeof UserEmailVerifiedInputSchema>

export const SigningKeyCreatedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Union([Schema.Literal('signing.key.created')]),
  data: Schema.Struct({
    signingKey: Schema.Struct({
      id: Schema.String,
      created: Schema.String,
      updated: Schema.String,
      displayName: Schema.String,
    }),
  }),
})

export type SigningKeyCreatedInput = Schema.Schema.Type<typeof SigningKeyCreatedInputSchema>

export const ProjectRoleCreatedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Union([
    Schema.Literal('project.role.created'),
    Schema.Literal('project.role.updated'),
    Schema.Literal('project.role.deleted'),
  ]),
  data: Schema.Struct({
    projectRole: Schema.Struct({
      id: Schema.String,
      created: Schema.String,
      updated: Schema.String,
      name: Schema.String,
      permissions: Schema.Array(Schema.String),
      platformId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    }),
  }),
})

export type ProjectRoleCreatedInput = Schema.Schema.Type<typeof ProjectRoleCreatedInputSchema>

export const ProjectReleaseCreatedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('project.release.created'),
  data: Schema.Struct({
    release: Schema.Struct({
      name: Schema.String,
      description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      type: Schema.String,
      projectId: Schema.String,
      importedByUser: Schema.optionalKey(
        Schema.Struct({
          id: Schema.String,
          email: Schema.String,
          firstName: Schema.String,
          status: Schema.String,
          externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          platformId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          platformRole: Schema.String,
          lastName: Schema.String,
          created: Schema.String,
          updated: Schema.String,
          lastActiveDate: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          imageUrl: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        }),
      ),
    }),
  }),
})

export type ProjectReleaseCreatedInput = Schema.Schema.Type<typeof ProjectReleaseCreatedInputSchema>

export const TemplateInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  name: Schema.String,
  type: Schema.Literals(['OFFICIAL', 'SHARED', 'CUSTOM']),
  summary: Schema.String,
  description: Schema.String,
  tags: Schema.Array(
    Schema.Struct({
      title: Schema.String,
      color: Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/)),
      icon: Schema.optionalKey(Schema.String),
    }),
  ),
  blogUrl: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  metadata: Schema.optionalKey(
    Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
  ),
  author: Schema.String,
  categories: Schema.Array(Schema.String),
  pieces: Schema.Array(Schema.String),
  platformId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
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
              color: Schema.Literals(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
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
  tables: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.String,
        externalId: Schema.String,
        fields: Schema.Array(
          Schema.Struct({
            name: Schema.String,
            type: Schema.String,
            data: Schema.optionalKey(
              Schema.Union([
                Schema.Struct({ options: Schema.Array(Schema.Struct({ value: Schema.String })) }),
                Schema.Null,
              ]),
            ),
            externalId: Schema.String,
          }),
        ),
        status: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        trigger: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        data: Schema.optionalKey(
          Schema.Union([
            Schema.Struct({
              type: Schema.Literal('CSV'),
              rows: Schema.Array(
                Schema.Array(Schema.Struct({ fieldId: Schema.String, value: Schema.String })),
              ),
            }),
            Schema.Null,
          ]),
        ),
      }),
    ),
  ),
  status: Schema.Literals(['PUBLISHED', 'ARCHIVED']),
})

export type TemplateInput = Schema.Schema.Type<typeof TemplateInputSchema>

export const FolderInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  projectId: Schema.String,
  displayName: Schema.String,
  displayOrder: Schema.Number,
})

export type FolderInput = Schema.Schema.Type<typeof FolderInputSchema>

export const UserInputSchema = Schema.Struct({
  id: Schema.String,
  email: Schema.String,
  firstName: Schema.String,
  status: Schema.Literals(['ACTIVE', 'INACTIVE']),
  externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  platformId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  platformRole: Schema.Literals(['ADMIN', 'MEMBER', 'OPERATOR']),
  lastName: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  lastActiveDate: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  imageUrl: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
})

export type UserInput = Schema.Schema.Type<typeof UserInputSchema>

export const UserInvitationInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  email: Schema.String,
  status: Schema.Literals(['PENDING', 'ACCEPTED']),
  type: Schema.Literals(['PLATFORM', 'PROJECT']),
  platformId: Schema.String,
  platformRole: Schema.optionalKey(
    Schema.Union([Schema.Literals(['ADMIN', 'MEMBER', 'OPERATOR']), Schema.Null]),
  ),
  projectId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  projectRoleId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  projectRole: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        id: Schema.String,
        created: Schema.String,
        updated: Schema.String,
        name: Schema.String,
        permissions: Schema.Array(Schema.String),
        platformId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        type: Schema.String,
        userCount: Schema.optionalKey(Schema.Number),
      }),
      Schema.Null,
    ]),
  ),
})

export type UserInvitationInput = Schema.Schema.Type<typeof UserInvitationInputSchema>

export const ProjectMemberInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
  userId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
  projectId: Schema.String,
  projectRoleId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
})

export type ProjectMemberInput = Schema.Schema.Type<typeof ProjectMemberInputSchema>

export const ProjectInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  ownerId: Schema.String,
  displayName: Schema.String,
  platformId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
  maxConcurrentJobs: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
  type: Schema.Literals(['TEAM', 'PERSONAL']),
  icon: Schema.Struct({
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
  externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  releasesEnabled: Schema.Boolean,
  metadata: Schema.optionalKey(
    Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
  ),
  poolId: Schema.optionalKey(
    Schema.Union([Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)), Schema.Null]),
  ),
  plan: Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    projectId: Schema.String,
    locked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    name: Schema.String,
    piecesFilterType: Schema.Literals(['NONE', 'ALLOWED']),
    pieces: Schema.Array(Schema.String),
  }),
  analytics: Schema.Struct({
    totalUsers: Schema.Number,
    activeUsers: Schema.Number,
    totalFlows: Schema.Number,
    activeFlows: Schema.Number,
  }),
})

export type ProjectInput = Schema.Schema.Type<typeof ProjectInputSchema>

export const FlowInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  projectId: Schema.String,
  externalId: Schema.String,
  ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  status: Schema.Literals(['ENABLED', 'DISABLED']),
  publishedVersionId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  metadata: Schema.optionalKey(
    Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
  ),
  operationStatus: Schema.Literals(['NONE', 'DELETING', 'ENABLING', 'DISABLING']),
  timeSavedPerRun: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
  templateId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
})

export type FlowInput = Schema.Schema.Type<typeof FlowInputSchema>

export const FlowRunInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  projectId: Schema.String,
  flowId: Schema.String,
  parentRunId: Schema.optionalKey(Schema.String),
  failParentOnFailure: Schema.Boolean,
  triggeredBy: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.Array(Schema.String)),
  flowVersionId: Schema.String,
  flowVersion: Schema.optionalKey(
    Schema.Struct({ displayName: Schema.optionalKey(Schema.String) }),
  ),
  logsFileId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  status: Schema.Literals([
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
  startTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  finishTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  environment: Schema.Literals(['PRODUCTION', 'TESTING']),
  steps: Schema.optionalKey(
    Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
  ),
  failedStep: Schema.optionalKey(
    Schema.Struct({ name: Schema.String, displayName: Schema.String }),
  ),
  stepNameToTest: Schema.optionalKey(Schema.String),
  archivedAt: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  stepsCount: Schema.optionalKey(Schema.Number),
})

export type FlowRunInput = Schema.Schema.Type<typeof FlowRunInputSchema>

export const AppConnectionInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  externalId: Schema.String,
  displayName: Schema.String,
  type: Schema.Literals([
    'OAUTH2',
    'PLATFORM_OAUTH2',
    'CLOUD_OAUTH2',
    'SECRET_TEXT',
    'BASIC_AUTH',
    'CUSTOM_AUTH',
    'NO_AUTH',
  ]),
  pieceName: Schema.String,
  projectIds: Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/))),
  platformId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  scope: Schema.Literals(['PROJECT', 'PLATFORM']),
  status: Schema.Literals(['ACTIVE', 'MISSING', 'ERROR']),
  ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  owner: Schema.optionalKey(Schema.Union([UserInputSchema, Schema.Null])),
  metadata: Schema.optionalKey(
    Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
  ),
  flowIds: Schema.optionalKey(
    Schema.Union([
      Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/))),
      Schema.Null,
    ]),
  ),
  pieceVersion: Schema.String,
  preSelectForNewProjects: Schema.Boolean,
  usingSecretManager: Schema.Boolean,
})

export type AppConnectionInput = Schema.Schema.Type<typeof AppConnectionInputSchema>

export const PieceInputSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  name: Schema.String,
  displayName: Schema.String,
  logoUrl: Schema.String,
  description: Schema.String,
  authors: Schema.Array(Schema.String),
  platformId: Schema.optionalKey(Schema.String),
  directoryPath: Schema.optionalKey(Schema.String),
  auth: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        Schema.Struct({
          displayName: Schema.String,
          description: Schema.optionalKey(Schema.String),
          username: Schema.Struct({
            displayName: Schema.String,
            description: Schema.optionalKey(Schema.String),
          }),
          password: Schema.Struct({
            displayName: Schema.String,
            description: Schema.optionalKey(Schema.String),
          }),
          type: Schema.Literal('BASIC_AUTH'),
          required: Schema.Boolean,
          defaultValue: Schema.optionalKey(Schema.Unknown),
        }),
        Schema.Struct({
          displayName: Schema.String,
          description: Schema.optionalKey(Schema.String),
          props: Schema.Record(
            Schema.String,
            Schema.Union([
              Schema.Struct({
                displayName: Schema.String,
                description: Schema.optionalKey(Schema.String),
                type: Schema.Literal('SHORT_TEXT'),
                required: Schema.Boolean,
                defaultValue: Schema.optionalKey(Schema.Unknown),
              }),
              Schema.Struct({
                displayName: Schema.String,
                description: Schema.optionalKey(Schema.String),
                type: Schema.Literal('LONG_TEXT'),
                required: Schema.Boolean,
                defaultValue: Schema.optionalKey(Schema.Unknown),
              }),
              Schema.Struct({
                displayName: Schema.String,
                description: Schema.optionalKey(Schema.String),
                type: Schema.Literal('NUMBER'),
                required: Schema.Boolean,
                defaultValue: Schema.optionalKey(Schema.Unknown),
              }),
              Schema.Struct({
                displayName: Schema.String,
                description: Schema.optionalKey(Schema.String),
                type: Schema.Literal('CHECKBOX'),
                required: Schema.Boolean,
                defaultValue: Schema.optionalKey(Schema.Unknown),
              }),
              Schema.Struct({
                displayName: Schema.String,
                description: Schema.optionalKey(Schema.String),
                options: Schema.Struct({
                  disabled: Schema.optionalKey(Schema.Boolean),
                  placeholder: Schema.optionalKey(Schema.String),
                  options: Schema.Array(
                    Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                  ),
                }),
                type: Schema.Literal('STATIC_DROPDOWN'),
                required: Schema.Boolean,
                defaultValue: Schema.optionalKey(Schema.Unknown),
              }),
            ]),
          ),
          type: Schema.Literal('CUSTOM_AUTH'),
          required: Schema.Boolean,
          defaultValue: Schema.optionalKey(Schema.Unknown),
        }),
        Schema.Struct({
          displayName: Schema.String,
          description: Schema.optionalKey(Schema.String),
          props: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([
                Schema.Struct({
                  displayName: Schema.String,
                  description: Schema.optionalKey(Schema.String),
                  type: Schema.Literal('SHORT_TEXT'),
                  required: Schema.Boolean,
                  defaultValue: Schema.optionalKey(Schema.Unknown),
                }),
                Schema.Struct({
                  displayName: Schema.String,
                  description: Schema.optionalKey(Schema.String),
                  type: Schema.Literal('SECRET_TEXT'),
                  required: Schema.Boolean,
                  defaultValue: Schema.optionalKey(Schema.Unknown),
                }),
                Schema.Struct({
                  displayName: Schema.String,
                  description: Schema.optionalKey(Schema.String),
                  options: Schema.Struct({
                    disabled: Schema.optionalKey(Schema.Boolean),
                    placeholder: Schema.optionalKey(Schema.String),
                    options: Schema.Array(
                      Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                    ),
                  }),
                  type: Schema.Literal('STATIC_DROPDOWN'),
                  required: Schema.Boolean,
                  defaultValue: Schema.optionalKey(Schema.Unknown),
                }),
              ]),
            ),
          ),
          authUrl: Schema.String,
          tokenUrl: Schema.String,
          scope: Schema.Array(Schema.String),
          prompt: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('none'),
              Schema.Literal('consent'),
              Schema.Literal('login'),
              Schema.Literal('omit'),
            ]),
          ),
          pkce: Schema.optionalKey(Schema.Boolean),
          pkceMethod: Schema.optionalKey(
            Schema.Union([Schema.Literal('plain'), Schema.Literal('S256')]),
          ),
          authorizationMethod: Schema.optionalKey(Schema.Literals(['HEADER', 'BODY'])),
          grantType: Schema.optionalKey(
            Schema.Union([
              Schema.Literals(['authorization_code', 'client_credentials']),
              Schema.Literal('both_client_credentials_and_authorization_code'),
            ]),
          ),
          extra: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
          type: Schema.Literal('OAUTH2'),
          required: Schema.Boolean,
          defaultValue: Schema.optionalKey(Schema.Unknown),
        }),
        Schema.Struct({
          displayName: Schema.String,
          description: Schema.optionalKey(Schema.String),
          type: Schema.Literal('SECRET_TEXT'),
          required: Schema.Boolean,
          defaultValue: Schema.optionalKey(Schema.Unknown),
        }),
      ]),
      Schema.Array(
        Schema.Union([
          Schema.Struct({
            displayName: Schema.String,
            description: Schema.optionalKey(Schema.String),
            username: Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
            }),
            password: Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
            }),
            type: Schema.Literal('BASIC_AUTH'),
            required: Schema.Boolean,
            defaultValue: Schema.optionalKey(Schema.Unknown),
          }),
          Schema.Struct({
            displayName: Schema.String,
            description: Schema.optionalKey(Schema.String),
            props: Schema.Record(
              Schema.String,
              Schema.Union([
                Schema.Struct({
                  displayName: Schema.String,
                  description: Schema.optionalKey(Schema.String),
                  type: Schema.Literal('SHORT_TEXT'),
                  required: Schema.Boolean,
                  defaultValue: Schema.optionalKey(Schema.Unknown),
                }),
                Schema.Struct({
                  displayName: Schema.String,
                  description: Schema.optionalKey(Schema.String),
                  type: Schema.Literal('LONG_TEXT'),
                  required: Schema.Boolean,
                  defaultValue: Schema.optionalKey(Schema.Unknown),
                }),
                Schema.Struct({
                  displayName: Schema.String,
                  description: Schema.optionalKey(Schema.String),
                  type: Schema.Literal('NUMBER'),
                  required: Schema.Boolean,
                  defaultValue: Schema.optionalKey(Schema.Unknown),
                }),
                Schema.Struct({
                  displayName: Schema.String,
                  description: Schema.optionalKey(Schema.String),
                  type: Schema.Literal('CHECKBOX'),
                  required: Schema.Boolean,
                  defaultValue: Schema.optionalKey(Schema.Unknown),
                }),
                Schema.Struct({
                  displayName: Schema.String,
                  description: Schema.optionalKey(Schema.String),
                  options: Schema.Struct({
                    disabled: Schema.optionalKey(Schema.Boolean),
                    placeholder: Schema.optionalKey(Schema.String),
                    options: Schema.Array(
                      Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                    ),
                  }),
                  type: Schema.Literal('STATIC_DROPDOWN'),
                  required: Schema.Boolean,
                  defaultValue: Schema.optionalKey(Schema.Unknown),
                }),
              ]),
            ),
            type: Schema.Literal('CUSTOM_AUTH'),
            required: Schema.Boolean,
            defaultValue: Schema.optionalKey(Schema.Unknown),
          }),
          Schema.Struct({
            displayName: Schema.String,
            description: Schema.optionalKey(Schema.String),
            props: Schema.optionalKey(
              Schema.Record(
                Schema.String,
                Schema.Union([
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('SHORT_TEXT'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('SECRET_TEXT'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    options: Schema.Struct({
                      disabled: Schema.optionalKey(Schema.Boolean),
                      placeholder: Schema.optionalKey(Schema.String),
                      options: Schema.Array(
                        Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                      ),
                    }),
                    type: Schema.Literal('STATIC_DROPDOWN'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                ]),
              ),
            ),
            authUrl: Schema.String,
            tokenUrl: Schema.String,
            scope: Schema.Array(Schema.String),
            prompt: Schema.optionalKey(
              Schema.Union([
                Schema.Literal('none'),
                Schema.Literal('consent'),
                Schema.Literal('login'),
                Schema.Literal('omit'),
              ]),
            ),
            pkce: Schema.optionalKey(Schema.Boolean),
            pkceMethod: Schema.optionalKey(
              Schema.Union([Schema.Literal('plain'), Schema.Literal('S256')]),
            ),
            authorizationMethod: Schema.optionalKey(Schema.Literals(['HEADER', 'BODY'])),
            grantType: Schema.optionalKey(
              Schema.Union([
                Schema.Literals(['authorization_code', 'client_credentials']),
                Schema.Literal('both_client_credentials_and_authorization_code'),
              ]),
            ),
            extra: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
            type: Schema.Literal('OAUTH2'),
            required: Schema.Boolean,
            defaultValue: Schema.optionalKey(Schema.Unknown),
          }),
          Schema.Struct({
            displayName: Schema.String,
            description: Schema.optionalKey(Schema.String),
            type: Schema.Literal('SECRET_TEXT'),
            required: Schema.Boolean,
            defaultValue: Schema.optionalKey(Schema.Unknown),
          }),
        ]),
      ),
    ]),
  ),
  version: Schema.String,
  categories: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'ARTIFICIAL_INTELLIGENCE',
        'COMMUNICATION',
        'COMMERCE',
        'CORE',
        'UNIVERSAL_AI',
        'FLOW_CONTROL',
        'BUSINESS_INTELLIGENCE',
        'ACCOUNTING',
        'PRODUCTIVITY',
        'CONTENT_AND_FILES',
        'DEVELOPER_TOOLS',
        'CUSTOMER_SUPPORT',
        'FORMS_AND_SURVEYS',
        'HUMAN_RESOURCES',
        'PAYMENT_PROCESSING',
        'MARKETING',
        'SALES_AND_CRM',
      ]),
    ),
  ),
  minimumSupportedRelease: Schema.optionalKey(Schema.String),
  maximumSupportedRelease: Schema.optionalKey(Schema.String),
  i18n: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.String)),
  ),
  actions: Schema.Record(
    Schema.String,
    Schema.Struct({
      name: Schema.String,
      displayName: Schema.String,
      description: Schema.String,
      props: Schema.Record(
        Schema.String,
        Schema.Union([
          Schema.Union([
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('SHORT_TEXT'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('LONG_TEXT'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('MARKDOWN'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('CHECKBOX'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              options: Schema.Struct({
                disabled: Schema.optionalKey(Schema.Boolean),
                placeholder: Schema.optionalKey(Schema.String),
                options: Schema.Array(
                  Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                ),
              }),
              type: Schema.Literal('STATIC_DROPDOWN'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              options: Schema.Struct({
                disabled: Schema.optionalKey(Schema.Boolean),
                placeholder: Schema.optionalKey(Schema.String),
                options: Schema.Array(
                  Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                ),
              }),
              type: Schema.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('DROPDOWN'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
              refreshers: Schema.Array(Schema.String),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('MULTI_SELECT_DROPDOWN'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
              refreshers: Schema.Array(Schema.String),
            }),
            Schema.Struct({
              refreshers: Schema.Array(Schema.String),
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('DYNAMIC'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('NUMBER'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              properties: Schema.Record(
                Schema.String,
                Schema.Union([
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('SHORT_TEXT'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('LONG_TEXT'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    options: Schema.Struct({
                      disabled: Schema.optionalKey(Schema.Boolean),
                      placeholder: Schema.optionalKey(Schema.String),
                      options: Schema.Array(
                        Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                      ),
                    }),
                    type: Schema.Literal('STATIC_DROPDOWN'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('MULTI_SELECT_DROPDOWN'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                    refreshers: Schema.Array(Schema.String),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    options: Schema.Struct({
                      disabled: Schema.optionalKey(Schema.Boolean),
                      placeholder: Schema.optionalKey(Schema.String),
                      options: Schema.Array(
                        Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                      ),
                    }),
                    type: Schema.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('CHECKBOX'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('NUMBER'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('FILE'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('DATE_TIME'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                ]),
              ),
              type: Schema.Literal('ARRAY'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('OBJECT'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('JSON'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('DATE_TIME'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('FILE'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('COLOR'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
          ]),
          Schema.Union([
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              username: Schema.Struct({
                displayName: Schema.String,
                description: Schema.optionalKey(Schema.String),
              }),
              password: Schema.Struct({
                displayName: Schema.String,
                description: Schema.optionalKey(Schema.String),
              }),
              type: Schema.Literal('BASIC_AUTH'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              props: Schema.Record(
                Schema.String,
                Schema.Union([
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('SHORT_TEXT'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('LONG_TEXT'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('NUMBER'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('CHECKBOX'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    options: Schema.Struct({
                      disabled: Schema.optionalKey(Schema.Boolean),
                      placeholder: Schema.optionalKey(Schema.String),
                      options: Schema.Array(
                        Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                      ),
                    }),
                    type: Schema.Literal('STATIC_DROPDOWN'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                ]),
              ),
              type: Schema.Literal('CUSTOM_AUTH'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              props: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.Union([
                    Schema.Struct({
                      displayName: Schema.String,
                      description: Schema.optionalKey(Schema.String),
                      type: Schema.Literal('SHORT_TEXT'),
                      required: Schema.Boolean,
                      defaultValue: Schema.optionalKey(Schema.Unknown),
                    }),
                    Schema.Struct({
                      displayName: Schema.String,
                      description: Schema.optionalKey(Schema.String),
                      type: Schema.Literal('SECRET_TEXT'),
                      required: Schema.Boolean,
                      defaultValue: Schema.optionalKey(Schema.Unknown),
                    }),
                    Schema.Struct({
                      displayName: Schema.String,
                      description: Schema.optionalKey(Schema.String),
                      options: Schema.Struct({
                        disabled: Schema.optionalKey(Schema.Boolean),
                        placeholder: Schema.optionalKey(Schema.String),
                        options: Schema.Array(
                          Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                        ),
                      }),
                      type: Schema.Literal('STATIC_DROPDOWN'),
                      required: Schema.Boolean,
                      defaultValue: Schema.optionalKey(Schema.Unknown),
                    }),
                  ]),
                ),
              ),
              authUrl: Schema.String,
              tokenUrl: Schema.String,
              scope: Schema.Array(Schema.String),
              prompt: Schema.optionalKey(
                Schema.Union([
                  Schema.Literal('none'),
                  Schema.Literal('consent'),
                  Schema.Literal('login'),
                  Schema.Literal('omit'),
                ]),
              ),
              pkce: Schema.optionalKey(Schema.Boolean),
              pkceMethod: Schema.optionalKey(
                Schema.Union([Schema.Literal('plain'), Schema.Literal('S256')]),
              ),
              authorizationMethod: Schema.optionalKey(Schema.Literals(['HEADER', 'BODY'])),
              grantType: Schema.optionalKey(
                Schema.Union([
                  Schema.Literals(['authorization_code', 'client_credentials']),
                  Schema.Literal('both_client_credentials_and_authorization_code'),
                ]),
              ),
              extra: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
              type: Schema.Literal('OAUTH2'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('SECRET_TEXT'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
          ]),
        ]),
      ),
      requireAuth: Schema.Boolean,
      errorHandlingOptions: Schema.optionalKey(
        Schema.Struct({
          retryOnFailure: Schema.Struct({
            defaultValue: Schema.optionalKey(Schema.Boolean),
            hide: Schema.optionalKey(Schema.Boolean),
          }),
          continueOnFailure: Schema.Struct({
            defaultValue: Schema.optionalKey(Schema.Boolean),
            hide: Schema.optionalKey(Schema.Boolean),
          }),
        }),
      ),
    }),
  ),
  triggers: Schema.Record(
    Schema.String,
    Schema.Struct({
      name: Schema.String,
      displayName: Schema.String,
      description: Schema.String,
      props: Schema.Record(
        Schema.String,
        Schema.Union([
          Schema.Union([
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('SHORT_TEXT'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('LONG_TEXT'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('MARKDOWN'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('CHECKBOX'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              options: Schema.Struct({
                disabled: Schema.optionalKey(Schema.Boolean),
                placeholder: Schema.optionalKey(Schema.String),
                options: Schema.Array(
                  Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                ),
              }),
              type: Schema.Literal('STATIC_DROPDOWN'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              options: Schema.Struct({
                disabled: Schema.optionalKey(Schema.Boolean),
                placeholder: Schema.optionalKey(Schema.String),
                options: Schema.Array(
                  Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                ),
              }),
              type: Schema.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('DROPDOWN'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
              refreshers: Schema.Array(Schema.String),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('MULTI_SELECT_DROPDOWN'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
              refreshers: Schema.Array(Schema.String),
            }),
            Schema.Struct({
              refreshers: Schema.Array(Schema.String),
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('DYNAMIC'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('NUMBER'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              properties: Schema.Record(
                Schema.String,
                Schema.Union([
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('SHORT_TEXT'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('LONG_TEXT'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    options: Schema.Struct({
                      disabled: Schema.optionalKey(Schema.Boolean),
                      placeholder: Schema.optionalKey(Schema.String),
                      options: Schema.Array(
                        Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                      ),
                    }),
                    type: Schema.Literal('STATIC_DROPDOWN'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('MULTI_SELECT_DROPDOWN'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                    refreshers: Schema.Array(Schema.String),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    options: Schema.Struct({
                      disabled: Schema.optionalKey(Schema.Boolean),
                      placeholder: Schema.optionalKey(Schema.String),
                      options: Schema.Array(
                        Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                      ),
                    }),
                    type: Schema.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('CHECKBOX'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('NUMBER'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('FILE'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('DATE_TIME'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                ]),
              ),
              type: Schema.Literal('ARRAY'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('OBJECT'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('JSON'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('DATE_TIME'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('FILE'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('COLOR'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
          ]),
          Schema.Union([
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              username: Schema.Struct({
                displayName: Schema.String,
                description: Schema.optionalKey(Schema.String),
              }),
              password: Schema.Struct({
                displayName: Schema.String,
                description: Schema.optionalKey(Schema.String),
              }),
              type: Schema.Literal('BASIC_AUTH'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              props: Schema.Record(
                Schema.String,
                Schema.Union([
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('SHORT_TEXT'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('LONG_TEXT'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('NUMBER'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('CHECKBOX'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    options: Schema.Struct({
                      disabled: Schema.optionalKey(Schema.Boolean),
                      placeholder: Schema.optionalKey(Schema.String),
                      options: Schema.Array(
                        Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                      ),
                    }),
                    type: Schema.Literal('STATIC_DROPDOWN'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                ]),
              ),
              type: Schema.Literal('CUSTOM_AUTH'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              props: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.Union([
                    Schema.Struct({
                      displayName: Schema.String,
                      description: Schema.optionalKey(Schema.String),
                      type: Schema.Literal('SHORT_TEXT'),
                      required: Schema.Boolean,
                      defaultValue: Schema.optionalKey(Schema.Unknown),
                    }),
                    Schema.Struct({
                      displayName: Schema.String,
                      description: Schema.optionalKey(Schema.String),
                      type: Schema.Literal('SECRET_TEXT'),
                      required: Schema.Boolean,
                      defaultValue: Schema.optionalKey(Schema.Unknown),
                    }),
                    Schema.Struct({
                      displayName: Schema.String,
                      description: Schema.optionalKey(Schema.String),
                      options: Schema.Struct({
                        disabled: Schema.optionalKey(Schema.Boolean),
                        placeholder: Schema.optionalKey(Schema.String),
                        options: Schema.Array(
                          Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                        ),
                      }),
                      type: Schema.Literal('STATIC_DROPDOWN'),
                      required: Schema.Boolean,
                      defaultValue: Schema.optionalKey(Schema.Unknown),
                    }),
                  ]),
                ),
              ),
              authUrl: Schema.String,
              tokenUrl: Schema.String,
              scope: Schema.Array(Schema.String),
              prompt: Schema.optionalKey(
                Schema.Union([
                  Schema.Literal('none'),
                  Schema.Literal('consent'),
                  Schema.Literal('login'),
                  Schema.Literal('omit'),
                ]),
              ),
              pkce: Schema.optionalKey(Schema.Boolean),
              pkceMethod: Schema.optionalKey(
                Schema.Union([Schema.Literal('plain'), Schema.Literal('S256')]),
              ),
              authorizationMethod: Schema.optionalKey(Schema.Literals(['HEADER', 'BODY'])),
              grantType: Schema.optionalKey(
                Schema.Union([
                  Schema.Literals(['authorization_code', 'client_credentials']),
                  Schema.Literal('both_client_credentials_and_authorization_code'),
                ]),
              ),
              extra: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
              type: Schema.Literal('OAUTH2'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('SECRET_TEXT'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
          ]),
        ]),
      ),
      errorHandlingOptions: Schema.optionalKey(
        Schema.Struct({
          retryOnFailure: Schema.Struct({
            defaultValue: Schema.optionalKey(Schema.Boolean),
            hide: Schema.optionalKey(Schema.Boolean),
          }),
          continueOnFailure: Schema.Struct({
            defaultValue: Schema.optionalKey(Schema.Boolean),
            hide: Schema.optionalKey(Schema.Boolean),
          }),
        }),
      ),
      type: Schema.Literals(['POLLING', 'WEBHOOK', 'APP_WEBHOOK', 'MANUAL']),
      sampleData: Schema.Unknown,
      handshakeConfiguration: Schema.optionalKey(Schema.Unknown),
      renewConfiguration: Schema.optionalKey(
        Schema.Union([
          Schema.Struct({ strategy: Schema.Literal('CRON'), cronExpression: Schema.String }),
          Schema.Struct({ strategy: Schema.Literal('NONE') }),
        ]),
      ),
      testStrategy: Schema.Literals(['SIMULATION', 'TEST_FUNCTION']),
    }),
  ),
})

export type PieceInput = Schema.Schema.Type<typeof PieceInputSchema>

export const GitRepoInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  remoteUrl: Schema.String,
  branch: Schema.String,
  branchType: Schema.Literals(['PRODUCTION', 'DEVELOPMENT']),
  projectId: Schema.String,
  slug: Schema.String,
})

export type GitRepoInput = Schema.Schema.Type<typeof GitRepoInputSchema>

export const ProjectReleaseInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  projectId: Schema.String,
  name: Schema.String,
  description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  importedBy: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  fileId: Schema.String,
  type: Schema.Literals(['GIT', 'PROJECT', 'ROLLBACK']),
  importedByUser: Schema.optionalKey(UserInputSchema),
})

export type ProjectReleaseInput = Schema.Schema.Type<typeof ProjectReleaseInputSchema>

export const EmbeddingInputSchema = Schema.Struct({
  allowedEmbedOrigins: Schema.Array(
    Schema.String.check(
      Schema.makeFilter((input) => URL.canParse(input)),
      Schema.makeFilter((input) => [...input].length <= 300, {
        expected: 'a string of at most 300 characters',
      }),
    ),
  ).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
})

export type EmbeddingInput = Schema.Schema.Type<typeof EmbeddingInputSchema>

export const FlowCreatedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('flow.created'),
    data: Schema.StructWithRest(
      Schema.Struct({
        flow: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            externalId: Schema.String,
            created: Schema.String,
            updated: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'externalId', 'created', 'updated'].includes(key),
            ),
          ),
        ),
        project: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              displayName: Schema.String,
              externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['displayName', 'externalId'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['flow', 'project'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type FlowCreated = Schema.Schema.Type<typeof FlowCreatedSchema>

export const FlowUpdatedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('flow.updated'),
    data: Schema.StructWithRest(
      Schema.Struct({
        flow: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            externalId: Schema.String,
            created: Schema.String,
            updated: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'externalId', 'created', 'updated'].includes(key),
            ),
          ),
        ),
        flowVersion: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            displayName: Schema.String,
            flowId: Schema.String,
            created: Schema.String,
            updated: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'displayName', 'flowId', 'created', 'updated'].includes(key),
            ),
          ),
        ),
        request: Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('MOVE_ACTION'),
              request: Schema.StructWithRest(
                Schema.Struct({
                  name: Schema.String,
                  newParentStep: Schema.String,
                  stepLocationRelativeToNewParent: Schema.optionalKey(
                    Schema.Literals([
                      'AFTER',
                      'INSIDE_LOOP',
                      'INSIDE_BATCH',
                      'INSIDE_BRANCH',
                      'INSIDE_ON_SUCCESS_BRANCH',
                      'INSIDE_ON_FAILURE_BRANCH',
                    ]),
                  ),
                  branchIndex: Schema.optionalKey(Schema.Number),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'name',
                      'newParentStep',
                      'stepLocationRelativeToNewParent',
                      'branchIndex',
                    ].includes(key),
                  ),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Move Action' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('CHANGE_STATUS'),
              request: Schema.StructWithRest(
                Schema.Struct({ status: Schema.Literals(['ENABLED', 'DISABLED']) }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['status'].includes(key)),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Change Status' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('LOCK_AND_PUBLISH'),
              request: Schema.StructWithRest(
                Schema.Struct({
                  status: Schema.optionalKey(Schema.Literals(['ENABLED', 'DISABLED'])),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['status'].includes(key)),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Lock and Publish' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('USE_AS_DRAFT'),
              request: Schema.StructWithRest(Schema.Struct({ versionId: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['versionId'].includes(key)),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Copy as Draft' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('LOCK_FLOW'),
              request: Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Lock Flow' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('IMPORT_FLOW'),
              request: Schema.StructWithRest(
                Schema.Struct({
                  displayName: Schema.String,
                  trigger: Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                        valid: Schema.Boolean,
                        displayName: Schema.String,
                        nextAction: Schema.optionalKey(Schema.Unknown),
                        lastUpdatedDate: Schema.String,
                        type: Schema.Literal('PIECE_TRIGGER'),
                        settings: Schema.StructWithRest(
                          Schema.Struct({
                            sampleData: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  sampleDataFileId: Schema.optionalKey(Schema.String),
                                  sampleDataInputFileId: Schema.optionalKey(Schema.String),
                                  lastTestDate: Schema.optionalKey(Schema.String),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    [
                                      'sampleDataFileId',
                                      'sampleDataInputFileId',
                                      'lastTestDate',
                                    ].includes(key),
                                  ),
                                ),
                              ),
                            ),
                            propertySettings: Schema.Record(
                              Schema.String,
                              Schema.StructWithRest(
                                Schema.Struct({
                                  type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                                  schema: Schema.optionalKey(Schema.Unknown),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['type', 'schema'].includes(key),
                                  ),
                                ),
                              ),
                            ),
                            customLogoUrl: Schema.optionalKey(Schema.String),
                            pieceName: Schema.String,
                            pieceVersion: Schema.String.check(
                              Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                            ),
                            triggerName: Schema.optionalKey(Schema.String),
                            input: Schema.Record(Schema.String, Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'sampleData',
                                'propertySettings',
                                'customLogoUrl',
                                'pieceName',
                                'pieceVersion',
                                'triggerName',
                                'input',
                              ].includes(key),
                            ),
                          ),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'name',
                            'valid',
                            'displayName',
                            'nextAction',
                            'lastUpdatedDate',
                            'type',
                            'settings',
                          ].includes(key),
                        ),
                      ),
                    ),
                    Schema.StructWithRest(
                      Schema.Struct({
                        name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                        valid: Schema.Boolean,
                        displayName: Schema.String,
                        nextAction: Schema.optionalKey(Schema.Unknown),
                        lastUpdatedDate: Schema.String,
                        type: Schema.Literal('EMPTY'),
                        settings: Schema.Unknown,
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'name',
                            'valid',
                            'displayName',
                            'nextAction',
                            'lastUpdatedDate',
                            'type',
                            'settings',
                          ].includes(key),
                        ),
                      ),
                    ),
                  ]),
                  schemaVersion: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                  notes: Schema.optionalKey(
                    Schema.Union([
                      Schema.Array(
                        Schema.StructWithRest(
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
                            position: Schema.StructWithRest(
                              Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) => ['x', 'y'].includes(key)),
                              ),
                            ),
                            size: Schema.StructWithRest(
                              Schema.Struct({ width: Schema.Number, height: Schema.Number }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['width', 'height'].includes(key),
                                ),
                              ),
                            ),
                            createdAt: Schema.String,
                            updatedAt: Schema.String,
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'id',
                                'content',
                                'ownerId',
                                'color',
                                'position',
                                'size',
                                'createdAt',
                                'updatedAt',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      Schema.Null,
                    ]),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['displayName', 'trigger', 'schemaVersion', 'notes'].includes(key),
                  ),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Import Flow' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('CHANGE_NAME'),
              request: Schema.StructWithRest(Schema.Struct({ displayName: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['displayName'].includes(key)),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Change Name' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('DELETE_ACTION'),
              request: Schema.StructWithRest(
                Schema.Struct({ names: Schema.Array(Schema.String) }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['names'].includes(key)),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Delete Action' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('UPDATE_ACTION'),
              request: Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    skip: Schema.optionalKey(Schema.Boolean),
                    type: Schema.Literal('CODE'),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['name', 'valid', 'displayName', 'skip', 'type'].includes(key),
                      ),
                    ),
                  )
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.StructWithRest(
                          Schema.Struct({
                            settings: Schema.StructWithRest(
                              Schema.Struct({
                                customLogoUrl: Schema.optionalKey(Schema.String),
                                sourceCode: Schema.StructWithRest(
                                  Schema.Struct({
                                    packageJson: Schema.String,
                                    code: Schema.String,
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['packageJson', 'code'].includes(key),
                                    ),
                                  ),
                                ),
                                input: Schema.Record(Schema.String, Schema.Unknown),
                                errorHandlingOptions: Schema.optionalKey(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      continueOnFailure: Schema.optionalKey(
                                        Schema.StructWithRest(
                                          Schema.Struct({
                                            value: Schema.optionalKey(Schema.Boolean),
                                          }),
                                          [Schema.Record(Schema.String, Schema.Unknown)],
                                        ).check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['value'].includes(key),
                                            ),
                                          ),
                                        ),
                                      ),
                                      retryOnFailure: Schema.optionalKey(
                                        Schema.StructWithRest(
                                          Schema.Struct({
                                            value: Schema.optionalKey(Schema.Boolean),
                                          }),
                                          [Schema.Record(Schema.String, Schema.Unknown)],
                                        ).check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['value'].includes(key),
                                            ),
                                          ),
                                        ),
                                      ),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['continueOnFailure', 'retryOnFailure'].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                                useDeno: Schema.optionalKey(Schema.Boolean),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'customLogoUrl',
                                    'sourceCode',
                                    'input',
                                    'errorHandlingOptions',
                                    'useDeno',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['settings'].includes(key)),
                          ),
                        ),
                      )(input),
                    ),
                  ),
                Schema.StructWithRest(
                  Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    skip: Schema.optionalKey(Schema.Boolean),
                    type: Schema.Literal('LOOP_ON_ITEMS'),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['name', 'valid', 'displayName', 'skip', 'type'].includes(key),
                      ),
                    ),
                  )
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.StructWithRest(
                          Schema.Struct({
                            settings: Schema.StructWithRest(
                              Schema.Struct({
                                customLogoUrl: Schema.optionalKey(Schema.String),
                                items: Schema.String,
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['customLogoUrl', 'items'].includes(key),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['settings'].includes(key)),
                          ),
                        ),
                      )(input),
                    ),
                  ),
                Schema.StructWithRest(
                  Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    skip: Schema.optionalKey(Schema.Boolean),
                    type: Schema.Literal('PROCESS_IN_BATCHES'),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['name', 'valid', 'displayName', 'skip', 'type'].includes(key),
                      ),
                    ),
                  )
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.StructWithRest(
                          Schema.Struct({
                            settings: Schema.StructWithRest(
                              Schema.Struct({
                                customLogoUrl: Schema.optionalKey(Schema.String),
                                items: Schema.String,
                                batchSize: Schema.Number.pipe(
                                  Schema.withDecodingDefault(Effect.succeed(10)),
                                ),
                                timeoutSeconds: Schema.optionalKey(Schema.Number),
                                errorHandlingOptions: Schema.optionalKey(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      continueOnFailure: Schema.optionalKey(
                                        Schema.StructWithRest(
                                          Schema.Struct({
                                            value: Schema.optionalKey(Schema.Boolean),
                                          }),
                                          [Schema.Record(Schema.String, Schema.Unknown)],
                                        ).check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['value'].includes(key),
                                            ),
                                          ),
                                        ),
                                      ),
                                      retryOnFailure: Schema.optionalKey(
                                        Schema.StructWithRest(
                                          Schema.Struct({
                                            value: Schema.optionalKey(Schema.Boolean),
                                          }),
                                          [Schema.Record(Schema.String, Schema.Unknown)],
                                        ).check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['value'].includes(key),
                                            ),
                                          ),
                                        ),
                                      ),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['continueOnFailure', 'retryOnFailure'].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'customLogoUrl',
                                    'items',
                                    'batchSize',
                                    'timeoutSeconds',
                                    'errorHandlingOptions',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['settings'].includes(key)),
                          ),
                        ),
                      )(input),
                    ),
                  ),
                Schema.StructWithRest(
                  Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    skip: Schema.optionalKey(Schema.Boolean),
                    type: Schema.Literal('PIECE'),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['name', 'valid', 'displayName', 'skip', 'type'].includes(key),
                      ),
                    ),
                  )
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.StructWithRest(
                          Schema.Struct({
                            settings: Schema.StructWithRest(
                              Schema.Struct({
                                customLogoUrl: Schema.optionalKey(Schema.String),
                                propertySettings: Schema.Record(
                                  Schema.String,
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                                      schema: Schema.optionalKey(Schema.Unknown),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['type', 'schema'].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                                pieceName: Schema.String,
                                pieceVersion: Schema.String.check(
                                  Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                                ),
                                actionName: Schema.optionalKey(Schema.String),
                                input: Schema.Record(Schema.String, Schema.Unknown),
                                errorHandlingOptions: Schema.optionalKey(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      continueOnFailure: Schema.optionalKey(
                                        Schema.StructWithRest(
                                          Schema.Struct({
                                            value: Schema.optionalKey(Schema.Boolean),
                                          }),
                                          [Schema.Record(Schema.String, Schema.Unknown)],
                                        ).check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['value'].includes(key),
                                            ),
                                          ),
                                        ),
                                      ),
                                      retryOnFailure: Schema.optionalKey(
                                        Schema.StructWithRest(
                                          Schema.Struct({
                                            value: Schema.optionalKey(Schema.Boolean),
                                          }),
                                          [Schema.Record(Schema.String, Schema.Unknown)],
                                        ).check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['value'].includes(key),
                                            ),
                                          ),
                                        ),
                                      ),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['continueOnFailure', 'retryOnFailure'].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'customLogoUrl',
                                    'propertySettings',
                                    'pieceName',
                                    'pieceVersion',
                                    'actionName',
                                    'input',
                                    'errorHandlingOptions',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['settings'].includes(key)),
                          ),
                        ),
                      )(input),
                    ),
                  ),
                Schema.StructWithRest(
                  Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    skip: Schema.optionalKey(Schema.Boolean),
                    type: Schema.Literal('ROUTER'),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['name', 'valid', 'displayName', 'skip', 'type'].includes(key),
                      ),
                    ),
                  )
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.StructWithRest(
                          Schema.Struct({
                            settings: Schema.StructWithRest(
                              Schema.Struct({
                                customLogoUrl: Schema.optionalKey(Schema.String),
                                branches: Schema.Array(
                                  Schema.Union([
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        conditions: Schema.Array(
                                          Schema.Array(
                                            Schema.Union([
                                              Schema.StructWithRest(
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
                                                [Schema.Record(Schema.String, Schema.Unknown)],
                                              ).check(
                                                Schema.makeFilter((input) =>
                                                  Object.keys(input).every((key) =>
                                                    [
                                                      'firstValue',
                                                      'secondValue',
                                                      'caseSensitive',
                                                      'operator',
                                                    ].includes(key),
                                                  ),
                                                ),
                                              ),
                                              Schema.StructWithRest(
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
                                                [Schema.Record(Schema.String, Schema.Unknown)],
                                              ).check(
                                                Schema.makeFilter((input) =>
                                                  Object.keys(input).every((key) =>
                                                    [
                                                      'firstValue',
                                                      'secondValue',
                                                      'operator',
                                                    ].includes(key),
                                                  ),
                                                ),
                                              ),
                                              Schema.StructWithRest(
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
                                                [Schema.Record(Schema.String, Schema.Unknown)],
                                              ).check(
                                                Schema.makeFilter((input) =>
                                                  Object.keys(input).every((key) =>
                                                    [
                                                      'firstValue',
                                                      'secondValue',
                                                      'operator',
                                                    ].includes(key),
                                                  ),
                                                ),
                                              ),
                                              Schema.StructWithRest(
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
                                                [Schema.Record(Schema.String, Schema.Unknown)],
                                              ).check(
                                                Schema.makeFilter((input) =>
                                                  Object.keys(input).every((key) =>
                                                    ['firstValue', 'operator'].includes(key),
                                                  ),
                                                ),
                                              ),
                                            ]),
                                          ),
                                        ),
                                        branchType: Schema.Literal('CONDITION'),
                                        branchName: Schema.String,
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['conditions', 'branchType', 'branchName'].includes(key),
                                        ),
                                      ),
                                    ),
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        branchType: Schema.Literal('FALLBACK'),
                                        branchName: Schema.String,
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['branchType', 'branchName'].includes(key),
                                        ),
                                      ),
                                    ),
                                  ]),
                                ),
                                executionType: Schema.Literals([
                                  'EXECUTE_ALL_MATCH',
                                  'EXECUTE_FIRST_MATCH',
                                ]),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['customLogoUrl', 'branches', 'executionType'].includes(key),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['settings'].includes(key)),
                          ),
                        ),
                      )(input),
                    ),
                  ),
                Schema.StructWithRest(
                  Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    skip: Schema.optionalKey(Schema.Boolean),
                    type: Schema.Literal('AI_ROUTER'),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['name', 'valid', 'displayName', 'skip', 'type'].includes(key),
                      ),
                    ),
                  )
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.StructWithRest(
                          Schema.Struct({
                            settings: Schema.StructWithRest(
                              Schema.Struct({
                                customLogoUrl: Schema.optionalKey(Schema.String),
                                text: Schema.String,
                                question: Schema.String,
                                branches: Schema.Array(
                                  Schema.Union([
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        branchType: Schema.Literal('CONDITION'),
                                        branchName: Schema.String,
                                        description: Schema.optionalKey(Schema.String),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['branchType', 'branchName', 'description'].includes(key),
                                        ),
                                      ),
                                    ),
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        branchType: Schema.Literal('FALLBACK'),
                                        branchName: Schema.String,
                                        description: Schema.optionalKey(Schema.String),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['branchType', 'branchName', 'description'].includes(key),
                                        ),
                                      ),
                                    ),
                                  ]),
                                ),
                                matchMode: Schema.optionalKey(
                                  Schema.Literals(['BEST_MATCH', 'ALL_MATCHES']),
                                ),
                                minConfidence: Schema.optionalKey(
                                  Schema.Number.check(
                                    Schema.isGreaterThanOrEqualTo(0),
                                    Schema.isLessThanOrEqualTo(1),
                                  ),
                                ),
                                model: Schema.optionalKey(Schema.String),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'customLogoUrl',
                                    'text',
                                    'question',
                                    'branches',
                                    'matchMode',
                                    'minConfidence',
                                    'model',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['settings'].includes(key)),
                          ),
                        ),
                      )(input),
                    ),
                  ),
              ]),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Update Action' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('ADD_ACTION'),
              request: Schema.StructWithRest(
                Schema.Struct({
                  parentStep: Schema.String,
                  stepLocationRelativeToParent: Schema.optionalKey(
                    Schema.Literals([
                      'AFTER',
                      'INSIDE_LOOP',
                      'INSIDE_BATCH',
                      'INSIDE_BRANCH',
                      'INSIDE_ON_SUCCESS_BRANCH',
                      'INSIDE_ON_FAILURE_BRANCH',
                    ]),
                  ),
                  branchIndex: Schema.optionalKey(Schema.Number),
                  action: Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                        valid: Schema.Boolean,
                        displayName: Schema.String,
                        skip: Schema.optionalKey(Schema.Boolean),
                        type: Schema.Literal('CODE'),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['name', 'valid', 'displayName', 'skip', 'type'].includes(key),
                          ),
                        ),
                      )
                      .check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.StructWithRest(
                              Schema.Struct({
                                settings: Schema.StructWithRest(
                                  Schema.Struct({
                                    customLogoUrl: Schema.optionalKey(Schema.String),
                                    sourceCode: Schema.StructWithRest(
                                      Schema.Struct({
                                        packageJson: Schema.String,
                                        code: Schema.String,
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['packageJson', 'code'].includes(key),
                                        ),
                                      ),
                                    ),
                                    input: Schema.Record(Schema.String, Schema.Unknown),
                                    errorHandlingOptions: Schema.optionalKey(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          continueOnFailure: Schema.optionalKey(
                                            Schema.StructWithRest(
                                              Schema.Struct({
                                                value: Schema.optionalKey(Schema.Boolean),
                                              }),
                                              [Schema.Record(Schema.String, Schema.Unknown)],
                                            ).check(
                                              Schema.makeFilter((input) =>
                                                Object.keys(input).every((key) =>
                                                  ['value'].includes(key),
                                                ),
                                              ),
                                            ),
                                          ),
                                          retryOnFailure: Schema.optionalKey(
                                            Schema.StructWithRest(
                                              Schema.Struct({
                                                value: Schema.optionalKey(Schema.Boolean),
                                              }),
                                              [Schema.Record(Schema.String, Schema.Unknown)],
                                            ).check(
                                              Schema.makeFilter((input) =>
                                                Object.keys(input).every((key) =>
                                                  ['value'].includes(key),
                                                ),
                                              ),
                                            ),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['continueOnFailure', 'retryOnFailure'].includes(key),
                                          ),
                                        ),
                                      ),
                                    ),
                                    useDeno: Schema.optionalKey(Schema.Boolean),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      [
                                        'customLogoUrl',
                                        'sourceCode',
                                        'input',
                                        'errorHandlingOptions',
                                        'useDeno',
                                      ].includes(key),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) => ['settings'].includes(key)),
                              ),
                            ),
                          )(input),
                        ),
                      ),
                    Schema.StructWithRest(
                      Schema.Struct({
                        name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                        valid: Schema.Boolean,
                        displayName: Schema.String,
                        skip: Schema.optionalKey(Schema.Boolean),
                        type: Schema.Literal('LOOP_ON_ITEMS'),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['name', 'valid', 'displayName', 'skip', 'type'].includes(key),
                          ),
                        ),
                      )
                      .check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.StructWithRest(
                              Schema.Struct({
                                settings: Schema.StructWithRest(
                                  Schema.Struct({
                                    customLogoUrl: Schema.optionalKey(Schema.String),
                                    items: Schema.String,
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['customLogoUrl', 'items'].includes(key),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) => ['settings'].includes(key)),
                              ),
                            ),
                          )(input),
                        ),
                      ),
                    Schema.StructWithRest(
                      Schema.Struct({
                        name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                        valid: Schema.Boolean,
                        displayName: Schema.String,
                        skip: Schema.optionalKey(Schema.Boolean),
                        type: Schema.Literal('PROCESS_IN_BATCHES'),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['name', 'valid', 'displayName', 'skip', 'type'].includes(key),
                          ),
                        ),
                      )
                      .check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.StructWithRest(
                              Schema.Struct({
                                settings: Schema.StructWithRest(
                                  Schema.Struct({
                                    customLogoUrl: Schema.optionalKey(Schema.String),
                                    items: Schema.String,
                                    batchSize: Schema.Number.pipe(
                                      Schema.withDecodingDefault(Effect.succeed(10)),
                                    ),
                                    timeoutSeconds: Schema.optionalKey(Schema.Number),
                                    errorHandlingOptions: Schema.optionalKey(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          continueOnFailure: Schema.optionalKey(
                                            Schema.StructWithRest(
                                              Schema.Struct({
                                                value: Schema.optionalKey(Schema.Boolean),
                                              }),
                                              [Schema.Record(Schema.String, Schema.Unknown)],
                                            ).check(
                                              Schema.makeFilter((input) =>
                                                Object.keys(input).every((key) =>
                                                  ['value'].includes(key),
                                                ),
                                              ),
                                            ),
                                          ),
                                          retryOnFailure: Schema.optionalKey(
                                            Schema.StructWithRest(
                                              Schema.Struct({
                                                value: Schema.optionalKey(Schema.Boolean),
                                              }),
                                              [Schema.Record(Schema.String, Schema.Unknown)],
                                            ).check(
                                              Schema.makeFilter((input) =>
                                                Object.keys(input).every((key) =>
                                                  ['value'].includes(key),
                                                ),
                                              ),
                                            ),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['continueOnFailure', 'retryOnFailure'].includes(key),
                                          ),
                                        ),
                                      ),
                                    ),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      [
                                        'customLogoUrl',
                                        'items',
                                        'batchSize',
                                        'timeoutSeconds',
                                        'errorHandlingOptions',
                                      ].includes(key),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) => ['settings'].includes(key)),
                              ),
                            ),
                          )(input),
                        ),
                      ),
                    Schema.StructWithRest(
                      Schema.Struct({
                        name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                        valid: Schema.Boolean,
                        displayName: Schema.String,
                        skip: Schema.optionalKey(Schema.Boolean),
                        type: Schema.Literal('PIECE'),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['name', 'valid', 'displayName', 'skip', 'type'].includes(key),
                          ),
                        ),
                      )
                      .check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.StructWithRest(
                              Schema.Struct({
                                settings: Schema.StructWithRest(
                                  Schema.Struct({
                                    customLogoUrl: Schema.optionalKey(Schema.String),
                                    propertySettings: Schema.Record(
                                      Schema.String,
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                                          schema: Schema.optionalKey(Schema.Unknown),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['type', 'schema'].includes(key),
                                          ),
                                        ),
                                      ),
                                    ),
                                    pieceName: Schema.String,
                                    pieceVersion: Schema.String.check(
                                      Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                                    ),
                                    actionName: Schema.optionalKey(Schema.String),
                                    input: Schema.Record(Schema.String, Schema.Unknown),
                                    errorHandlingOptions: Schema.optionalKey(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          continueOnFailure: Schema.optionalKey(
                                            Schema.StructWithRest(
                                              Schema.Struct({
                                                value: Schema.optionalKey(Schema.Boolean),
                                              }),
                                              [Schema.Record(Schema.String, Schema.Unknown)],
                                            ).check(
                                              Schema.makeFilter((input) =>
                                                Object.keys(input).every((key) =>
                                                  ['value'].includes(key),
                                                ),
                                              ),
                                            ),
                                          ),
                                          retryOnFailure: Schema.optionalKey(
                                            Schema.StructWithRest(
                                              Schema.Struct({
                                                value: Schema.optionalKey(Schema.Boolean),
                                              }),
                                              [Schema.Record(Schema.String, Schema.Unknown)],
                                            ).check(
                                              Schema.makeFilter((input) =>
                                                Object.keys(input).every((key) =>
                                                  ['value'].includes(key),
                                                ),
                                              ),
                                            ),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['continueOnFailure', 'retryOnFailure'].includes(key),
                                          ),
                                        ),
                                      ),
                                    ),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      [
                                        'customLogoUrl',
                                        'propertySettings',
                                        'pieceName',
                                        'pieceVersion',
                                        'actionName',
                                        'input',
                                        'errorHandlingOptions',
                                      ].includes(key),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) => ['settings'].includes(key)),
                              ),
                            ),
                          )(input),
                        ),
                      ),
                    Schema.StructWithRest(
                      Schema.Struct({
                        name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                        valid: Schema.Boolean,
                        displayName: Schema.String,
                        skip: Schema.optionalKey(Schema.Boolean),
                        type: Schema.Literal('ROUTER'),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['name', 'valid', 'displayName', 'skip', 'type'].includes(key),
                          ),
                        ),
                      )
                      .check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.StructWithRest(
                              Schema.Struct({
                                settings: Schema.StructWithRest(
                                  Schema.Struct({
                                    customLogoUrl: Schema.optionalKey(Schema.String),
                                    branches: Schema.Array(
                                      Schema.Union([
                                        Schema.StructWithRest(
                                          Schema.Struct({
                                            conditions: Schema.Array(
                                              Schema.Array(
                                                Schema.Union([
                                                  Schema.StructWithRest(
                                                    Schema.Struct({
                                                      firstValue: Schema.String,
                                                      secondValue: Schema.String,
                                                      caseSensitive: Schema.optionalKey(
                                                        Schema.Boolean,
                                                      ),
                                                      operator: Schema.optionalKey(
                                                        Schema.Union([
                                                          Schema.Literal('TEXT_CONTAINS'),
                                                          Schema.Literal('TEXT_DOES_NOT_CONTAIN'),
                                                          Schema.Literal('TEXT_EXACTLY_MATCHES'),
                                                          Schema.Literal(
                                                            'TEXT_DOES_NOT_EXACTLY_MATCH',
                                                          ),
                                                          Schema.Literal('TEXT_START_WITH'),
                                                          Schema.Literal(
                                                            'TEXT_DOES_NOT_START_WITH',
                                                          ),
                                                          Schema.Literal('TEXT_ENDS_WITH'),
                                                          Schema.Literal('TEXT_DOES_NOT_END_WITH'),
                                                          Schema.Literal('LIST_CONTAINS'),
                                                          Schema.Literal('LIST_DOES_NOT_CONTAIN'),
                                                        ]),
                                                      ),
                                                    }),
                                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                                  ).check(
                                                    Schema.makeFilter((input) =>
                                                      Object.keys(input).every((key) =>
                                                        [
                                                          'firstValue',
                                                          'secondValue',
                                                          'caseSensitive',
                                                          'operator',
                                                        ].includes(key),
                                                      ),
                                                    ),
                                                  ),
                                                  Schema.StructWithRest(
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
                                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                                  ).check(
                                                    Schema.makeFilter((input) =>
                                                      Object.keys(input).every((key) =>
                                                        [
                                                          'firstValue',
                                                          'secondValue',
                                                          'operator',
                                                        ].includes(key),
                                                      ),
                                                    ),
                                                  ),
                                                  Schema.StructWithRest(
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
                                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                                  ).check(
                                                    Schema.makeFilter((input) =>
                                                      Object.keys(input).every((key) =>
                                                        [
                                                          'firstValue',
                                                          'secondValue',
                                                          'operator',
                                                        ].includes(key),
                                                      ),
                                                    ),
                                                  ),
                                                  Schema.StructWithRest(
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
                                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                                  ).check(
                                                    Schema.makeFilter((input) =>
                                                      Object.keys(input).every((key) =>
                                                        ['firstValue', 'operator'].includes(key),
                                                      ),
                                                    ),
                                                  ),
                                                ]),
                                              ),
                                            ),
                                            branchType: Schema.Literal('CONDITION'),
                                            branchName: Schema.String,
                                          }),
                                          [Schema.Record(Schema.String, Schema.Unknown)],
                                        ).check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['conditions', 'branchType', 'branchName'].includes(
                                                key,
                                              ),
                                            ),
                                          ),
                                        ),
                                        Schema.StructWithRest(
                                          Schema.Struct({
                                            branchType: Schema.Literal('FALLBACK'),
                                            branchName: Schema.String,
                                          }),
                                          [Schema.Record(Schema.String, Schema.Unknown)],
                                        ).check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['branchType', 'branchName'].includes(key),
                                            ),
                                          ),
                                        ),
                                      ]),
                                    ),
                                    executionType: Schema.Literals([
                                      'EXECUTE_ALL_MATCH',
                                      'EXECUTE_FIRST_MATCH',
                                    ]),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['customLogoUrl', 'branches', 'executionType'].includes(key),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) => ['settings'].includes(key)),
                              ),
                            ),
                          )(input),
                        ),
                      ),
                    Schema.StructWithRest(
                      Schema.Struct({
                        name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                        valid: Schema.Boolean,
                        displayName: Schema.String,
                        skip: Schema.optionalKey(Schema.Boolean),
                        type: Schema.Literal('AI_ROUTER'),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    )
                      .check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['name', 'valid', 'displayName', 'skip', 'type'].includes(key),
                          ),
                        ),
                      )
                      .check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.StructWithRest(
                              Schema.Struct({
                                settings: Schema.StructWithRest(
                                  Schema.Struct({
                                    customLogoUrl: Schema.optionalKey(Schema.String),
                                    text: Schema.String,
                                    question: Schema.String,
                                    branches: Schema.Array(
                                      Schema.Union([
                                        Schema.StructWithRest(
                                          Schema.Struct({
                                            branchType: Schema.Literal('CONDITION'),
                                            branchName: Schema.String,
                                            description: Schema.optionalKey(Schema.String),
                                          }),
                                          [Schema.Record(Schema.String, Schema.Unknown)],
                                        ).check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['branchType', 'branchName', 'description'].includes(
                                                key,
                                              ),
                                            ),
                                          ),
                                        ),
                                        Schema.StructWithRest(
                                          Schema.Struct({
                                            branchType: Schema.Literal('FALLBACK'),
                                            branchName: Schema.String,
                                            description: Schema.optionalKey(Schema.String),
                                          }),
                                          [Schema.Record(Schema.String, Schema.Unknown)],
                                        ).check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['branchType', 'branchName', 'description'].includes(
                                                key,
                                              ),
                                            ),
                                          ),
                                        ),
                                      ]),
                                    ),
                                    matchMode: Schema.optionalKey(
                                      Schema.Literals(['BEST_MATCH', 'ALL_MATCHES']),
                                    ),
                                    minConfidence: Schema.optionalKey(
                                      Schema.Number.check(
                                        Schema.isGreaterThanOrEqualTo(0),
                                        Schema.isLessThanOrEqualTo(1),
                                      ),
                                    ),
                                    model: Schema.optionalKey(Schema.String),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      [
                                        'customLogoUrl',
                                        'text',
                                        'question',
                                        'branches',
                                        'matchMode',
                                        'minConfidence',
                                        'model',
                                      ].includes(key),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) => ['settings'].includes(key)),
                              ),
                            ),
                          )(input),
                        ),
                      ),
                  ]),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'parentStep',
                      'stepLocationRelativeToParent',
                      'branchIndex',
                      'action',
                    ].includes(key),
                  ),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Add Action' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('UPDATE_TRIGGER'),
              request: Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    nextAction: Schema.optionalKey(Schema.Unknown),
                    type: Schema.Literal('EMPTY'),
                    settings: Schema.Unknown,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['name', 'valid', 'displayName', 'nextAction', 'type', 'settings'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    nextAction: Schema.optionalKey(Schema.Unknown),
                    type: Schema.Literal('PIECE_TRIGGER'),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                )
                  .check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['name', 'valid', 'displayName', 'nextAction', 'type'].includes(key),
                      ),
                    ),
                  )
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.StructWithRest(
                          Schema.Struct({
                            settings: Schema.StructWithRest(
                              Schema.Struct({
                                propertySettings: Schema.Record(
                                  Schema.String,
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                                      schema: Schema.optionalKey(Schema.Unknown),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['type', 'schema'].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                                customLogoUrl: Schema.optionalKey(Schema.String),
                                pieceName: Schema.String,
                                pieceVersion: Schema.String.check(
                                  Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                                ),
                                triggerName: Schema.optionalKey(Schema.String),
                                input: Schema.Record(Schema.String, Schema.Unknown),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'propertySettings',
                                    'customLogoUrl',
                                    'pieceName',
                                    'pieceVersion',
                                    'triggerName',
                                    'input',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['settings'].includes(key)),
                          ),
                        ),
                      )(input),
                    ),
                  ),
              ]),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Update Trigger' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('CHANGE_FOLDER'),
              request: Schema.StructWithRest(
                Schema.Struct({
                  folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['folderId'].includes(key)),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Change Folder' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('DUPLICATE_ACTION'),
              request: Schema.StructWithRest(Schema.Struct({ stepName: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['stepName'].includes(key)),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Duplicate Action' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('DELETE_BRANCH'),
              request: Schema.StructWithRest(
                Schema.Struct({ branchIndex: Schema.Number, stepName: Schema.String }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['branchIndex', 'stepName'].includes(key)),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Delete Branch' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('ADD_BRANCH'),
              request: Schema.StructWithRest(
                Schema.Struct({
                  branchIndex: Schema.Number,
                  stepName: Schema.String,
                  conditions: Schema.optionalKey(
                    Schema.Array(
                      Schema.Array(
                        Schema.Union([
                          Schema.StructWithRest(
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
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['firstValue', 'secondValue', 'caseSensitive', 'operator'].includes(
                                  key,
                                ),
                              ),
                            ),
                          ),
                          Schema.StructWithRest(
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
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['firstValue', 'secondValue', 'operator'].includes(key),
                              ),
                            ),
                          ),
                          Schema.StructWithRest(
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
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['firstValue', 'secondValue', 'operator'].includes(key),
                              ),
                            ),
                          ),
                          Schema.StructWithRest(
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
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['firstValue', 'operator'].includes(key),
                              ),
                            ),
                          ),
                        ]),
                      ),
                    ),
                  ),
                  description: Schema.optionalKey(Schema.String),
                  branchName: Schema.String,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['branchIndex', 'stepName', 'conditions', 'description', 'branchName'].includes(
                      key,
                    ),
                  ),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Add Branch' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('DUPLICATE_BRANCH'),
              request: Schema.StructWithRest(
                Schema.Struct({ branchIndex: Schema.Number, stepName: Schema.String }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['branchIndex', 'stepName'].includes(key)),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Duplicate Branch' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('SET_SKIP_ACTION'),
              request: Schema.StructWithRest(
                Schema.Struct({ names: Schema.Array(Schema.String), skip: Schema.Boolean }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['names', 'skip'].includes(key)),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Skip Action' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('UPDATE_METADATA'),
              request: Schema.StructWithRest(
                Schema.Struct({
                  metadata: Schema.optionalKey(
                    Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['metadata'].includes(key)),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Update Metadata' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('MOVE_BRANCH'),
              request: Schema.StructWithRest(
                Schema.Struct({
                  sourceBranchIndex: Schema.Number,
                  targetBranchIndex: Schema.Number,
                  stepName: Schema.String,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['sourceBranchIndex', 'targetBranchIndex', 'stepName'].includes(key),
                  ),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['type', 'request'].includes(key)),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('SAVE_SAMPLE_DATA'),
              request: Schema.StructWithRest(
                Schema.Struct({
                  stepName: Schema.String,
                  payload: Schema.Unknown,
                  type: Schema.Literals(['INPUT', 'OUTPUT']),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['stepName', 'payload', 'type'].includes(key)),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['type', 'request'].includes(key)),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('UPDATE_MINUTES_SAVED'),
              request: Schema.StructWithRest(
                Schema.Struct({
                  timeSavedPerRun: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['timeSavedPerRun'].includes(key)),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Update Minutes Saved' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('UPDATE_OWNER'),
              request: Schema.StructWithRest(Schema.Struct({ ownerId: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['ownerId'].includes(key)),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Update Owner' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('UPDATE_NOTE'),
              request: Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.String,
                  content: Schema.String,
                  ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                  color: Schema.Literals(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                  position: Schema.StructWithRest(
                    Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['x', 'y'].includes(key)),
                    ),
                  ),
                  size: Schema.StructWithRest(
                    Schema.Struct({ width: Schema.Number, height: Schema.Number }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['width', 'height'].includes(key)),
                    ),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['id', 'content', 'ownerId', 'color', 'position', 'size'].includes(key),
                  ),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Update Note' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('DELETE_NOTE'),
              request: Schema.StructWithRest(Schema.Struct({ id: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['id'].includes(key)),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Delete Note' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('ADD_NOTE'),
              request: Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.String,
                  content: Schema.String,
                  color: Schema.Literals(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                  position: Schema.StructWithRest(
                    Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['x', 'y'].includes(key)),
                    ),
                  ),
                  size: Schema.StructWithRest(
                    Schema.Struct({ width: Schema.Number, height: Schema.Number }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['width', 'height'].includes(key)),
                    ),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['id', 'content', 'color', 'position', 'size'].includes(key),
                  ),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Add Note' }),
          Schema.StructWithRest(
            Schema.Struct({
              type: Schema.Literal('UPDATE_SAMPLE_DATA_INFO'),
              request: Schema.StructWithRest(
                Schema.Struct({
                  stepName: Schema.String,
                  sampleDataSettings: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          sampleDataFileId: Schema.optionalKey(Schema.String),
                          sampleDataInputFileId: Schema.optionalKey(Schema.String),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['sampleDataFileId', 'sampleDataInputFileId'].includes(key),
                          ),
                        ),
                      ),
                      Schema.Null,
                    ]),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['stepName', 'sampleDataSettings'].includes(key),
                  ),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type', 'request'].includes(key)),
              ),
            )
            .annotate({ description: 'Update Sample Data Info' }),
        ]),
        reason: Schema.optionalKey(Schema.String),
        project: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              displayName: Schema.String,
              externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['displayName', 'externalId'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['flow', 'flowVersion', 'request', 'reason', 'project'].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type FlowUpdated = Schema.Schema.Type<typeof FlowUpdatedSchema>

export const FlowDeletedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('flow.deleted'),
    data: Schema.StructWithRest(
      Schema.Struct({
        flow: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            externalId: Schema.String,
            created: Schema.String,
            updated: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'externalId', 'created', 'updated'].includes(key),
            ),
          ),
        ),
        flowVersion: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            displayName: Schema.String,
            flowId: Schema.String,
            created: Schema.String,
            updated: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'displayName', 'flowId', 'created', 'updated'].includes(key),
            ),
          ),
        ),
        project: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              displayName: Schema.String,
              externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['displayName', 'externalId'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['flow', 'flowVersion', 'project'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type FlowDeleted = Schema.Schema.Type<typeof FlowDeletedSchema>

export const FlowPublishedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('flow.published'),
    data: Schema.StructWithRest(
      Schema.Struct({
        flow: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            externalId: Schema.String,
            created: Schema.String,
            updated: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'externalId', 'created', 'updated'].includes(key),
            ),
          ),
        ),
        flowVersion: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            displayName: Schema.String,
            flowId: Schema.String,
            created: Schema.String,
            updated: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'displayName', 'flowId', 'created', 'updated'].includes(key),
            ),
          ),
        ),
        project: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              displayName: Schema.String,
              externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['displayName', 'externalId'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['flow', 'flowVersion', 'project'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type FlowPublished = Schema.Schema.Type<typeof FlowPublishedSchema>

export const FlowActivatedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('flow.activated'),
    data: Schema.StructWithRest(
      Schema.Struct({
        flow: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            externalId: Schema.String,
            created: Schema.String,
            updated: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'externalId', 'created', 'updated'].includes(key),
            ),
          ),
        ),
        flowVersion: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            displayName: Schema.String,
            flowId: Schema.String,
            created: Schema.String,
            updated: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'displayName', 'flowId', 'created', 'updated'].includes(key),
            ),
          ),
        ),
        project: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              displayName: Schema.String,
              externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['displayName', 'externalId'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['flow', 'flowVersion', 'project'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type FlowActivated = Schema.Schema.Type<typeof FlowActivatedSchema>

export const FlowDeactivatedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('flow.deactivated'),
    data: Schema.StructWithRest(
      Schema.Struct({
        flow: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            externalId: Schema.String,
            created: Schema.String,
            updated: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'externalId', 'created', 'updated'].includes(key),
            ),
          ),
        ),
        flowVersion: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            displayName: Schema.String,
            flowId: Schema.String,
            created: Schema.String,
            updated: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'displayName', 'flowId', 'created', 'updated'].includes(key),
            ),
          ),
        ),
        project: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              displayName: Schema.String,
              externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['displayName', 'externalId'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['flow', 'flowVersion', 'project'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type FlowDeactivated = Schema.Schema.Type<typeof FlowDeactivatedSchema>

export const ConnectionUpsertedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('connection.upserted'),
    data: Schema.StructWithRest(
      Schema.Struct({
        connection: Schema.StructWithRest(
          Schema.Struct({
            displayName: Schema.String,
            externalId: Schema.String,
            pieceName: Schema.String,
            status: Schema.String,
            type: Schema.String,
            id: Schema.String,
            created: Schema.String,
            updated: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'displayName',
                'externalId',
                'pieceName',
                'status',
                'type',
                'id',
                'created',
                'updated',
              ].includes(key),
            ),
          ),
        ),
        project: Schema.optionalKey(
          Schema.StructWithRest(Schema.Struct({ displayName: Schema.String }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['displayName'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['connection', 'project'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type ConnectionUpserted = Schema.Schema.Type<typeof ConnectionUpsertedSchema>

export const ConnectionDeletedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('connection.deleted'),
    data: Schema.StructWithRest(
      Schema.Struct({
        connection: Schema.StructWithRest(
          Schema.Struct({
            displayName: Schema.String,
            externalId: Schema.String,
            pieceName: Schema.String,
            status: Schema.String,
            type: Schema.String,
            id: Schema.String,
            created: Schema.String,
            updated: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'displayName',
                'externalId',
                'pieceName',
                'status',
                'type',
                'id',
                'created',
                'updated',
              ].includes(key),
            ),
          ),
        ),
        project: Schema.optionalKey(
          Schema.StructWithRest(Schema.Struct({ displayName: Schema.String }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['displayName'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['connection', 'project'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type ConnectionDeleted = Schema.Schema.Type<typeof ConnectionDeletedSchema>

export const FolderCreatedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('folder.created'),
    data: Schema.StructWithRest(
      Schema.Struct({
        folder: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            displayName: Schema.String,
            created: Schema.String,
            updated: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'displayName', 'created', 'updated'].includes(key),
            ),
          ),
        ),
        project: Schema.optionalKey(
          Schema.StructWithRest(Schema.Struct({ displayName: Schema.String }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['displayName'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['folder', 'project'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type FolderCreated = Schema.Schema.Type<typeof FolderCreatedSchema>

export const FolderUpdatedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('folder.updated'),
    data: Schema.StructWithRest(
      Schema.Struct({
        folder: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            displayName: Schema.String,
            created: Schema.String,
            updated: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'displayName', 'created', 'updated'].includes(key),
            ),
          ),
        ),
        project: Schema.optionalKey(
          Schema.StructWithRest(Schema.Struct({ displayName: Schema.String }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['displayName'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['folder', 'project'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type FolderUpdated = Schema.Schema.Type<typeof FolderUpdatedSchema>

export const FolderDeletedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('folder.deleted'),
    data: Schema.StructWithRest(
      Schema.Struct({
        folder: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            displayName: Schema.String,
            created: Schema.String,
            updated: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'displayName', 'created', 'updated'].includes(key),
            ),
          ),
        ),
        project: Schema.optionalKey(
          Schema.StructWithRest(Schema.Struct({ displayName: Schema.String }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['displayName'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['folder', 'project'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type FolderDeleted = Schema.Schema.Type<typeof FolderDeletedSchema>

export const FlowRunStartedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('flow.run.started'),
    data: Schema.StructWithRest(
      Schema.Struct({
        flowRun: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            startTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            finishTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            duration: Schema.optionalKey(Schema.Number),
            triggeredBy: Schema.optionalKey(Schema.String),
            environment: Schema.String,
            flowId: Schema.String,
            flowVersionId: Schema.String,
            stepNameToTest: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            flowDisplayName: Schema.optionalKey(Schema.String),
            status: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'startTime',
                'finishTime',
                'duration',
                'triggeredBy',
                'environment',
                'flowId',
                'flowVersionId',
                'stepNameToTest',
                'flowDisplayName',
                'status',
              ].includes(key),
            ),
          ),
        ),
        project: Schema.optionalKey(
          Schema.StructWithRest(Schema.Struct({ displayName: Schema.String }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['displayName'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['flowRun', 'project'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type FlowRunStarted = Schema.Schema.Type<typeof FlowRunStartedSchema>

export const FlowRunFinishedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('flow.run.finished'),
    data: Schema.StructWithRest(
      Schema.Struct({
        flowRun: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            startTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            finishTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            duration: Schema.optionalKey(Schema.Number),
            triggeredBy: Schema.optionalKey(Schema.String),
            environment: Schema.String,
            flowId: Schema.String,
            flowVersionId: Schema.String,
            stepNameToTest: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            flowDisplayName: Schema.optionalKey(Schema.String),
            status: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'startTime',
                'finishTime',
                'duration',
                'triggeredBy',
                'environment',
                'flowId',
                'flowVersionId',
                'stepNameToTest',
                'flowDisplayName',
                'status',
              ].includes(key),
            ),
          ),
        ),
        project: Schema.optionalKey(
          Schema.StructWithRest(Schema.Struct({ displayName: Schema.String }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['displayName'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['flowRun', 'project'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type FlowRunFinished = Schema.Schema.Type<typeof FlowRunFinishedSchema>

export const FlowRunRetriedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('flow.run.retried'),
    data: Schema.StructWithRest(
      Schema.Struct({
        flowRun: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            startTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            finishTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            duration: Schema.optionalKey(Schema.Number),
            triggeredBy: Schema.optionalKey(Schema.String),
            environment: Schema.String,
            flowId: Schema.String,
            flowVersionId: Schema.String,
            stepNameToTest: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            flowDisplayName: Schema.optionalKey(Schema.String),
            status: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'startTime',
                'finishTime',
                'duration',
                'triggeredBy',
                'environment',
                'flowId',
                'flowVersionId',
                'stepNameToTest',
                'flowDisplayName',
                'status',
              ].includes(key),
            ),
          ),
        ),
        project: Schema.optionalKey(
          Schema.StructWithRest(Schema.Struct({ displayName: Schema.String }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['displayName'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['flowRun', 'project'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type FlowRunRetried = Schema.Schema.Type<typeof FlowRunRetriedSchema>

export const UserSignedUpSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('user.signed.up'),
    data: Schema.StructWithRest(
      Schema.Struct({
        source: Schema.optionalKey(
          Schema.Union([
            Schema.Literal('credentials'),
            Schema.Literal('sso'),
            Schema.Literal('managed'),
          ]),
        ),
        method: Schema.optionalKey(Schema.Literals(['EMAIL', 'GOOGLE', 'SAML', 'JWT'])),
        user: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              email: Schema.String,
              id: Schema.String,
              firstName: Schema.String,
              lastName: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['email', 'id', 'firstName', 'lastName'].includes(key),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['source', 'method', 'user'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type UserSignedUp = Schema.Schema.Type<typeof UserSignedUpSchema>

export const UserSignedInSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('user.signed.in'),
    data: Schema.StructWithRest(
      Schema.Struct({
        user: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              email: Schema.String,
              id: Schema.String,
              firstName: Schema.String,
              lastName: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['email', 'id', 'firstName', 'lastName'].includes(key),
              ),
            ),
          ),
        ),
        method: Schema.optionalKey(Schema.Literals(['EMAIL', 'GOOGLE', 'SAML', 'JWT'])),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['user', 'method'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type UserSignedIn = Schema.Schema.Type<typeof UserSignedInSchema>

export const UserPasswordResetSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('user.password.reset'),
    data: Schema.StructWithRest(
      Schema.Struct({
        user: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              email: Schema.String,
              id: Schema.String,
              firstName: Schema.String,
              lastName: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['email', 'id', 'firstName', 'lastName'].includes(key),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['user'].includes(key))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type UserPasswordReset = Schema.Schema.Type<typeof UserPasswordResetSchema>

export const UserInvitationSentSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('user.invitation.sent'),
    data: Schema.StructWithRest(
      Schema.Struct({
        invitation: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            email: Schema.String,
            type: Schema.Literals(['PLATFORM', 'PROJECT']),
            platformRole: Schema.optionalKey(
              Schema.Union([Schema.Literals(['ADMIN', 'MEMBER', 'OPERATOR']), Schema.Null]),
            ),
            projectId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'email', 'type', 'platformRole', 'projectId'].includes(key),
            ),
          ),
        ),
        projectRole: Schema.optionalKey(
          Schema.Union([
            Schema.StructWithRest(Schema.Struct({ id: Schema.String, name: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['id', 'name'].includes(key)),
              ),
            ),
            Schema.Null,
          ]),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['invitation', 'projectRole'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type UserInvitationSent = Schema.Schema.Type<typeof UserInvitationSentSchema>

export const UserInvitationAcceptedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('user.invitation.accepted'),
    data: Schema.StructWithRest(
      Schema.Struct({
        invitation: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            email: Schema.String,
            type: Schema.Literals(['PLATFORM', 'PROJECT']),
            platformRole: Schema.optionalKey(
              Schema.Union([Schema.Literals(['ADMIN', 'MEMBER', 'OPERATOR']), Schema.Null]),
            ),
            projectId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'email', 'type', 'platformRole', 'projectId'].includes(key),
            ),
          ),
        ),
        projectRole: Schema.optionalKey(
          Schema.Union([
            Schema.StructWithRest(Schema.Struct({ id: Schema.String, name: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['id', 'name'].includes(key)),
              ),
            ),
            Schema.Null,
          ]),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['invitation', 'projectRole'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type UserInvitationAccepted = Schema.Schema.Type<typeof UserInvitationAcceptedSchema>

export const UserInvitationDeletedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('user.invitation.deleted'),
    data: Schema.StructWithRest(
      Schema.Struct({
        invitation: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            email: Schema.String,
            type: Schema.Literals(['PLATFORM', 'PROJECT']),
            platformRole: Schema.optionalKey(
              Schema.Union([Schema.Literals(['ADMIN', 'MEMBER', 'OPERATOR']), Schema.Null]),
            ),
            projectId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'email', 'type', 'platformRole', 'projectId'].includes(key),
            ),
          ),
        ),
        projectRole: Schema.optionalKey(
          Schema.Union([
            Schema.StructWithRest(Schema.Struct({ id: Schema.String, name: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['id', 'name'].includes(key)),
              ),
            ),
            Schema.Null,
          ]),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['invitation', 'projectRole'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type UserInvitationDeleted = Schema.Schema.Type<typeof UserInvitationDeletedSchema>

export const UserEmailVerifiedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('user.email.verified'),
    data: Schema.StructWithRest(
      Schema.Struct({
        user: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              email: Schema.String,
              id: Schema.String,
              firstName: Schema.String,
              lastName: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['email', 'id', 'firstName', 'lastName'].includes(key),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['user'].includes(key))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type UserEmailVerified = Schema.Schema.Type<typeof UserEmailVerifiedSchema>

export const SigningKeyCreatedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Union([Schema.Literal('signing.key.created')]),
    data: Schema.StructWithRest(
      Schema.Struct({
        signingKey: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            created: Schema.String,
            updated: Schema.String,
            displayName: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'created', 'updated', 'displayName'].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['signingKey'].includes(key))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type SigningKeyCreated = Schema.Schema.Type<typeof SigningKeyCreatedSchema>

export const ProjectRoleCreatedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Union([
      Schema.Literal('project.role.created'),
      Schema.Literal('project.role.updated'),
      Schema.Literal('project.role.deleted'),
    ]),
    data: Schema.StructWithRest(
      Schema.Struct({
        projectRole: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            created: Schema.String,
            updated: Schema.String,
            name: Schema.String,
            permissions: Schema.Array(Schema.String),
            platformId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'created', 'updated', 'name', 'permissions', 'platformId'].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['projectRole'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type ProjectRoleCreated = Schema.Schema.Type<typeof ProjectRoleCreatedSchema>

export const ProjectReleaseCreatedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('project.release.created'),
    data: Schema.StructWithRest(
      Schema.Struct({
        release: Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String,
            description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            type: Schema.String,
            projectId: Schema.String,
            importedByUser: Schema.optionalKey(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.String,
                  email: Schema.String,
                  firstName: Schema.String,
                  status: Schema.String,
                  externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                  platformId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                  platformRole: Schema.String,
                  lastName: Schema.String,
                  created: Schema.String,
                  updated: Schema.String,
                  lastActiveDate: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                  imageUrl: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'id',
                      'email',
                      'firstName',
                      'status',
                      'externalId',
                      'platformId',
                      'platformRole',
                      'lastName',
                      'created',
                      'updated',
                      'lastActiveDate',
                      'imageUrl',
                    ].includes(key),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['name', 'description', 'type', 'projectId', 'importedByUser'].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['release'].includes(key))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type ProjectReleaseCreated = Schema.Schema.Type<typeof ProjectReleaseCreatedSchema>

export const TemplateSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    name: Schema.String,
    type: Schema.Literals(['OFFICIAL', 'SHARED', 'CUSTOM']),
    summary: Schema.String,
    description: Schema.String,
    tags: Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          title: Schema.String,
          color: Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/)),
          icon: Schema.optionalKey(Schema.String),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['title', 'color', 'icon'].includes(key)),
        ),
      ),
    ),
    blogUrl: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    metadata: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
    author: Schema.String,
    categories: Schema.Array(Schema.String),
    pieces: Schema.Array(Schema.String),
    platformId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    flows: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            displayName: Schema.String,
            trigger: Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: Schema.Boolean,
                  displayName: Schema.String,
                  nextAction: Schema.optionalKey(Schema.Unknown),
                  lastUpdatedDate: Schema.String,
                  type: Schema.Literal('PIECE_TRIGGER'),
                  settings: Schema.StructWithRest(
                    Schema.Struct({
                      sampleData: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            sampleDataFileId: Schema.optionalKey(Schema.String),
                            sampleDataInputFileId: Schema.optionalKey(Schema.String),
                            lastTestDate: Schema.optionalKey(Schema.String),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'sampleDataFileId',
                                'sampleDataInputFileId',
                                'lastTestDate',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      propertySettings: Schema.Record(
                        Schema.String,
                        Schema.StructWithRest(
                          Schema.Struct({
                            type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                            schema: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['type', 'schema'].includes(key)),
                          ),
                        ),
                      ),
                      customLogoUrl: Schema.optionalKey(Schema.String),
                      pieceName: Schema.String,
                      pieceVersion: Schema.String.check(
                        Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                      ),
                      triggerName: Schema.optionalKey(Schema.String),
                      input: Schema.Record(Schema.String, Schema.Unknown),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'sampleData',
                          'propertySettings',
                          'customLogoUrl',
                          'pieceName',
                          'pieceVersion',
                          'triggerName',
                          'input',
                        ].includes(key),
                      ),
                    ),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'name',
                      'valid',
                      'displayName',
                      'nextAction',
                      'lastUpdatedDate',
                      'type',
                      'settings',
                    ].includes(key),
                  ),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: Schema.Boolean,
                  displayName: Schema.String,
                  nextAction: Schema.optionalKey(Schema.Unknown),
                  lastUpdatedDate: Schema.String,
                  type: Schema.Literal('EMPTY'),
                  settings: Schema.Unknown,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'name',
                      'valid',
                      'displayName',
                      'nextAction',
                      'lastUpdatedDate',
                      'type',
                      'settings',
                    ].includes(key),
                  ),
                ),
              ),
            ]),
            valid: Schema.Boolean,
            schemaVersion: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            description: Schema.optionalKey(Schema.String),
            notes: Schema.optionalKey(
              Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.String,
                    content: Schema.String,
                    ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                    color: Schema.Literals(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                    position: Schema.StructWithRest(
                      Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['x', 'y'].includes(key)),
                      ),
                    ),
                    size: Schema.StructWithRest(
                      Schema.Struct({ width: Schema.Number, height: Schema.Number }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['width', 'height'].includes(key)),
                      ),
                    ),
                    createdAt: Schema.String,
                    updatedAt: Schema.String,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'id',
                        'content',
                        'ownerId',
                        'color',
                        'position',
                        'size',
                        'createdAt',
                        'updatedAt',
                      ].includes(key),
                    ),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['displayName', 'trigger', 'valid', 'schemaVersion', 'description', 'notes'].includes(
                key,
              ),
            ),
          ),
        ),
      ),
    ),
    tables: Schema.optionalKey(
      Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            name: Schema.String,
            externalId: Schema.String,
            fields: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  name: Schema.String,
                  type: Schema.String,
                  data: Schema.optionalKey(
                    Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          options: Schema.Array(
                            Schema.StructWithRest(Schema.Struct({ value: Schema.String }), [
                              Schema.Record(Schema.String, Schema.Unknown),
                            ]).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) => ['value'].includes(key)),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['options'].includes(key)),
                        ),
                      ),
                      Schema.Null,
                    ]),
                  ),
                  externalId: Schema.String,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['name', 'type', 'data', 'externalId'].includes(key),
                  ),
                ),
              ),
            ),
            status: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            trigger: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            data: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('CSV'),
                    rows: Schema.Array(
                      Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({ fieldId: Schema.String, value: Schema.String }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['fieldId', 'value'].includes(key)),
                          ),
                        ),
                      ),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['type', 'rows'].includes(key)),
                  ),
                ),
                Schema.Null,
              ]),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['name', 'externalId', 'fields', 'status', 'trigger', 'data'].includes(key),
            ),
          ),
        ),
      ),
    ),
    status: Schema.Literals(['PUBLISHED', 'ARCHIVED']),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'name',
        'type',
        'summary',
        'description',
        'tags',
        'blogUrl',
        'metadata',
        'author',
        'categories',
        'pieces',
        'platformId',
        'flows',
        'tables',
        'status',
      ].includes(key),
    ),
  ),
)

export type Template = Schema.Schema.Type<typeof TemplateSchema>

export const FolderSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    projectId: Schema.String,
    displayName: Schema.String,
    displayOrder: Schema.Number,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'created', 'updated', 'projectId', 'displayName', 'displayOrder'].includes(key),
    ),
  ),
)

export type Folder = Schema.Schema.Type<typeof FolderSchema>

export const UserInvitationSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    email: Schema.String,
    status: Schema.Literals(['PENDING', 'ACCEPTED']),
    type: Schema.Literals(['PLATFORM', 'PROJECT']),
    platformId: Schema.String,
    platformRole: Schema.optionalKey(
      Schema.Union([Schema.Literals(['ADMIN', 'MEMBER', 'OPERATOR']), Schema.Null]),
    ),
    projectId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    projectRoleId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    projectRole: Schema.optionalKey(
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            created: Schema.String,
            updated: Schema.String,
            name: Schema.String,
            permissions: Schema.Array(Schema.String),
            platformId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            type: Schema.String,
            userCount: Schema.optionalKey(Schema.Number),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'created',
                'updated',
                'name',
                'permissions',
                'platformId',
                'type',
                'userCount',
              ].includes(key),
            ),
          ),
        ),
        Schema.Null,
      ]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'email',
        'status',
        'type',
        'platformId',
        'platformRole',
        'projectId',
        'projectRoleId',
        'projectRole',
      ].includes(key),
    ),
  ),
)

export type UserInvitation = Schema.Schema.Type<typeof UserInvitationSchema>

export const ProjectMemberSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
    userId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
    projectId: Schema.String,
    projectRoleId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'created', 'updated', 'platformId', 'userId', 'projectId', 'projectRoleId'].includes(
        key,
      ),
    ),
  ),
)

export type ProjectMember = Schema.Schema.Type<typeof ProjectMemberSchema>

export const ProjectSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    ownerId: Schema.String,
    displayName: Schema.String,
    platformId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
    maxConcurrentJobs: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
    type: Schema.Literals(['TEAM', 'PERSONAL']),
    icon: Schema.StructWithRest(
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
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['color'].includes(key))),
    ),
    externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    releasesEnabled: Schema.Boolean,
    metadata: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
    poolId: Schema.optionalKey(
      Schema.Union([Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)), Schema.Null]),
    ),
    plan: Schema.StructWithRest(
      Schema.Struct({
        id: Schema.String,
        created: Schema.String,
        updated: Schema.String,
        projectId: Schema.String,
        locked: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        name: Schema.String,
        piecesFilterType: Schema.Literals(['NONE', 'ALLOWED']),
        pieces: Schema.Array(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'created',
            'updated',
            'projectId',
            'locked',
            'name',
            'piecesFilterType',
            'pieces',
          ].includes(key),
        ),
      ),
    ),
    analytics: Schema.StructWithRest(
      Schema.Struct({
        totalUsers: Schema.Number,
        activeUsers: Schema.Number,
        totalFlows: Schema.Number,
        activeFlows: Schema.Number,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['totalUsers', 'activeUsers', 'totalFlows', 'activeFlows'].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'ownerId',
        'displayName',
        'platformId',
        'maxConcurrentJobs',
        'type',
        'icon',
        'externalId',
        'releasesEnabled',
        'metadata',
        'poolId',
        'plan',
        'analytics',
      ].includes(key),
    ),
  ),
)

export type Project = Schema.Schema.Type<typeof ProjectSchema>

export const FlowSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    projectId: Schema.String,
    externalId: Schema.String,
    ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    status: Schema.Literals(['ENABLED', 'DISABLED']),
    publishedVersionId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    metadata: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
    operationStatus: Schema.Literals(['NONE', 'DELETING', 'ENABLING', 'DISABLING']),
    timeSavedPerRun: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
    templateId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'projectId',
        'externalId',
        'ownerId',
        'folderId',
        'status',
        'publishedVersionId',
        'metadata',
        'operationStatus',
        'timeSavedPerRun',
        'templateId',
      ].includes(key),
    ),
  ),
)

export type Flow = Schema.Schema.Type<typeof FlowSchema>

export const FlowRunSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    projectId: Schema.String,
    flowId: Schema.String,
    parentRunId: Schema.optionalKey(Schema.String),
    failParentOnFailure: Schema.Boolean,
    triggeredBy: Schema.optionalKey(Schema.String),
    tags: Schema.optionalKey(Schema.Array(Schema.String)),
    flowVersionId: Schema.String,
    flowVersion: Schema.optionalKey(
      Schema.StructWithRest(Schema.Struct({ displayName: Schema.optionalKey(Schema.String) }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['displayName'].includes(key)),
        ),
      ),
    ),
    logsFileId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    status: Schema.Literals([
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
    startTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    finishTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    environment: Schema.Literals(['PRODUCTION', 'TESTING']),
    steps: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
    failedStep: Schema.optionalKey(
      Schema.StructWithRest(Schema.Struct({ name: Schema.String, displayName: Schema.String }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ]).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['name', 'displayName'].includes(key)),
        ),
      ),
    ),
    stepNameToTest: Schema.optionalKey(Schema.String),
    archivedAt: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    stepsCount: Schema.optionalKey(Schema.Number),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'projectId',
        'flowId',
        'parentRunId',
        'failParentOnFailure',
        'triggeredBy',
        'tags',
        'flowVersionId',
        'flowVersion',
        'logsFileId',
        'status',
        'startTime',
        'finishTime',
        'environment',
        'steps',
        'failedStep',
        'stepNameToTest',
        'archivedAt',
        'stepsCount',
      ].includes(key),
    ),
  ),
)

export type FlowRun = Schema.Schema.Type<typeof FlowRunSchema>

export const PieceSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(Schema.String),
    name: Schema.String,
    displayName: Schema.String,
    logoUrl: Schema.String,
    description: Schema.String,
    authors: Schema.Array(Schema.String),
    platformId: Schema.optionalKey(Schema.String),
    directoryPath: Schema.optionalKey(Schema.String),
    auth: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              username: Schema.StructWithRest(
                Schema.Struct({
                  displayName: Schema.String,
                  description: Schema.optionalKey(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['displayName', 'description'].includes(key)),
                ),
              ),
              password: Schema.StructWithRest(
                Schema.Struct({
                  displayName: Schema.String,
                  description: Schema.optionalKey(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['displayName', 'description'].includes(key)),
                ),
              ),
              type: Schema.Literal('BASIC_AUTH'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'displayName',
                  'description',
                  'username',
                  'password',
                  'type',
                  'required',
                  'defaultValue',
                ].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              props: Schema.Record(
                Schema.String,
                Schema.Union([
                  Schema.StructWithRest(
                    Schema.Struct({
                      displayName: Schema.String,
                      description: Schema.optionalKey(Schema.String),
                      type: Schema.Literal('SHORT_TEXT'),
                      required: Schema.Boolean,
                      defaultValue: Schema.optionalKey(Schema.Unknown),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                          key,
                        ),
                      ),
                    ),
                  ),
                  Schema.StructWithRest(
                    Schema.Struct({
                      displayName: Schema.String,
                      description: Schema.optionalKey(Schema.String),
                      type: Schema.Literal('LONG_TEXT'),
                      required: Schema.Boolean,
                      defaultValue: Schema.optionalKey(Schema.Unknown),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                          key,
                        ),
                      ),
                    ),
                  ),
                  Schema.StructWithRest(
                    Schema.Struct({
                      displayName: Schema.String,
                      description: Schema.optionalKey(Schema.String),
                      type: Schema.Literal('NUMBER'),
                      required: Schema.Boolean,
                      defaultValue: Schema.optionalKey(Schema.Unknown),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                          key,
                        ),
                      ),
                    ),
                  ),
                  Schema.StructWithRest(
                    Schema.Struct({
                      displayName: Schema.String,
                      description: Schema.optionalKey(Schema.String),
                      type: Schema.Literal('CHECKBOX'),
                      required: Schema.Boolean,
                      defaultValue: Schema.optionalKey(Schema.Unknown),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                          key,
                        ),
                      ),
                    ),
                  ),
                  Schema.StructWithRest(
                    Schema.Struct({
                      displayName: Schema.String,
                      description: Schema.optionalKey(Schema.String),
                      options: Schema.StructWithRest(
                        Schema.Struct({
                          disabled: Schema.optionalKey(Schema.Boolean),
                          placeholder: Schema.optionalKey(Schema.String),
                          options: Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) => ['label', 'value'].includes(key)),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['disabled', 'placeholder', 'options'].includes(key),
                          ),
                        ),
                      ),
                      type: Schema.Literal('STATIC_DROPDOWN'),
                      required: Schema.Boolean,
                      defaultValue: Schema.optionalKey(Schema.Unknown),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'displayName',
                          'description',
                          'options',
                          'type',
                          'required',
                          'defaultValue',
                        ].includes(key),
                      ),
                    ),
                  ),
                ]),
              ),
              type: Schema.Literal('CUSTOM_AUTH'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'displayName',
                  'description',
                  'props',
                  'type',
                  'required',
                  'defaultValue',
                ].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              props: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        displayName: Schema.String,
                        description: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('SHORT_TEXT'),
                        required: Schema.Boolean,
                        defaultValue: Schema.optionalKey(Schema.Unknown),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'displayName',
                            'description',
                            'type',
                            'required',
                            'defaultValue',
                          ].includes(key),
                        ),
                      ),
                    ),
                    Schema.StructWithRest(
                      Schema.Struct({
                        displayName: Schema.String,
                        description: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('SECRET_TEXT'),
                        required: Schema.Boolean,
                        defaultValue: Schema.optionalKey(Schema.Unknown),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'displayName',
                            'description',
                            'type',
                            'required',
                            'defaultValue',
                          ].includes(key),
                        ),
                      ),
                    ),
                    Schema.StructWithRest(
                      Schema.Struct({
                        displayName: Schema.String,
                        description: Schema.optionalKey(Schema.String),
                        options: Schema.StructWithRest(
                          Schema.Struct({
                            disabled: Schema.optionalKey(Schema.Boolean),
                            placeholder: Schema.optionalKey(Schema.String),
                            options: Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['label', 'value'].includes(key),
                                  ),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['disabled', 'placeholder', 'options'].includes(key),
                            ),
                          ),
                        ),
                        type: Schema.Literal('STATIC_DROPDOWN'),
                        required: Schema.Boolean,
                        defaultValue: Schema.optionalKey(Schema.Unknown),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'displayName',
                            'description',
                            'options',
                            'type',
                            'required',
                            'defaultValue',
                          ].includes(key),
                        ),
                      ),
                    ),
                  ]),
                ),
              ),
              authUrl: Schema.String,
              tokenUrl: Schema.String,
              scope: Schema.Array(Schema.String),
              prompt: Schema.optionalKey(
                Schema.Union([
                  Schema.Literal('none'),
                  Schema.Literal('consent'),
                  Schema.Literal('login'),
                  Schema.Literal('omit'),
                ]),
              ),
              pkce: Schema.optionalKey(Schema.Boolean),
              pkceMethod: Schema.optionalKey(
                Schema.Union([Schema.Literal('plain'), Schema.Literal('S256')]),
              ),
              authorizationMethod: Schema.optionalKey(Schema.Literals(['HEADER', 'BODY'])),
              grantType: Schema.optionalKey(
                Schema.Union([
                  Schema.Literals(['authorization_code', 'client_credentials']),
                  Schema.Literal('both_client_credentials_and_authorization_code'),
                ]),
              ),
              extra: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
              type: Schema.Literal('OAUTH2'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'displayName',
                  'description',
                  'props',
                  'authUrl',
                  'tokenUrl',
                  'scope',
                  'prompt',
                  'pkce',
                  'pkceMethod',
                  'authorizationMethod',
                  'grantType',
                  'extra',
                  'type',
                  'required',
                  'defaultValue',
                ].includes(key),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              displayName: Schema.String,
              description: Schema.optionalKey(Schema.String),
              type: Schema.Literal('SECRET_TEXT'),
              required: Schema.Boolean,
              defaultValue: Schema.optionalKey(Schema.Unknown),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(key),
              ),
            ),
          ),
        ]),
        Schema.Array(
          Schema.Union([
            Schema.StructWithRest(
              Schema.Struct({
                displayName: Schema.String,
                description: Schema.optionalKey(Schema.String),
                username: Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['displayName', 'description'].includes(key)),
                  ),
                ),
                password: Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['displayName', 'description'].includes(key)),
                  ),
                ),
                type: Schema.Literal('BASIC_AUTH'),
                required: Schema.Boolean,
                defaultValue: Schema.optionalKey(Schema.Unknown),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'displayName',
                    'description',
                    'username',
                    'password',
                    'type',
                    'required',
                    'defaultValue',
                  ].includes(key),
                ),
              ),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                displayName: Schema.String,
                description: Schema.optionalKey(Schema.String),
                props: Schema.Record(
                  Schema.String,
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        displayName: Schema.String,
                        description: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('SHORT_TEXT'),
                        required: Schema.Boolean,
                        defaultValue: Schema.optionalKey(Schema.Unknown),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'displayName',
                            'description',
                            'type',
                            'required',
                            'defaultValue',
                          ].includes(key),
                        ),
                      ),
                    ),
                    Schema.StructWithRest(
                      Schema.Struct({
                        displayName: Schema.String,
                        description: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('LONG_TEXT'),
                        required: Schema.Boolean,
                        defaultValue: Schema.optionalKey(Schema.Unknown),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'displayName',
                            'description',
                            'type',
                            'required',
                            'defaultValue',
                          ].includes(key),
                        ),
                      ),
                    ),
                    Schema.StructWithRest(
                      Schema.Struct({
                        displayName: Schema.String,
                        description: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('NUMBER'),
                        required: Schema.Boolean,
                        defaultValue: Schema.optionalKey(Schema.Unknown),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'displayName',
                            'description',
                            'type',
                            'required',
                            'defaultValue',
                          ].includes(key),
                        ),
                      ),
                    ),
                    Schema.StructWithRest(
                      Schema.Struct({
                        displayName: Schema.String,
                        description: Schema.optionalKey(Schema.String),
                        type: Schema.Literal('CHECKBOX'),
                        required: Schema.Boolean,
                        defaultValue: Schema.optionalKey(Schema.Unknown),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'displayName',
                            'description',
                            'type',
                            'required',
                            'defaultValue',
                          ].includes(key),
                        ),
                      ),
                    ),
                    Schema.StructWithRest(
                      Schema.Struct({
                        displayName: Schema.String,
                        description: Schema.optionalKey(Schema.String),
                        options: Schema.StructWithRest(
                          Schema.Struct({
                            disabled: Schema.optionalKey(Schema.Boolean),
                            placeholder: Schema.optionalKey(Schema.String),
                            options: Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['label', 'value'].includes(key),
                                  ),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['disabled', 'placeholder', 'options'].includes(key),
                            ),
                          ),
                        ),
                        type: Schema.Literal('STATIC_DROPDOWN'),
                        required: Schema.Boolean,
                        defaultValue: Schema.optionalKey(Schema.Unknown),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'displayName',
                            'description',
                            'options',
                            'type',
                            'required',
                            'defaultValue',
                          ].includes(key),
                        ),
                      ),
                    ),
                  ]),
                ),
                type: Schema.Literal('CUSTOM_AUTH'),
                required: Schema.Boolean,
                defaultValue: Schema.optionalKey(Schema.Unknown),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'displayName',
                    'description',
                    'props',
                    'type',
                    'required',
                    'defaultValue',
                  ].includes(key),
                ),
              ),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                displayName: Schema.String,
                description: Schema.optionalKey(Schema.String),
                props: Schema.optionalKey(
                  Schema.Record(
                    Schema.String,
                    Schema.Union([
                      Schema.StructWithRest(
                        Schema.Struct({
                          displayName: Schema.String,
                          description: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('SHORT_TEXT'),
                          required: Schema.Boolean,
                          defaultValue: Schema.optionalKey(Schema.Unknown),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'displayName',
                              'description',
                              'type',
                              'required',
                              'defaultValue',
                            ].includes(key),
                          ),
                        ),
                      ),
                      Schema.StructWithRest(
                        Schema.Struct({
                          displayName: Schema.String,
                          description: Schema.optionalKey(Schema.String),
                          type: Schema.Literal('SECRET_TEXT'),
                          required: Schema.Boolean,
                          defaultValue: Schema.optionalKey(Schema.Unknown),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'displayName',
                              'description',
                              'type',
                              'required',
                              'defaultValue',
                            ].includes(key),
                          ),
                        ),
                      ),
                      Schema.StructWithRest(
                        Schema.Struct({
                          displayName: Schema.String,
                          description: Schema.optionalKey(Schema.String),
                          options: Schema.StructWithRest(
                            Schema.Struct({
                              disabled: Schema.optionalKey(Schema.Boolean),
                              placeholder: Schema.optionalKey(Schema.String),
                              options: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['label', 'value'].includes(key),
                                    ),
                                  ),
                                ),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['disabled', 'placeholder', 'options'].includes(key),
                              ),
                            ),
                          ),
                          type: Schema.Literal('STATIC_DROPDOWN'),
                          required: Schema.Boolean,
                          defaultValue: Schema.optionalKey(Schema.Unknown),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'displayName',
                              'description',
                              'options',
                              'type',
                              'required',
                              'defaultValue',
                            ].includes(key),
                          ),
                        ),
                      ),
                    ]),
                  ),
                ),
                authUrl: Schema.String,
                tokenUrl: Schema.String,
                scope: Schema.Array(Schema.String),
                prompt: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literal('none'),
                    Schema.Literal('consent'),
                    Schema.Literal('login'),
                    Schema.Literal('omit'),
                  ]),
                ),
                pkce: Schema.optionalKey(Schema.Boolean),
                pkceMethod: Schema.optionalKey(
                  Schema.Union([Schema.Literal('plain'), Schema.Literal('S256')]),
                ),
                authorizationMethod: Schema.optionalKey(Schema.Literals(['HEADER', 'BODY'])),
                grantType: Schema.optionalKey(
                  Schema.Union([
                    Schema.Literals(['authorization_code', 'client_credentials']),
                    Schema.Literal('both_client_credentials_and_authorization_code'),
                  ]),
                ),
                extra: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                type: Schema.Literal('OAUTH2'),
                required: Schema.Boolean,
                defaultValue: Schema.optionalKey(Schema.Unknown),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'displayName',
                    'description',
                    'props',
                    'authUrl',
                    'tokenUrl',
                    'scope',
                    'prompt',
                    'pkce',
                    'pkceMethod',
                    'authorizationMethod',
                    'grantType',
                    'extra',
                    'type',
                    'required',
                    'defaultValue',
                  ].includes(key),
                ),
              ),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                displayName: Schema.String,
                description: Schema.optionalKey(Schema.String),
                type: Schema.Literal('SECRET_TEXT'),
                required: Schema.Boolean,
                defaultValue: Schema.optionalKey(Schema.Unknown),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(key),
                ),
              ),
            ),
          ]),
        ),
      ]),
    ),
    version: Schema.String,
    categories: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'ARTIFICIAL_INTELLIGENCE',
          'COMMUNICATION',
          'COMMERCE',
          'CORE',
          'UNIVERSAL_AI',
          'FLOW_CONTROL',
          'BUSINESS_INTELLIGENCE',
          'ACCOUNTING',
          'PRODUCTIVITY',
          'CONTENT_AND_FILES',
          'DEVELOPER_TOOLS',
          'CUSTOMER_SUPPORT',
          'FORMS_AND_SURVEYS',
          'HUMAN_RESOURCES',
          'PAYMENT_PROCESSING',
          'MARKETING',
          'SALES_AND_CRM',
        ]),
      ),
    ),
    minimumSupportedRelease: Schema.optionalKey(Schema.String),
    maximumSupportedRelease: Schema.optionalKey(Schema.String),
    i18n: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.String)),
    ),
    actions: Schema.Record(
      Schema.String,
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.String,
          displayName: Schema.String,
          description: Schema.String,
          props: Schema.Record(
            Schema.String,
            Schema.Union([
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('SHORT_TEXT'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('LONG_TEXT'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('MARKDOWN'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('CHECKBOX'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    options: Schema.StructWithRest(
                      Schema.Struct({
                        disabled: Schema.optionalKey(Schema.Boolean),
                        placeholder: Schema.optionalKey(Schema.String),
                        options: Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['label', 'value'].includes(key)),
                            ),
                          ),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['disabled', 'placeholder', 'options'].includes(key),
                        ),
                      ),
                    ),
                    type: Schema.Literal('STATIC_DROPDOWN'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'displayName',
                        'description',
                        'options',
                        'type',
                        'required',
                        'defaultValue',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    options: Schema.StructWithRest(
                      Schema.Struct({
                        disabled: Schema.optionalKey(Schema.Boolean),
                        placeholder: Schema.optionalKey(Schema.String),
                        options: Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['label', 'value'].includes(key)),
                            ),
                          ),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['disabled', 'placeholder', 'options'].includes(key),
                        ),
                      ),
                    ),
                    type: Schema.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'displayName',
                        'description',
                        'options',
                        'type',
                        'required',
                        'defaultValue',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('DROPDOWN'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                    refreshers: Schema.Array(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'displayName',
                        'description',
                        'type',
                        'required',
                        'defaultValue',
                        'refreshers',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('MULTI_SELECT_DROPDOWN'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                    refreshers: Schema.Array(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'displayName',
                        'description',
                        'type',
                        'required',
                        'defaultValue',
                        'refreshers',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    refreshers: Schema.Array(Schema.String),
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('DYNAMIC'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'refreshers',
                        'displayName',
                        'description',
                        'type',
                        'required',
                        'defaultValue',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('NUMBER'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    properties: Schema.Record(
                      Schema.String,
                      Schema.Union([
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('SHORT_TEXT'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('LONG_TEXT'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            options: Schema.StructWithRest(
                              Schema.Struct({
                                disabled: Schema.optionalKey(Schema.Boolean),
                                placeholder: Schema.optionalKey(Schema.String),
                                options: Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['label', 'value'].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['disabled', 'placeholder', 'options'].includes(key),
                                ),
                              ),
                            ),
                            type: Schema.Literal('STATIC_DROPDOWN'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'options',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('MULTI_SELECT_DROPDOWN'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                            refreshers: Schema.Array(Schema.String),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                                'refreshers',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            options: Schema.StructWithRest(
                              Schema.Struct({
                                disabled: Schema.optionalKey(Schema.Boolean),
                                placeholder: Schema.optionalKey(Schema.String),
                                options: Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['label', 'value'].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['disabled', 'placeholder', 'options'].includes(key),
                                ),
                              ),
                            ),
                            type: Schema.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'options',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('CHECKBOX'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('NUMBER'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('FILE'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('DATE_TIME'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ]),
                    ),
                    type: Schema.Literal('ARRAY'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'displayName',
                        'description',
                        'properties',
                        'type',
                        'required',
                        'defaultValue',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('OBJECT'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('JSON'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('DATE_TIME'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('FILE'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('COLOR'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
              ]),
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    username: Schema.StructWithRest(
                      Schema.Struct({
                        displayName: Schema.String,
                        description: Schema.optionalKey(Schema.String),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['displayName', 'description'].includes(key),
                        ),
                      ),
                    ),
                    password: Schema.StructWithRest(
                      Schema.Struct({
                        displayName: Schema.String,
                        description: Schema.optionalKey(Schema.String),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['displayName', 'description'].includes(key),
                        ),
                      ),
                    ),
                    type: Schema.Literal('BASIC_AUTH'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'displayName',
                        'description',
                        'username',
                        'password',
                        'type',
                        'required',
                        'defaultValue',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    props: Schema.Record(
                      Schema.String,
                      Schema.Union([
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('SHORT_TEXT'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('LONG_TEXT'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('NUMBER'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('CHECKBOX'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            options: Schema.StructWithRest(
                              Schema.Struct({
                                disabled: Schema.optionalKey(Schema.Boolean),
                                placeholder: Schema.optionalKey(Schema.String),
                                options: Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['label', 'value'].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['disabled', 'placeholder', 'options'].includes(key),
                                ),
                              ),
                            ),
                            type: Schema.Literal('STATIC_DROPDOWN'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'options',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ]),
                    ),
                    type: Schema.Literal('CUSTOM_AUTH'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'displayName',
                        'description',
                        'props',
                        'type',
                        'required',
                        'defaultValue',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    props: Schema.optionalKey(
                      Schema.Record(
                        Schema.String,
                        Schema.Union([
                          Schema.StructWithRest(
                            Schema.Struct({
                              displayName: Schema.String,
                              description: Schema.optionalKey(Schema.String),
                              type: Schema.Literal('SHORT_TEXT'),
                              required: Schema.Boolean,
                              defaultValue: Schema.optionalKey(Schema.Unknown),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'displayName',
                                  'description',
                                  'type',
                                  'required',
                                  'defaultValue',
                                ].includes(key),
                              ),
                            ),
                          ),
                          Schema.StructWithRest(
                            Schema.Struct({
                              displayName: Schema.String,
                              description: Schema.optionalKey(Schema.String),
                              type: Schema.Literal('SECRET_TEXT'),
                              required: Schema.Boolean,
                              defaultValue: Schema.optionalKey(Schema.Unknown),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'displayName',
                                  'description',
                                  'type',
                                  'required',
                                  'defaultValue',
                                ].includes(key),
                              ),
                            ),
                          ),
                          Schema.StructWithRest(
                            Schema.Struct({
                              displayName: Schema.String,
                              description: Schema.optionalKey(Schema.String),
                              options: Schema.StructWithRest(
                                Schema.Struct({
                                  disabled: Schema.optionalKey(Schema.Boolean),
                                  placeholder: Schema.optionalKey(Schema.String),
                                  options: Schema.Array(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        label: Schema.String,
                                        value: Schema.Unknown,
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['label', 'value'].includes(key),
                                        ),
                                      ),
                                    ),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['disabled', 'placeholder', 'options'].includes(key),
                                  ),
                                ),
                              ),
                              type: Schema.Literal('STATIC_DROPDOWN'),
                              required: Schema.Boolean,
                              defaultValue: Schema.optionalKey(Schema.Unknown),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'displayName',
                                  'description',
                                  'options',
                                  'type',
                                  'required',
                                  'defaultValue',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ]),
                      ),
                    ),
                    authUrl: Schema.String,
                    tokenUrl: Schema.String,
                    scope: Schema.Array(Schema.String),
                    prompt: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal('none'),
                        Schema.Literal('consent'),
                        Schema.Literal('login'),
                        Schema.Literal('omit'),
                      ]),
                    ),
                    pkce: Schema.optionalKey(Schema.Boolean),
                    pkceMethod: Schema.optionalKey(
                      Schema.Union([Schema.Literal('plain'), Schema.Literal('S256')]),
                    ),
                    authorizationMethod: Schema.optionalKey(Schema.Literals(['HEADER', 'BODY'])),
                    grantType: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literals(['authorization_code', 'client_credentials']),
                        Schema.Literal('both_client_credentials_and_authorization_code'),
                      ]),
                    ),
                    extra: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    type: Schema.Literal('OAUTH2'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'displayName',
                        'description',
                        'props',
                        'authUrl',
                        'tokenUrl',
                        'scope',
                        'prompt',
                        'pkce',
                        'pkceMethod',
                        'authorizationMethod',
                        'grantType',
                        'extra',
                        'type',
                        'required',
                        'defaultValue',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('SECRET_TEXT'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
              ]),
            ]),
          ),
          requireAuth: Schema.Boolean,
          errorHandlingOptions: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                retryOnFailure: Schema.StructWithRest(
                  Schema.Struct({
                    defaultValue: Schema.optionalKey(Schema.Boolean),
                    hide: Schema.optionalKey(Schema.Boolean),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['defaultValue', 'hide'].includes(key)),
                  ),
                ),
                continueOnFailure: Schema.StructWithRest(
                  Schema.Struct({
                    defaultValue: Schema.optionalKey(Schema.Boolean),
                    hide: Schema.optionalKey(Schema.Boolean),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['defaultValue', 'hide'].includes(key)),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['retryOnFailure', 'continueOnFailure'].includes(key),
                ),
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'name',
              'displayName',
              'description',
              'props',
              'requireAuth',
              'errorHandlingOptions',
            ].includes(key),
          ),
        ),
      ),
    ),
    triggers: Schema.Record(
      Schema.String,
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.String,
          displayName: Schema.String,
          description: Schema.String,
          props: Schema.Record(
            Schema.String,
            Schema.Union([
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('SHORT_TEXT'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('LONG_TEXT'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('MARKDOWN'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('CHECKBOX'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    options: Schema.StructWithRest(
                      Schema.Struct({
                        disabled: Schema.optionalKey(Schema.Boolean),
                        placeholder: Schema.optionalKey(Schema.String),
                        options: Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['label', 'value'].includes(key)),
                            ),
                          ),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['disabled', 'placeholder', 'options'].includes(key),
                        ),
                      ),
                    ),
                    type: Schema.Literal('STATIC_DROPDOWN'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'displayName',
                        'description',
                        'options',
                        'type',
                        'required',
                        'defaultValue',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    options: Schema.StructWithRest(
                      Schema.Struct({
                        disabled: Schema.optionalKey(Schema.Boolean),
                        placeholder: Schema.optionalKey(Schema.String),
                        options: Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['label', 'value'].includes(key)),
                            ),
                          ),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['disabled', 'placeholder', 'options'].includes(key),
                        ),
                      ),
                    ),
                    type: Schema.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'displayName',
                        'description',
                        'options',
                        'type',
                        'required',
                        'defaultValue',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('DROPDOWN'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                    refreshers: Schema.Array(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'displayName',
                        'description',
                        'type',
                        'required',
                        'defaultValue',
                        'refreshers',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('MULTI_SELECT_DROPDOWN'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                    refreshers: Schema.Array(Schema.String),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'displayName',
                        'description',
                        'type',
                        'required',
                        'defaultValue',
                        'refreshers',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    refreshers: Schema.Array(Schema.String),
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('DYNAMIC'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'refreshers',
                        'displayName',
                        'description',
                        'type',
                        'required',
                        'defaultValue',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('NUMBER'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    properties: Schema.Record(
                      Schema.String,
                      Schema.Union([
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('SHORT_TEXT'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('LONG_TEXT'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            options: Schema.StructWithRest(
                              Schema.Struct({
                                disabled: Schema.optionalKey(Schema.Boolean),
                                placeholder: Schema.optionalKey(Schema.String),
                                options: Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['label', 'value'].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['disabled', 'placeholder', 'options'].includes(key),
                                ),
                              ),
                            ),
                            type: Schema.Literal('STATIC_DROPDOWN'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'options',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('MULTI_SELECT_DROPDOWN'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                            refreshers: Schema.Array(Schema.String),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                                'refreshers',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            options: Schema.StructWithRest(
                              Schema.Struct({
                                disabled: Schema.optionalKey(Schema.Boolean),
                                placeholder: Schema.optionalKey(Schema.String),
                                options: Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['label', 'value'].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['disabled', 'placeholder', 'options'].includes(key),
                                ),
                              ),
                            ),
                            type: Schema.Literal('STATIC_MULTI_SELECT_DROPDOWN'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'options',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('CHECKBOX'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('NUMBER'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('FILE'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('DATE_TIME'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ]),
                    ),
                    type: Schema.Literal('ARRAY'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'displayName',
                        'description',
                        'properties',
                        'type',
                        'required',
                        'defaultValue',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('OBJECT'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('JSON'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('DATE_TIME'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('FILE'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('COLOR'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
              ]),
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    username: Schema.StructWithRest(
                      Schema.Struct({
                        displayName: Schema.String,
                        description: Schema.optionalKey(Schema.String),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['displayName', 'description'].includes(key),
                        ),
                      ),
                    ),
                    password: Schema.StructWithRest(
                      Schema.Struct({
                        displayName: Schema.String,
                        description: Schema.optionalKey(Schema.String),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['displayName', 'description'].includes(key),
                        ),
                      ),
                    ),
                    type: Schema.Literal('BASIC_AUTH'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'displayName',
                        'description',
                        'username',
                        'password',
                        'type',
                        'required',
                        'defaultValue',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    props: Schema.Record(
                      Schema.String,
                      Schema.Union([
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('SHORT_TEXT'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('LONG_TEXT'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('NUMBER'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            type: Schema.Literal('CHECKBOX'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                        Schema.StructWithRest(
                          Schema.Struct({
                            displayName: Schema.String,
                            description: Schema.optionalKey(Schema.String),
                            options: Schema.StructWithRest(
                              Schema.Struct({
                                disabled: Schema.optionalKey(Schema.Boolean),
                                placeholder: Schema.optionalKey(Schema.String),
                                options: Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({ label: Schema.String, value: Schema.Unknown }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['label', 'value'].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['disabled', 'placeholder', 'options'].includes(key),
                                ),
                              ),
                            ),
                            type: Schema.Literal('STATIC_DROPDOWN'),
                            required: Schema.Boolean,
                            defaultValue: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'displayName',
                                'description',
                                'options',
                                'type',
                                'required',
                                'defaultValue',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ]),
                    ),
                    type: Schema.Literal('CUSTOM_AUTH'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'displayName',
                        'description',
                        'props',
                        'type',
                        'required',
                        'defaultValue',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    props: Schema.optionalKey(
                      Schema.Record(
                        Schema.String,
                        Schema.Union([
                          Schema.StructWithRest(
                            Schema.Struct({
                              displayName: Schema.String,
                              description: Schema.optionalKey(Schema.String),
                              type: Schema.Literal('SHORT_TEXT'),
                              required: Schema.Boolean,
                              defaultValue: Schema.optionalKey(Schema.Unknown),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'displayName',
                                  'description',
                                  'type',
                                  'required',
                                  'defaultValue',
                                ].includes(key),
                              ),
                            ),
                          ),
                          Schema.StructWithRest(
                            Schema.Struct({
                              displayName: Schema.String,
                              description: Schema.optionalKey(Schema.String),
                              type: Schema.Literal('SECRET_TEXT'),
                              required: Schema.Boolean,
                              defaultValue: Schema.optionalKey(Schema.Unknown),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'displayName',
                                  'description',
                                  'type',
                                  'required',
                                  'defaultValue',
                                ].includes(key),
                              ),
                            ),
                          ),
                          Schema.StructWithRest(
                            Schema.Struct({
                              displayName: Schema.String,
                              description: Schema.optionalKey(Schema.String),
                              options: Schema.StructWithRest(
                                Schema.Struct({
                                  disabled: Schema.optionalKey(Schema.Boolean),
                                  placeholder: Schema.optionalKey(Schema.String),
                                  options: Schema.Array(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        label: Schema.String,
                                        value: Schema.Unknown,
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['label', 'value'].includes(key),
                                        ),
                                      ),
                                    ),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['disabled', 'placeholder', 'options'].includes(key),
                                  ),
                                ),
                              ),
                              type: Schema.Literal('STATIC_DROPDOWN'),
                              required: Schema.Boolean,
                              defaultValue: Schema.optionalKey(Schema.Unknown),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'displayName',
                                  'description',
                                  'options',
                                  'type',
                                  'required',
                                  'defaultValue',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ]),
                      ),
                    ),
                    authUrl: Schema.String,
                    tokenUrl: Schema.String,
                    scope: Schema.Array(Schema.String),
                    prompt: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literal('none'),
                        Schema.Literal('consent'),
                        Schema.Literal('login'),
                        Schema.Literal('omit'),
                      ]),
                    ),
                    pkce: Schema.optionalKey(Schema.Boolean),
                    pkceMethod: Schema.optionalKey(
                      Schema.Union([Schema.Literal('plain'), Schema.Literal('S256')]),
                    ),
                    authorizationMethod: Schema.optionalKey(Schema.Literals(['HEADER', 'BODY'])),
                    grantType: Schema.optionalKey(
                      Schema.Union([
                        Schema.Literals(['authorization_code', 'client_credentials']),
                        Schema.Literal('both_client_credentials_and_authorization_code'),
                      ]),
                    ),
                    extra: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    type: Schema.Literal('OAUTH2'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      [
                        'displayName',
                        'description',
                        'props',
                        'authUrl',
                        'tokenUrl',
                        'scope',
                        'prompt',
                        'pkce',
                        'pkceMethod',
                        'authorizationMethod',
                        'grantType',
                        'extra',
                        'type',
                        'required',
                        'defaultValue',
                      ].includes(key),
                    ),
                  ),
                ),
                Schema.StructWithRest(
                  Schema.Struct({
                    displayName: Schema.String,
                    description: Schema.optionalKey(Schema.String),
                    type: Schema.Literal('SECRET_TEXT'),
                    required: Schema.Boolean,
                    defaultValue: Schema.optionalKey(Schema.Unknown),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['displayName', 'description', 'type', 'required', 'defaultValue'].includes(
                        key,
                      ),
                    ),
                  ),
                ),
              ]),
            ]),
          ),
          errorHandlingOptions: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                retryOnFailure: Schema.StructWithRest(
                  Schema.Struct({
                    defaultValue: Schema.optionalKey(Schema.Boolean),
                    hide: Schema.optionalKey(Schema.Boolean),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['defaultValue', 'hide'].includes(key)),
                  ),
                ),
                continueOnFailure: Schema.StructWithRest(
                  Schema.Struct({
                    defaultValue: Schema.optionalKey(Schema.Boolean),
                    hide: Schema.optionalKey(Schema.Boolean),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['defaultValue', 'hide'].includes(key)),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['retryOnFailure', 'continueOnFailure'].includes(key),
                ),
              ),
            ),
          ),
          type: Schema.Literals(['POLLING', 'WEBHOOK', 'APP_WEBHOOK', 'MANUAL']),
          sampleData: Schema.Unknown,
          handshakeConfiguration: Schema.optionalKey(Schema.Unknown),
          renewConfiguration: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({ strategy: Schema.Literal('CRON'), cronExpression: Schema.String }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['strategy', 'cronExpression'].includes(key)),
                ),
              ),
              Schema.StructWithRest(Schema.Struct({ strategy: Schema.Literal('NONE') }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['strategy'].includes(key)),
                ),
              ),
            ]),
          ),
          testStrategy: Schema.Literals(['SIMULATION', 'TEST_FUNCTION']),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'name',
              'displayName',
              'description',
              'props',
              'errorHandlingOptions',
              'type',
              'sampleData',
              'handshakeConfiguration',
              'renewConfiguration',
              'testStrategy',
            ].includes(key),
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'name',
        'displayName',
        'logoUrl',
        'description',
        'authors',
        'platformId',
        'directoryPath',
        'auth',
        'version',
        'categories',
        'minimumSupportedRelease',
        'maximumSupportedRelease',
        'i18n',
        'actions',
        'triggers',
      ].includes(key),
    ),
  ),
)

export type Piece = Schema.Schema.Type<typeof PieceSchema>

export const GitRepoSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    remoteUrl: Schema.String,
    branch: Schema.String,
    branchType: Schema.Literals(['PRODUCTION', 'DEVELOPMENT']),
    projectId: Schema.String,
    slug: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'remoteUrl',
        'branch',
        'branchType',
        'projectId',
        'slug',
      ].includes(key),
    ),
  ),
)

export type GitRepo = Schema.Schema.Type<typeof GitRepoSchema>

export const ProjectReleaseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    projectId: Schema.String,
    name: Schema.String,
    description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    importedBy: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    fileId: Schema.String,
    type: Schema.Literals(['GIT', 'PROJECT', 'ROLLBACK']),
    importedByUser: Schema.optionalKey(UserSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'projectId',
        'name',
        'description',
        'importedBy',
        'fileId',
        'type',
        'importedByUser',
      ].includes(key),
    ),
  ),
)

export type ProjectRelease = Schema.Schema.Type<typeof ProjectReleaseSchema>

export const EmbeddingSchema = Schema.StructWithRest(
  Schema.Struct({
    allowedEmbedOrigins: Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => URL.canParse(input)),
        Schema.makeFilter((input) => [...input].length <= 300, {
          expected: 'a string of at most 300 characters',
        }),
      ),
    ).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['allowedEmbedOrigins'].includes(key)),
  ),
)

export type Embedding = Schema.Schema.Type<typeof EmbeddingSchema>

export const VariableInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  name: Schema.String,
  projectId: Schema.String,
  platformId: Schema.String,
  ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  owner: Schema.optionalKey(Schema.Union([UserInputSchema, Schema.Null])),
  metadata: Schema.optionalKey(
    Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
  ),
})

export type VariableInput = Schema.Schema.Type<typeof VariableInputSchema>

export const VariableSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    name: Schema.String,
    projectId: Schema.String,
    platformId: Schema.String,
    ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    owner: Schema.optionalKey(Schema.Union([UserSchema, Schema.Null])),
    metadata: Schema.optionalKey(
      Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'name',
        'projectId',
        'platformId',
        'ownerId',
        'owner',
        'metadata',
      ].includes(key),
    ),
  ),
)

export type Variable = Schema.Schema.Type<typeof VariableSchema>

export const AuditLogRetentionUpdatedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('audit.log.retention.updated'),
  data: Schema.Struct({
    previousRetentionDays: Schema.Union([Schema.Number, Schema.Null]),
    retentionDays: Schema.Union([Schema.Number, Schema.Null]),
    instanceLimitDays: Schema.Union([Schema.Number, Schema.Null]),
  }),
})

export type AuditLogRetentionUpdatedInput = Schema.Schema.Type<
  typeof AuditLogRetentionUpdatedInputSchema
>

export const AuditLogRetentionUpdatedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('audit.log.retention.updated'),
    data: Schema.StructWithRest(
      Schema.Struct({
        previousRetentionDays: Schema.Union([Schema.Number, Schema.Null]),
        retentionDays: Schema.Union([Schema.Number, Schema.Null]),
        instanceLimitDays: Schema.Union([Schema.Number, Schema.Null]),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['previousRetentionDays', 'retentionDays', 'instanceLimitDays'].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type AuditLogRetentionUpdated = Schema.Schema.Type<typeof AuditLogRetentionUpdatedSchema>

export const AuthenticationEmailEnabledInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('authentication.email.enabled'),
  data: Schema.Struct({}),
})

export type AuthenticationEmailEnabledInput = Schema.Schema.Type<
  typeof AuthenticationEmailEnabledInputSchema
>

export const AuthenticationEmailEnabledSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('authentication.email.enabled'),
    data: Schema.StructWithRest(Schema.Struct({}), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type AuthenticationEmailEnabled = Schema.Schema.Type<typeof AuthenticationEmailEnabledSchema>

export const AuthenticationEmailDisabledInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('authentication.email.disabled'),
  data: Schema.Struct({}),
})

export type AuthenticationEmailDisabledInput = Schema.Schema.Type<
  typeof AuthenticationEmailDisabledInputSchema
>

export const AuthenticationEmailDisabledSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('authentication.email.disabled'),
    data: Schema.StructWithRest(Schema.Struct({}), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type AuthenticationEmailDisabled = Schema.Schema.Type<
  typeof AuthenticationEmailDisabledSchema
>

export const AuthenticationGoogleEnabledInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('authentication.google.enabled'),
  data: Schema.Struct({}),
})

export type AuthenticationGoogleEnabledInput = Schema.Schema.Type<
  typeof AuthenticationGoogleEnabledInputSchema
>

export const AuthenticationGoogleEnabledSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('authentication.google.enabled'),
    data: Schema.StructWithRest(Schema.Struct({}), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type AuthenticationGoogleEnabled = Schema.Schema.Type<
  typeof AuthenticationGoogleEnabledSchema
>

export const AuthenticationGoogleDisabledInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('authentication.google.disabled'),
  data: Schema.Struct({}),
})

export type AuthenticationGoogleDisabledInput = Schema.Schema.Type<
  typeof AuthenticationGoogleDisabledInputSchema
>

export const AuthenticationGoogleDisabledSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('authentication.google.disabled'),
    data: Schema.StructWithRest(Schema.Struct({}), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type AuthenticationGoogleDisabled = Schema.Schema.Type<
  typeof AuthenticationGoogleDisabledSchema
>

export const AuthenticationAllowedDomainAddedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('authentication.allowed.domain.added'),
  data: Schema.Struct({ domain: Schema.String }),
})

export type AuthenticationAllowedDomainAddedInput = Schema.Schema.Type<
  typeof AuthenticationAllowedDomainAddedInputSchema
>

export const AuthenticationAllowedDomainAddedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('authentication.allowed.domain.added'),
    data: Schema.StructWithRest(Schema.Struct({ domain: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['domain'].includes(key))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type AuthenticationAllowedDomainAdded = Schema.Schema.Type<
  typeof AuthenticationAllowedDomainAddedSchema
>

export const AuthenticationAllowedDomainRemovedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('authentication.allowed.domain.removed'),
  data: Schema.Struct({ domain: Schema.String }),
})

export type AuthenticationAllowedDomainRemovedInput = Schema.Schema.Type<
  typeof AuthenticationAllowedDomainRemovedInputSchema
>

export const AuthenticationAllowedDomainRemovedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('authentication.allowed.domain.removed'),
    data: Schema.StructWithRest(Schema.Struct({ domain: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['domain'].includes(key))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type AuthenticationAllowedDomainRemoved = Schema.Schema.Type<
  typeof AuthenticationAllowedDomainRemovedSchema
>

export const AuthenticationAllowedDomainEnforcementEnabledInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('authentication.allowed.domain.enforcement.enabled'),
  data: Schema.Struct({}),
})

export type AuthenticationAllowedDomainEnforcementEnabledInput = Schema.Schema.Type<
  typeof AuthenticationAllowedDomainEnforcementEnabledInputSchema
>

export const AuthenticationAllowedDomainEnforcementEnabledSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('authentication.allowed.domain.enforcement.enabled'),
    data: Schema.StructWithRest(Schema.Struct({}), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type AuthenticationAllowedDomainEnforcementEnabled = Schema.Schema.Type<
  typeof AuthenticationAllowedDomainEnforcementEnabledSchema
>

export const AuthenticationAllowedDomainEnforcementDisabledInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('authentication.allowed.domain.enforcement.disabled'),
  data: Schema.Struct({}),
})

export type AuthenticationAllowedDomainEnforcementDisabledInput = Schema.Schema.Type<
  typeof AuthenticationAllowedDomainEnforcementDisabledInputSchema
>

export const AuthenticationAllowedDomainEnforcementDisabledSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('authentication.allowed.domain.enforcement.disabled'),
    data: Schema.StructWithRest(Schema.Struct({}), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type AuthenticationAllowedDomainEnforcementDisabled = Schema.Schema.Type<
  typeof AuthenticationAllowedDomainEnforcementDisabledSchema
>

export const SsoDomainAddedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('sso.domain.added'),
  data: Schema.Struct({ domain: Schema.String }),
})

export type SsoDomainAddedInput = Schema.Schema.Type<typeof SsoDomainAddedInputSchema>

export const SsoDomainAddedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('sso.domain.added'),
    data: Schema.StructWithRest(Schema.Struct({ domain: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['domain'].includes(key))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type SsoDomainAdded = Schema.Schema.Type<typeof SsoDomainAddedSchema>

export const SsoDomainVerifiedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('sso.domain.verified'),
  data: Schema.Struct({ domain: Schema.String }),
})

export type SsoDomainVerifiedInput = Schema.Schema.Type<typeof SsoDomainVerifiedInputSchema>

export const SsoDomainVerifiedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('sso.domain.verified'),
    data: Schema.StructWithRest(Schema.Struct({ domain: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['domain'].includes(key))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type SsoDomainVerified = Schema.Schema.Type<typeof SsoDomainVerifiedSchema>

export const SsoDomainVerificationCancelledInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('sso.domain.verification.cancelled'),
  data: Schema.Struct({ domain: Schema.String }),
})

export type SsoDomainVerificationCancelledInput = Schema.Schema.Type<
  typeof SsoDomainVerificationCancelledInputSchema
>

export const SsoDomainVerificationCancelledSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('sso.domain.verification.cancelled'),
    data: Schema.StructWithRest(Schema.Struct({ domain: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['domain'].includes(key))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type SsoDomainVerificationCancelled = Schema.Schema.Type<
  typeof SsoDomainVerificationCancelledSchema
>

export const SsoDomainRemovedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('sso.domain.removed'),
  data: Schema.Struct({ domain: Schema.String }),
})

export type SsoDomainRemovedInput = Schema.Schema.Type<typeof SsoDomainRemovedInputSchema>

export const SsoDomainRemovedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('sso.domain.removed'),
    data: Schema.StructWithRest(Schema.Struct({ domain: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['domain'].includes(key))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type SsoDomainRemoved = Schema.Schema.Type<typeof SsoDomainRemovedSchema>

export const SsoDomainExpiredInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('sso.domain.expired'),
  data: Schema.Struct({ domain: Schema.String }),
})

export type SsoDomainExpiredInput = Schema.Schema.Type<typeof SsoDomainExpiredInputSchema>

export const SsoDomainExpiredSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('sso.domain.expired'),
    data: Schema.StructWithRest(Schema.Struct({ domain: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['domain'].includes(key))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type SsoDomainExpired = Schema.Schema.Type<typeof SsoDomainExpiredSchema>

export const SsoSamlConnectedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('sso.saml.connected'),
  data: Schema.Struct({}),
})

export type SsoSamlConnectedInput = Schema.Schema.Type<typeof SsoSamlConnectedInputSchema>

export const SsoSamlConnectedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('sso.saml.connected'),
    data: Schema.StructWithRest(Schema.Struct({}), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type SsoSamlConnected = Schema.Schema.Type<typeof SsoSamlConnectedSchema>

export const SsoSamlReplacedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('sso.saml.replaced'),
  data: Schema.Struct({}),
})

export type SsoSamlReplacedInput = Schema.Schema.Type<typeof SsoSamlReplacedInputSchema>

export const SsoSamlReplacedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('sso.saml.replaced'),
    data: Schema.StructWithRest(Schema.Struct({}), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type SsoSamlReplaced = Schema.Schema.Type<typeof SsoSamlReplacedSchema>

export const SsoSamlDisabledInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('sso.saml.disabled'),
  data: Schema.Struct({}),
})

export type SsoSamlDisabledInput = Schema.Schema.Type<typeof SsoSamlDisabledInputSchema>

export const SsoSamlDisabledSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('sso.saml.disabled'),
    data: Schema.StructWithRest(Schema.Struct({}), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type SsoSamlDisabled = Schema.Schema.Type<typeof SsoSamlDisabledSchema>

export const SsoSamlEnabledSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('sso.saml.enabled'),
    data: Schema.StructWithRest(Schema.Struct({}), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type SsoSamlEnabled = Schema.Schema.Type<typeof SsoSamlEnabledSchema>

export const SsoSamlRemovedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('sso.saml.removed'),
    data: Schema.StructWithRest(Schema.Struct({}), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type SsoSamlRemoved = Schema.Schema.Type<typeof SsoSamlRemovedSchema>

export const AgentActionExecutedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('agent.action.executed'),
    data: Schema.StructWithRest(
      Schema.Struct({
        source: Schema.Literals(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER']),
        conversation: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.String,
              source: Schema.Literals(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER']),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'source'].includes(key)),
            ),
          ),
        ),
        agent: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({ id: Schema.String, displayName: Schema.optionalKey(Schema.String) }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'displayName'].includes(key)),
            ),
          ),
        ),
        flow: Schema.optionalKey(
          Schema.StructWithRest(Schema.Struct({ id: Schema.String, runId: Schema.String }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'runId'].includes(key)),
            ),
          ),
        ),
        action: Schema.Union([
          Schema.StructWithRest(
            Schema.Struct({
              kind: Schema.Literal('PIECE'),
              pieceName: Schema.String,
              pieceDisplayName: Schema.String,
              actionName: Schema.String,
              displayName: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['kind', 'pieceName', 'pieceDisplayName', 'actionName', 'displayName'].includes(
                  key,
                ),
              ),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              kind: Schema.Literal('FLOW'),
              flowId: Schema.String,
              displayName: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['kind', 'flowId', 'displayName'].includes(key)),
            ),
          ),
        ]),
        outcome: Schema.optionalKey(Schema.Literals(['SUCCEEDED', 'FAILED'])),
        connection: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({ externalId: Schema.String, label: Schema.optionalKey(Schema.String) }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['externalId', 'label'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['source', 'conversation', 'agent', 'flow', 'action', 'outcome', 'connection'].includes(
            key,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type AgentActionExecuted = Schema.Schema.Type<typeof AgentActionExecutedSchema>

export const FlowApprovalRequestedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('flow.approval.requested'),
  data: Schema.Struct({
    approvalRequestId: Schema.String,
    flowId: Schema.String,
    flowVersionId: Schema.String,
    flowDisplayName: Schema.optionalKey(Schema.String),
    rejectionReason: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  }),
})

export type FlowApprovalRequestedInput = Schema.Schema.Type<typeof FlowApprovalRequestedInputSchema>

export const FlowApprovalRequestedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('flow.approval.requested'),
    data: Schema.StructWithRest(
      Schema.Struct({
        approvalRequestId: Schema.String,
        flowId: Schema.String,
        flowVersionId: Schema.String,
        flowDisplayName: Schema.optionalKey(Schema.String),
        rejectionReason: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'approvalRequestId',
            'flowId',
            'flowVersionId',
            'flowDisplayName',
            'rejectionReason',
          ].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type FlowApprovalRequested = Schema.Schema.Type<typeof FlowApprovalRequestedSchema>

export const FlowApprovalGrantedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('flow.approval.granted'),
  data: Schema.Struct({
    approvalRequestId: Schema.String,
    flowId: Schema.String,
    flowVersionId: Schema.String,
    flowDisplayName: Schema.optionalKey(Schema.String),
    rejectionReason: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  }),
})

export type FlowApprovalGrantedInput = Schema.Schema.Type<typeof FlowApprovalGrantedInputSchema>

export const FlowApprovalGrantedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('flow.approval.granted'),
    data: Schema.StructWithRest(
      Schema.Struct({
        approvalRequestId: Schema.String,
        flowId: Schema.String,
        flowVersionId: Schema.String,
        flowDisplayName: Schema.optionalKey(Schema.String),
        rejectionReason: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'approvalRequestId',
            'flowId',
            'flowVersionId',
            'flowDisplayName',
            'rejectionReason',
          ].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type FlowApprovalGranted = Schema.Schema.Type<typeof FlowApprovalGrantedSchema>

export const FlowApprovalRejectedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('flow.approval.rejected'),
  data: Schema.Struct({
    approvalRequestId: Schema.String,
    flowId: Schema.String,
    flowVersionId: Schema.String,
    flowDisplayName: Schema.optionalKey(Schema.String),
    rejectionReason: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  }),
})

export type FlowApprovalRejectedInput = Schema.Schema.Type<typeof FlowApprovalRejectedInputSchema>

export const FlowApprovalRejectedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('flow.approval.rejected'),
    data: Schema.StructWithRest(
      Schema.Struct({
        approvalRequestId: Schema.String,
        flowId: Schema.String,
        flowVersionId: Schema.String,
        flowDisplayName: Schema.optionalKey(Schema.String),
        rejectionReason: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'approvalRequestId',
            'flowId',
            'flowVersionId',
            'flowDisplayName',
            'rejectionReason',
          ].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type FlowApprovalRejected = Schema.Schema.Type<typeof FlowApprovalRejectedSchema>

export const FlowApprovalWithdrawnInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('flow.approval.withdrawn'),
  data: Schema.Struct({
    approvalRequestId: Schema.String,
    flowId: Schema.String,
    flowVersionId: Schema.String,
    flowDisplayName: Schema.optionalKey(Schema.String),
    rejectionReason: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
  }),
})

export type FlowApprovalWithdrawnInput = Schema.Schema.Type<typeof FlowApprovalWithdrawnInputSchema>

export const FlowApprovalWithdrawnSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('flow.approval.withdrawn'),
    data: Schema.StructWithRest(
      Schema.Struct({
        approvalRequestId: Schema.String,
        flowId: Schema.String,
        flowVersionId: Schema.String,
        flowDisplayName: Schema.optionalKey(Schema.String),
        rejectionReason: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'approvalRequestId',
            'flowId',
            'flowVersionId',
            'flowDisplayName',
            'rejectionReason',
          ].includes(key),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type FlowApprovalWithdrawn = Schema.Schema.Type<typeof FlowApprovalWithdrawnSchema>

export const FlowPiecesUpgradedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('flow.pieces.upgraded'),
  data: Schema.Struct({
    flowId: Schema.String,
    flowVersionId: Schema.String,
    steps: Schema.Array(
      Schema.Struct({
        stepName: Schema.String,
        actionOrTriggerName: Schema.String,
        decision: Schema.Literals(['UPGRADED', 'KEPT']),
        prevVersion: Schema.String,
        newVersion: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
    ),
  }),
})

export type FlowPiecesUpgradedInput = Schema.Schema.Type<typeof FlowPiecesUpgradedInputSchema>

export const FlowPiecesUpgradedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('flow.pieces.upgraded'),
    data: Schema.StructWithRest(
      Schema.Struct({
        flowId: Schema.String,
        flowVersionId: Schema.String,
        steps: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              stepName: Schema.String,
              actionOrTriggerName: Schema.String,
              decision: Schema.Literals(['UPGRADED', 'KEPT']),
              prevVersion: Schema.String,
              newVersion: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'stepName',
                  'actionOrTriggerName',
                  'decision',
                  'prevVersion',
                  'newVersion',
                ].includes(key),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['flowId', 'flowVersionId', 'steps'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type FlowPiecesUpgraded = Schema.Schema.Type<typeof FlowPiecesUpgradedSchema>

export const FlowPiecesRevertedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('flow.pieces.reverted'),
  data: Schema.Struct({
    flowId: Schema.String,
    flowVersionId: Schema.String,
    steps: Schema.Array(
      Schema.Struct({
        stepName: Schema.String,
        actionOrTriggerName: Schema.String,
        prevVersion: Schema.String,
        newVersion: Schema.String,
      }),
    ),
  }),
})

export type FlowPiecesRevertedInput = Schema.Schema.Type<typeof FlowPiecesRevertedInputSchema>

export const FlowPiecesRevertedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('flow.pieces.reverted'),
    data: Schema.StructWithRest(
      Schema.Struct({
        flowId: Schema.String,
        flowVersionId: Schema.String,
        steps: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              stepName: Schema.String,
              actionOrTriggerName: Schema.String,
              prevVersion: Schema.String,
              newVersion: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['stepName', 'actionOrTriggerName', 'prevVersion', 'newVersion'].includes(key),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['flowId', 'flowVersionId', 'steps'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type FlowPiecesReverted = Schema.Schema.Type<typeof FlowPiecesRevertedSchema>

export const FlowRunResumedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('flow.run.resumed'),
  data: Schema.Struct({
    flowRun: Schema.Struct({
      id: Schema.String,
      startTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      finishTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      duration: Schema.optionalKey(Schema.Number),
      triggeredBy: Schema.optionalKey(Schema.String),
      environment: Schema.String,
      flowId: Schema.String,
      flowVersionId: Schema.String,
      stepNameToTest: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      flowDisplayName: Schema.optionalKey(Schema.String),
      status: Schema.String,
    }),
    project: Schema.optionalKey(Schema.Struct({ displayName: Schema.String })),
  }),
})

export type FlowRunResumedInput = Schema.Schema.Type<typeof FlowRunResumedInputSchema>

export const FlowRunResumedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('flow.run.resumed'),
    data: Schema.StructWithRest(
      Schema.Struct({
        flowRun: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            startTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            finishTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            duration: Schema.optionalKey(Schema.Number),
            triggeredBy: Schema.optionalKey(Schema.String),
            environment: Schema.String,
            flowId: Schema.String,
            flowVersionId: Schema.String,
            stepNameToTest: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            flowDisplayName: Schema.optionalKey(Schema.String),
            status: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'startTime',
                'finishTime',
                'duration',
                'triggeredBy',
                'environment',
                'flowId',
                'flowVersionId',
                'stepNameToTest',
                'flowDisplayName',
                'status',
              ].includes(key),
            ),
          ),
        ),
        project: Schema.optionalKey(
          Schema.StructWithRest(Schema.Struct({ displayName: Schema.String }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['displayName'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['flowRun', 'project'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type FlowRunResumed = Schema.Schema.Type<typeof FlowRunResumedSchema>

export const AgentCreatedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('agent.created'),
  data: Schema.Struct({
    agent: Schema.Struct({
      id: Schema.String,
      displayName: Schema.String,
      publishedDigest: Schema.optionalKey(Schema.String),
      publishedToolNames: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  }),
})

export type AgentCreatedInput = Schema.Schema.Type<typeof AgentCreatedInputSchema>

export const AgentCreatedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('agent.created'),
    data: Schema.StructWithRest(
      Schema.Struct({
        agent: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            displayName: Schema.String,
            publishedDigest: Schema.optionalKey(Schema.String),
            publishedToolNames: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'displayName', 'publishedDigest', 'publishedToolNames'].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['agent'].includes(key))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type AgentCreated = Schema.Schema.Type<typeof AgentCreatedSchema>

export const AgentUpdatedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('agent.updated'),
  data: Schema.Struct({
    agent: Schema.Struct({
      id: Schema.String,
      displayName: Schema.String,
      publishedDigest: Schema.optionalKey(Schema.String),
      publishedToolNames: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  }),
})

export type AgentUpdatedInput = Schema.Schema.Type<typeof AgentUpdatedInputSchema>

export const AgentUpdatedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('agent.updated'),
    data: Schema.StructWithRest(
      Schema.Struct({
        agent: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            displayName: Schema.String,
            publishedDigest: Schema.optionalKey(Schema.String),
            publishedToolNames: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'displayName', 'publishedDigest', 'publishedToolNames'].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['agent'].includes(key))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type AgentUpdated = Schema.Schema.Type<typeof AgentUpdatedSchema>

export const AgentDeletedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('agent.deleted'),
  data: Schema.Struct({
    agent: Schema.Struct({
      id: Schema.String,
      displayName: Schema.String,
      publishedDigest: Schema.optionalKey(Schema.String),
      publishedToolNames: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  }),
})

export type AgentDeletedInput = Schema.Schema.Type<typeof AgentDeletedInputSchema>

export const AgentDeletedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('agent.deleted'),
    data: Schema.StructWithRest(
      Schema.Struct({
        agent: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            displayName: Schema.String,
            publishedDigest: Schema.optionalKey(Schema.String),
            publishedToolNames: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'displayName', 'publishedDigest', 'publishedToolNames'].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['agent'].includes(key))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type AgentDeleted = Schema.Schema.Type<typeof AgentDeletedSchema>

export const AgentPublishedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('agent.published'),
  data: Schema.Struct({
    agent: Schema.Struct({
      id: Schema.String,
      displayName: Schema.String,
      publishedDigest: Schema.optionalKey(Schema.String),
      publishedToolNames: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  }),
})

export type AgentPublishedInput = Schema.Schema.Type<typeof AgentPublishedInputSchema>

export const AgentPublishedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('agent.published'),
    data: Schema.StructWithRest(
      Schema.Struct({
        agent: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            displayName: Schema.String,
            publishedDigest: Schema.optionalKey(Schema.String),
            publishedToolNames: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'displayName', 'publishedDigest', 'publishedToolNames'].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['agent'].includes(key))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type AgentPublished = Schema.Schema.Type<typeof AgentPublishedSchema>

export const AgentUnpublishedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('agent.unpublished'),
  data: Schema.Struct({
    agent: Schema.Struct({
      id: Schema.String,
      displayName: Schema.String,
      publishedDigest: Schema.optionalKey(Schema.String),
      publishedToolNames: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  }),
})

export type AgentUnpublishedInput = Schema.Schema.Type<typeof AgentUnpublishedInputSchema>

export const AgentUnpublishedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('agent.unpublished'),
    data: Schema.StructWithRest(
      Schema.Struct({
        agent: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            displayName: Schema.String,
            publishedDigest: Schema.optionalKey(Schema.String),
            publishedToolNames: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'displayName', 'publishedDigest', 'publishedToolNames'].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['agent'].includes(key))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type AgentUnpublished = Schema.Schema.Type<typeof AgentUnpublishedSchema>

export const VariableUpsertedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('variable.upserted'),
  data: Schema.Struct({
    variable: Schema.Struct({
      id: Schema.String,
      name: Schema.String,
      created: Schema.String,
      updated: Schema.String,
    }),
    project: Schema.optionalKey(Schema.Struct({ displayName: Schema.String })),
  }),
})

export type VariableUpsertedInput = Schema.Schema.Type<typeof VariableUpsertedInputSchema>

export const VariableUpsertedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('variable.upserted'),
    data: Schema.StructWithRest(
      Schema.Struct({
        variable: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            name: Schema.String,
            created: Schema.String,
            updated: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'name', 'created', 'updated'].includes(key)),
          ),
        ),
        project: Schema.optionalKey(
          Schema.StructWithRest(Schema.Struct({ displayName: Schema.String }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['displayName'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['variable', 'project'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type VariableUpserted = Schema.Schema.Type<typeof VariableUpsertedSchema>

export const VariableDeletedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('variable.deleted'),
  data: Schema.Struct({
    variable: Schema.Struct({
      id: Schema.String,
      name: Schema.String,
      created: Schema.String,
      updated: Schema.String,
    }),
    project: Schema.optionalKey(Schema.Struct({ displayName: Schema.String })),
  }),
})

export type VariableDeletedInput = Schema.Schema.Type<typeof VariableDeletedInputSchema>

export const VariableDeletedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('variable.deleted'),
    data: Schema.StructWithRest(
      Schema.Struct({
        variable: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            name: Schema.String,
            created: Schema.String,
            updated: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'name', 'created', 'updated'].includes(key)),
          ),
        ),
        project: Schema.optionalKey(
          Schema.StructWithRest(Schema.Struct({ displayName: Schema.String }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['displayName'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['variable', 'project'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type VariableDeleted = Schema.Schema.Type<typeof VariableDeletedSchema>

export const VariableValueRevealedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('variable.value.revealed'),
  data: Schema.Struct({
    variable: Schema.Struct({
      id: Schema.String,
      name: Schema.String,
      created: Schema.String,
      updated: Schema.String,
    }),
    project: Schema.optionalKey(Schema.Struct({ displayName: Schema.String })),
  }),
})

export type VariableValueRevealedInput = Schema.Schema.Type<typeof VariableValueRevealedInputSchema>

export const VariableValueRevealedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('variable.value.revealed'),
    data: Schema.StructWithRest(
      Schema.Struct({
        variable: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            name: Schema.String,
            created: Schema.String,
            updated: Schema.String,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['id', 'name', 'created', 'updated'].includes(key)),
          ),
        ),
        project: Schema.optionalKey(
          Schema.StructWithRest(Schema.Struct({ displayName: Schema.String }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['displayName'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['variable', 'project'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type VariableValueRevealed = Schema.Schema.Type<typeof VariableValueRevealedSchema>

export const ProjectRoleUpdatedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('project.role.updated'),
  data: Schema.Struct({
    projectRole: Schema.Struct({
      id: Schema.String,
      created: Schema.String,
      updated: Schema.String,
      name: Schema.String,
      permissions: Schema.Array(Schema.String),
      platformId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    }),
  }),
})

export type ProjectRoleUpdatedInput = Schema.Schema.Type<typeof ProjectRoleUpdatedInputSchema>

export const ProjectRoleUpdatedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('project.role.updated'),
    data: Schema.StructWithRest(
      Schema.Struct({
        projectRole: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            created: Schema.String,
            updated: Schema.String,
            name: Schema.String,
            permissions: Schema.Array(Schema.String),
            platformId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'created', 'updated', 'name', 'permissions', 'platformId'].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['projectRole'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type ProjectRoleUpdated = Schema.Schema.Type<typeof ProjectRoleUpdatedSchema>

export const ProjectRoleDeletedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('project.role.deleted'),
  data: Schema.Struct({
    projectRole: Schema.Struct({
      id: Schema.String,
      created: Schema.String,
      updated: Schema.String,
      name: Schema.String,
      permissions: Schema.Array(Schema.String),
      platformId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    }),
  }),
})

export type ProjectRoleDeletedInput = Schema.Schema.Type<typeof ProjectRoleDeletedInputSchema>

export const ProjectRoleDeletedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('project.role.deleted'),
    data: Schema.StructWithRest(
      Schema.Struct({
        projectRole: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            created: Schema.String,
            updated: Schema.String,
            name: Schema.String,
            permissions: Schema.Array(Schema.String),
            platformId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['id', 'created', 'updated', 'name', 'permissions', 'platformId'].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['projectRole'].includes(key)),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type ProjectRoleDeleted = Schema.Schema.Type<typeof ProjectRoleDeletedSchema>

export const ProjectReplacedInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String,
  projectId: Schema.optionalKey(Schema.String),
  projectDisplayName: Schema.optionalKey(Schema.String),
  userId: Schema.optionalKey(Schema.String),
  userEmail: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  action: Schema.Literal('project.replaced'),
  data: Schema.Struct({
    sourceActivepiecesVersion: Schema.String,
    applied: Schema.Struct({
      flowsCreated: Schema.Number,
      flowsUpdated: Schema.Number,
      flowsDeleted: Schema.Number,
      flowsUnchanged: Schema.Number,
      tablesCreated: Schema.Number,
      tablesUpdated: Schema.Number,
      tablesDeleted: Schema.Number,
      tablesUnchanged: Schema.Number,
      foldersCreated: Schema.Number,
      foldersUpdated: Schema.Number,
      foldersDeleted: Schema.Number,
      foldersUnchanged: Schema.Number,
      connectionsCreated: Schema.Number,
      connectionsUpdated: Schema.Number,
      connectionsUnchanged: Schema.Number,
    }),
    failedCount: Schema.Number,
    outcome: Schema.Literals(['SUCCESS', 'PARTIAL_FAILURE']),
    durationMs: Schema.Number,
  }),
})

export type ProjectReplacedInput = Schema.Schema.Type<typeof ProjectReplacedInputSchema>

export const ProjectReplacedSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    created: Schema.String,
    updated: Schema.String,
    platformId: Schema.String,
    projectId: Schema.optionalKey(Schema.String),
    projectDisplayName: Schema.optionalKey(Schema.String),
    userId: Schema.optionalKey(Schema.String),
    userEmail: Schema.optionalKey(Schema.String),
    ip: Schema.optionalKey(Schema.String),
    action: Schema.Literal('project.replaced'),
    data: Schema.StructWithRest(
      Schema.Struct({
        sourceActivepiecesVersion: Schema.String,
        applied: Schema.StructWithRest(
          Schema.Struct({
            flowsCreated: Schema.Number,
            flowsUpdated: Schema.Number,
            flowsDeleted: Schema.Number,
            flowsUnchanged: Schema.Number,
            tablesCreated: Schema.Number,
            tablesUpdated: Schema.Number,
            tablesDeleted: Schema.Number,
            tablesUnchanged: Schema.Number,
            foldersCreated: Schema.Number,
            foldersUpdated: Schema.Number,
            foldersDeleted: Schema.Number,
            foldersUnchanged: Schema.Number,
            connectionsCreated: Schema.Number,
            connectionsUpdated: Schema.Number,
            connectionsUnchanged: Schema.Number,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'flowsCreated',
                'flowsUpdated',
                'flowsDeleted',
                'flowsUnchanged',
                'tablesCreated',
                'tablesUpdated',
                'tablesDeleted',
                'tablesUnchanged',
                'foldersCreated',
                'foldersUpdated',
                'foldersDeleted',
                'foldersUnchanged',
                'connectionsCreated',
                'connectionsUpdated',
                'connectionsUnchanged',
              ].includes(key),
            ),
          ),
        ),
        failedCount: Schema.Number,
        outcome: Schema.Literals(['SUCCESS', 'PARTIAL_FAILURE']),
        durationMs: Schema.Number,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['sourceActivepiecesVersion', 'applied', 'failedCount', 'outcome', 'durationMs'].includes(
            key,
          ),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'id',
        'created',
        'updated',
        'platformId',
        'projectId',
        'projectDisplayName',
        'userId',
        'userEmail',
        'ip',
        'action',
        'data',
      ].includes(key),
    ),
  ),
)

export type ProjectReplaced = Schema.Schema.Type<typeof ProjectReplacedSchema>

export const ApiKeySecurityScheme = {
  type: 'http',
  description: 'Use your api key generated from the admin console',
  scheme: 'bearer',
}

export const getV1FoldersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
})

export const postV1FoldersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ displayName: Schema.String, projectId: Schema.String }),
  ),
})

export const getV1FoldersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postV1FoldersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Struct({ displayName: Schema.String })),
})

export const deleteV1FoldersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getV1FlowsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      folderId: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.String,
              created: Schema.String,
              updated: Schema.String,
              projectId: Schema.String,
              externalId: Schema.String,
              ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              status: Schema.Literals(['ENABLED', 'DISABLED']),
              publishedVersionId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              metadata: Schema.optionalKey(
                Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
              ),
              operationStatus: Schema.Literals(['NONE', 'DELETING', 'ENABLING', 'DISABLING']),
              timeSavedPerRun: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
              templateId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              version: Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.String,
                  created: Schema.String,
                  updated: Schema.String,
                  flowId: Schema.String,
                  displayName: Schema.String,
                  trigger: Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                        valid: Schema.Boolean,
                        displayName: Schema.String,
                        nextAction: Schema.optionalKey(Schema.Unknown),
                        lastUpdatedDate: Schema.String,
                        type: Schema.Literal('PIECE_TRIGGER'),
                        settings: Schema.StructWithRest(
                          Schema.Struct({
                            sampleData: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  sampleDataFileId: Schema.optionalKey(Schema.String),
                                  sampleDataInputFileId: Schema.optionalKey(Schema.String),
                                  lastTestDate: Schema.optionalKey(Schema.String),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    [
                                      'sampleDataFileId',
                                      'sampleDataInputFileId',
                                      'lastTestDate',
                                    ].includes(key),
                                  ),
                                ),
                              ),
                            ),
                            propertySettings: Schema.Record(
                              Schema.String,
                              Schema.StructWithRest(
                                Schema.Struct({
                                  type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                                  schema: Schema.optionalKey(Schema.Unknown),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['type', 'schema'].includes(key),
                                  ),
                                ),
                              ),
                            ),
                            customLogoUrl: Schema.optionalKey(Schema.String),
                            pieceName: Schema.String,
                            pieceVersion: Schema.String.check(
                              Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                            ),
                            triggerName: Schema.optionalKey(Schema.String),
                            input: Schema.Record(Schema.String, Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'sampleData',
                                'propertySettings',
                                'customLogoUrl',
                                'pieceName',
                                'pieceVersion',
                                'triggerName',
                                'input',
                              ].includes(key),
                            ),
                          ),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'name',
                            'valid',
                            'displayName',
                            'nextAction',
                            'lastUpdatedDate',
                            'type',
                            'settings',
                          ].includes(key),
                        ),
                      ),
                    ),
                    Schema.StructWithRest(
                      Schema.Struct({
                        name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                        valid: Schema.Boolean,
                        displayName: Schema.String,
                        nextAction: Schema.optionalKey(Schema.Unknown),
                        lastUpdatedDate: Schema.String,
                        type: Schema.Literal('EMPTY'),
                        settings: Schema.Unknown,
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'name',
                            'valid',
                            'displayName',
                            'nextAction',
                            'lastUpdatedDate',
                            'type',
                            'settings',
                          ].includes(key),
                        ),
                      ),
                    ),
                  ]),
                  updatedBy: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                  valid: Schema.Boolean,
                  schemaVersion: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                  agentIds: Schema.Array(Schema.String),
                  state: Schema.Literals(['LOCKED', 'DRAFT']),
                  connectionIds: Schema.Array(Schema.String),
                  backupFiles: Schema.optionalKey(
                    Schema.Union([Schema.Record(Schema.String, Schema.String), Schema.Null]),
                  ),
                  notes: Schema.Array(
                    Schema.StructWithRest(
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
                        position: Schema.StructWithRest(
                          Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['x', 'y'].includes(key)),
                          ),
                        ),
                        size: Schema.StructWithRest(
                          Schema.Struct({ width: Schema.Number, height: Schema.Number }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['width', 'height'].includes(key)),
                          ),
                        ),
                        createdAt: Schema.String,
                        updatedAt: Schema.String,
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'id',
                            'content',
                            'ownerId',
                            'color',
                            'position',
                            'size',
                            'createdAt',
                            'updatedAt',
                          ].includes(key),
                        ),
                      ),
                    ),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'id',
                      'created',
                      'updated',
                      'flowId',
                      'displayName',
                      'trigger',
                      'updatedBy',
                      'valid',
                      'schemaVersion',
                      'agentIds',
                      'state',
                      'connectionIds',
                      'backupFiles',
                      'notes',
                    ].includes(key),
                  ),
                ),
              ),
              triggerSource: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    schedule: Schema.optionalKey(
                      Schema.Union([
                        Schema.StructWithRest(
                          Schema.Struct({
                            type: Schema.Literal('CRON_EXPRESSION'),
                            cronExpression: Schema.String,
                            timezone: Schema.String,
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['type', 'cronExpression', 'timezone'].includes(key),
                            ),
                          ),
                        ),
                        Schema.Null,
                      ]),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['schedule'].includes(key)),
                  ),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'id',
                  'created',
                  'updated',
                  'projectId',
                  'externalId',
                  'ownerId',
                  'folderId',
                  'status',
                  'publishedVersionId',
                  'metadata',
                  'operationStatus',
                  'timeSavedPerRun',
                  'templateId',
                  'version',
                  'triggerSource',
                ].includes(key),
              ),
            ),
          ),
        ),
        next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
      ),
    ),
  ),
})

export const postV1FlowsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      displayName: Schema.String,
      folderId: Schema.optionalKey(Schema.String),
      folderName: Schema.optionalKey(Schema.String),
      projectId: Schema.String,
      templateId: Schema.optionalKey(Schema.String),
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.String,
        created: Schema.String,
        updated: Schema.String,
        projectId: Schema.String,
        externalId: Schema.String,
        ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        status: Schema.Literals(['ENABLED', 'DISABLED']),
        publishedVersionId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        metadata: Schema.optionalKey(
          Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
        ),
        operationStatus: Schema.Literals(['NONE', 'DELETING', 'ENABLING', 'DISABLING']),
        timeSavedPerRun: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
        templateId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        version: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            created: Schema.String,
            updated: Schema.String,
            flowId: Schema.String,
            displayName: Schema.String,
            trigger: Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: Schema.Boolean,
                  displayName: Schema.String,
                  nextAction: Schema.optionalKey(Schema.Unknown),
                  lastUpdatedDate: Schema.String,
                  type: Schema.Literal('PIECE_TRIGGER'),
                  settings: Schema.StructWithRest(
                    Schema.Struct({
                      sampleData: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            sampleDataFileId: Schema.optionalKey(Schema.String),
                            sampleDataInputFileId: Schema.optionalKey(Schema.String),
                            lastTestDate: Schema.optionalKey(Schema.String),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'sampleDataFileId',
                                'sampleDataInputFileId',
                                'lastTestDate',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      propertySettings: Schema.Record(
                        Schema.String,
                        Schema.StructWithRest(
                          Schema.Struct({
                            type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                            schema: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['type', 'schema'].includes(key)),
                          ),
                        ),
                      ),
                      customLogoUrl: Schema.optionalKey(Schema.String),
                      pieceName: Schema.String,
                      pieceVersion: Schema.String.check(
                        Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                      ),
                      triggerName: Schema.optionalKey(Schema.String),
                      input: Schema.Record(Schema.String, Schema.Unknown),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'sampleData',
                          'propertySettings',
                          'customLogoUrl',
                          'pieceName',
                          'pieceVersion',
                          'triggerName',
                          'input',
                        ].includes(key),
                      ),
                    ),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'name',
                      'valid',
                      'displayName',
                      'nextAction',
                      'lastUpdatedDate',
                      'type',
                      'settings',
                    ].includes(key),
                  ),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: Schema.Boolean,
                  displayName: Schema.String,
                  nextAction: Schema.optionalKey(Schema.Unknown),
                  lastUpdatedDate: Schema.String,
                  type: Schema.Literal('EMPTY'),
                  settings: Schema.Unknown,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'name',
                      'valid',
                      'displayName',
                      'nextAction',
                      'lastUpdatedDate',
                      'type',
                      'settings',
                    ].includes(key),
                  ),
                ),
              ),
            ]),
            updatedBy: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            valid: Schema.Boolean,
            schemaVersion: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            agentIds: Schema.Array(Schema.String),
            state: Schema.Literals(['LOCKED', 'DRAFT']),
            connectionIds: Schema.Array(Schema.String),
            backupFiles: Schema.optionalKey(
              Schema.Union([Schema.Record(Schema.String, Schema.String), Schema.Null]),
            ),
            notes: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.String,
                  content: Schema.String,
                  ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                  color: Schema.Literals(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                  position: Schema.StructWithRest(
                    Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['x', 'y'].includes(key)),
                    ),
                  ),
                  size: Schema.StructWithRest(
                    Schema.Struct({ width: Schema.Number, height: Schema.Number }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['width', 'height'].includes(key)),
                    ),
                  ),
                  createdAt: Schema.String,
                  updatedAt: Schema.String,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'id',
                      'content',
                      'ownerId',
                      'color',
                      'position',
                      'size',
                      'createdAt',
                      'updatedAt',
                    ].includes(key),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'created',
                'updated',
                'flowId',
                'displayName',
                'trigger',
                'updatedBy',
                'valid',
                'schemaVersion',
                'agentIds',
                'state',
                'connectionIds',
                'backupFiles',
                'notes',
              ].includes(key),
            ),
          ),
        ),
        triggerSource: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              schedule: Schema.optionalKey(
                Schema.Union([
                  Schema.StructWithRest(
                    Schema.Struct({
                      type: Schema.Literal('CRON_EXPRESSION'),
                      cronExpression: Schema.String,
                      timezone: Schema.String,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['type', 'cronExpression', 'timezone'].includes(key),
                      ),
                    ),
                  ),
                  Schema.Null,
                ]),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['schedule'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'created',
            'updated',
            'projectId',
            'externalId',
            'ownerId',
            'folderId',
            'status',
            'publishedVersionId',
            'metadata',
            'operationStatus',
            'timeSavedPerRun',
            'templateId',
            'version',
            'triggerSource',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const getV1FlowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.String,
        created: Schema.String,
        updated: Schema.String,
        projectId: Schema.String,
        externalId: Schema.String,
        ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        status: Schema.Literals(['ENABLED', 'DISABLED']),
        publishedVersionId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        metadata: Schema.optionalKey(
          Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
        ),
        operationStatus: Schema.Literals(['NONE', 'DELETING', 'ENABLING', 'DISABLING']),
        timeSavedPerRun: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
        templateId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        version: Schema.StructWithRest(
          Schema.Struct({
            id: Schema.String,
            created: Schema.String,
            updated: Schema.String,
            flowId: Schema.String,
            displayName: Schema.String,
            trigger: Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({
                  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: Schema.Boolean,
                  displayName: Schema.String,
                  nextAction: Schema.optionalKey(Schema.Unknown),
                  lastUpdatedDate: Schema.String,
                  type: Schema.Literal('PIECE_TRIGGER'),
                  settings: Schema.StructWithRest(
                    Schema.Struct({
                      sampleData: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            sampleDataFileId: Schema.optionalKey(Schema.String),
                            sampleDataInputFileId: Schema.optionalKey(Schema.String),
                            lastTestDate: Schema.optionalKey(Schema.String),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'sampleDataFileId',
                                'sampleDataInputFileId',
                                'lastTestDate',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      propertySettings: Schema.Record(
                        Schema.String,
                        Schema.StructWithRest(
                          Schema.Struct({
                            type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                            schema: Schema.optionalKey(Schema.Unknown),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['type', 'schema'].includes(key)),
                          ),
                        ),
                      ),
                      customLogoUrl: Schema.optionalKey(Schema.String),
                      pieceName: Schema.String,
                      pieceVersion: Schema.String.check(
                        Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                      ),
                      triggerName: Schema.optionalKey(Schema.String),
                      input: Schema.Record(Schema.String, Schema.Unknown),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'sampleData',
                          'propertySettings',
                          'customLogoUrl',
                          'pieceName',
                          'pieceVersion',
                          'triggerName',
                          'input',
                        ].includes(key),
                      ),
                    ),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'name',
                      'valid',
                      'displayName',
                      'nextAction',
                      'lastUpdatedDate',
                      'type',
                      'settings',
                    ].includes(key),
                  ),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: Schema.Boolean,
                  displayName: Schema.String,
                  nextAction: Schema.optionalKey(Schema.Unknown),
                  lastUpdatedDate: Schema.String,
                  type: Schema.Literal('EMPTY'),
                  settings: Schema.Unknown,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'name',
                      'valid',
                      'displayName',
                      'nextAction',
                      'lastUpdatedDate',
                      'type',
                      'settings',
                    ].includes(key),
                  ),
                ),
              ),
            ]),
            updatedBy: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            valid: Schema.Boolean,
            schemaVersion: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            agentIds: Schema.Array(Schema.String),
            state: Schema.Literals(['LOCKED', 'DRAFT']),
            connectionIds: Schema.Array(Schema.String),
            backupFiles: Schema.optionalKey(
              Schema.Union([Schema.Record(Schema.String, Schema.String), Schema.Null]),
            ),
            notes: Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.String,
                  content: Schema.String,
                  ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                  color: Schema.Literals(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                  position: Schema.StructWithRest(
                    Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['x', 'y'].includes(key)),
                    ),
                  ),
                  size: Schema.StructWithRest(
                    Schema.Struct({ width: Schema.Number, height: Schema.Number }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['width', 'height'].includes(key)),
                    ),
                  ),
                  createdAt: Schema.String,
                  updatedAt: Schema.String,
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'id',
                      'content',
                      'ownerId',
                      'color',
                      'position',
                      'size',
                      'createdAt',
                      'updatedAt',
                    ].includes(key),
                  ),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'id',
                'created',
                'updated',
                'flowId',
                'displayName',
                'trigger',
                'updatedBy',
                'valid',
                'schemaVersion',
                'agentIds',
                'state',
                'connectionIds',
                'backupFiles',
                'notes',
              ].includes(key),
            ),
          ),
        ),
        triggerSource: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              schedule: Schema.optionalKey(
                Schema.Union([
                  Schema.StructWithRest(
                    Schema.Struct({
                      type: Schema.Literal('CRON_EXPRESSION'),
                      cronExpression: Schema.String,
                      timezone: Schema.String,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['type', 'cronExpression', 'timezone'].includes(key),
                      ),
                    ),
                  ),
                  Schema.Null,
                ]),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['schedule'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'created',
            'updated',
            'projectId',
            'externalId',
            'ownerId',
            'folderId',
            'status',
            'publishedVersionId',
            'metadata',
            'operationStatus',
            'timeSavedPerRun',
            'templateId',
            'version',
            'triggerSource',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const postV1FlowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(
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
      Schema.Struct({ type: Schema.Literal('LOCK_FLOW'), request: Schema.Struct({}) }).annotate({
        description: 'Lock Flow',
      }),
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
                  color: Schema.Literals(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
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
})

export const deleteV1FlowsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getV1FlowsIdTemplateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.String,
        type: Schema.Literals(['OFFICIAL', 'SHARED', 'CUSTOM']),
        summary: Schema.String,
        description: Schema.String,
        tags: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              title: Schema.String,
              color: Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/)),
              icon: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['title', 'color', 'icon'].includes(key)),
            ),
          ),
        ),
        blogUrl: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        metadata: Schema.optionalKey(
          Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
        ),
        author: Schema.String,
        categories: Schema.Array(Schema.String),
        pieces: Schema.Array(Schema.String),
        flows: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                displayName: Schema.String,
                trigger: Schema.Union([
                  Schema.StructWithRest(
                    Schema.Struct({
                      name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                      valid: Schema.Boolean,
                      displayName: Schema.String,
                      nextAction: Schema.optionalKey(Schema.Unknown),
                      lastUpdatedDate: Schema.String,
                      type: Schema.Literal('PIECE_TRIGGER'),
                      settings: Schema.StructWithRest(
                        Schema.Struct({
                          sampleData: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                sampleDataFileId: Schema.optionalKey(Schema.String),
                                sampleDataInputFileId: Schema.optionalKey(Schema.String),
                                lastTestDate: Schema.optionalKey(Schema.String),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'sampleDataFileId',
                                    'sampleDataInputFileId',
                                    'lastTestDate',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          ),
                          propertySettings: Schema.Record(
                            Schema.String,
                            Schema.StructWithRest(
                              Schema.Struct({
                                type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                                schema: Schema.optionalKey(Schema.Unknown),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) => ['type', 'schema'].includes(key)),
                              ),
                            ),
                          ),
                          customLogoUrl: Schema.optionalKey(Schema.String),
                          pieceName: Schema.String,
                          pieceVersion: Schema.String.check(
                            Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                          ),
                          triggerName: Schema.optionalKey(Schema.String),
                          input: Schema.Record(Schema.String, Schema.Unknown),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'sampleData',
                              'propertySettings',
                              'customLogoUrl',
                              'pieceName',
                              'pieceVersion',
                              'triggerName',
                              'input',
                            ].includes(key),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'name',
                          'valid',
                          'displayName',
                          'nextAction',
                          'lastUpdatedDate',
                          'type',
                          'settings',
                        ].includes(key),
                      ),
                    ),
                  ),
                  Schema.StructWithRest(
                    Schema.Struct({
                      name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                      valid: Schema.Boolean,
                      displayName: Schema.String,
                      nextAction: Schema.optionalKey(Schema.Unknown),
                      lastUpdatedDate: Schema.String,
                      type: Schema.Literal('EMPTY'),
                      settings: Schema.Unknown,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'name',
                          'valid',
                          'displayName',
                          'nextAction',
                          'lastUpdatedDate',
                          'type',
                          'settings',
                        ].includes(key),
                      ),
                    ),
                  ),
                ]),
                valid: Schema.Boolean,
                schemaVersion: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                description: Schema.optionalKey(Schema.String),
                notes: Schema.optionalKey(
                  Schema.Array(
                    Schema.StructWithRest(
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
                        position: Schema.StructWithRest(
                          Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['x', 'y'].includes(key)),
                          ),
                        ),
                        size: Schema.StructWithRest(
                          Schema.Struct({ width: Schema.Number, height: Schema.Number }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['width', 'height'].includes(key)),
                          ),
                        ),
                        createdAt: Schema.String,
                        updatedAt: Schema.String,
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'id',
                            'content',
                            'ownerId',
                            'color',
                            'position',
                            'size',
                            'createdAt',
                            'updatedAt',
                          ].includes(key),
                        ),
                      ),
                    ),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'displayName',
                    'trigger',
                    'valid',
                    'schemaVersion',
                    'description',
                    'notes',
                  ].includes(key),
                ),
              ),
            ),
          ),
        ),
        tables: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                name: Schema.String,
                externalId: Schema.String,
                fields: Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      name: Schema.String,
                      type: Schema.String,
                      data: Schema.optionalKey(
                        Schema.Union([
                          Schema.StructWithRest(
                            Schema.Struct({
                              options: Schema.Array(
                                Schema.StructWithRest(Schema.Struct({ value: Schema.String }), [
                                  Schema.Record(Schema.String, Schema.Unknown),
                                ]).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) => ['value'].includes(key)),
                                  ),
                                ),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['options'].includes(key)),
                            ),
                          ),
                          Schema.Null,
                        ]),
                      ),
                      externalId: Schema.String,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['name', 'type', 'data', 'externalId'].includes(key),
                      ),
                    ),
                  ),
                ),
                status: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                trigger: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                data: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        type: Schema.Literal('CSV'),
                        rows: Schema.Array(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({ fieldId: Schema.String, value: Schema.String }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['fieldId', 'value'].includes(key),
                                ),
                              ),
                            ),
                          ),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['type', 'rows'].includes(key)),
                      ),
                    ),
                    Schema.Null,
                  ]),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['name', 'externalId', 'fields', 'status', 'trigger', 'data'].includes(key),
                ),
              ),
            ),
          ),
        ),
        status: Schema.Literals(['PUBLISHED', 'ARCHIVED']),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'name',
            'type',
            'summary',
            'description',
            'tags',
            'blogUrl',
            'metadata',
            'author',
            'categories',
            'pieces',
            'flows',
            'tables',
            'status',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const postV1SampleDataTestStepHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String,
      flowVersionId: Schema.String,
      stepName: Schema.String,
    }),
  ),
})

export const getV1SampleDataHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      flowId: Schema.String,
      flowVersionId: Schema.String,
      stepName: Schema.String,
      projectId: Schema.String,
      type: Schema.Literals(['INPUT', 'OUTPUT']),
    }),
  ),
})

export const getV1FlowRunsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      flowId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)))),
        ),
      ),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)))),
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.String,
              created: Schema.String,
              updated: Schema.String,
              projectId: Schema.String,
              flowId: Schema.String,
              parentRunId: Schema.optionalKey(Schema.String),
              failParentOnFailure: Schema.Boolean,
              triggeredBy: Schema.optionalKey(Schema.String),
              tags: Schema.optionalKey(Schema.Array(Schema.String)),
              flowVersionId: Schema.String,
              flowVersion: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({ displayName: Schema.optionalKey(Schema.String) }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['displayName'].includes(key)),
                  ),
                ),
              ),
              logsFileId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              status: Schema.Literals([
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
              startTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              finishTime: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              environment: Schema.Literals(['PRODUCTION', 'TESTING']),
              failedStep: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({ name: Schema.String, displayName: Schema.String }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['name', 'displayName'].includes(key)),
                  ),
                ),
              ),
              stepNameToTest: Schema.optionalKey(Schema.String),
              archivedAt: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              stepsCount: Schema.optionalKey(Schema.Number),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'id',
                  'created',
                  'updated',
                  'projectId',
                  'flowId',
                  'parentRunId',
                  'failParentOnFailure',
                  'triggeredBy',
                  'tags',
                  'flowVersionId',
                  'flowVersion',
                  'logsFileId',
                  'status',
                  'startTime',
                  'finishTime',
                  'environment',
                  'failedStep',
                  'stepNameToTest',
                  'archivedAt',
                  'stepsCount',
                ].includes(key),
              ),
            ),
          ),
        ),
        next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
      ),
    ),
  ),
})

export const getV1FlowRunsCountByStatusHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
      createdAfter: Schema.optionalKey(Schema.String),
      createdBefore: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              status: Schema.Literals([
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
              count: Schema.Number,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['status', 'count'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['data'].includes(key))),
    ),
  ),
})

export const getV1FlowRunsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(FlowRunSchema),
})

export const postV1FlowRunsCancelHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
})

export const getV1AppConnectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      projectId: Schema.String,
      scope: Schema.optionalKey(Schema.Literals(['PROJECT', 'PLATFORM'])),
      pieceName: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['ACTIVE', 'MISSING', 'ERROR']))),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(AppConnectionSchema),
        next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
      ),
    ),
  ),
})

export const postV1AppConnectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
})

export const getV1AppConnectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(AppConnectionSchema),
})

export const postV1AppConnectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      displayName: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
    }),
  ),
})

export const deleteV1AppConnectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getV1AppConnectionsOwnersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              firstName: Schema.String,
              lastName: Schema.String,
              email: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['firstName', 'lastName', 'email'].includes(key)),
            ),
          ),
        ),
        next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
      ),
    ),
  ),
})

export const postV1AppConnectionsReplaceHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      sourceAppConnectionId: Schema.String,
      targetAppConnectionId: Schema.String,
      projectId: Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postV1AppConnectionsOauth2AuthorizationUrlHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      pieceName: Schema.String,
      pieceVersion: Schema.optionalKey(Schema.String),
      projectId: Schema.optionalKey(Schema.String),
      clientId: Schema.String,
      redirectUrl: Schema.String,
      props: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        authorizationUrl: Schema.String,
        codeVerifier: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['authorizationUrl', 'codeVerifier'].includes(key)),
      ),
    ),
  ),
})

export const getV1VariablesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String,
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(VariableSchema),
        next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
      ),
    ),
  ),
})

export const postV1VariablesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(VariableSchema),
})

export const postV1VariablesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(VariableSchema),
})

export const deleteV1VariablesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getV1PlatformsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        federatedAuthProviders: Schema.optionalKey(
          Schema.Union([
            Schema.StructWithRest(
              Schema.Struct({
                saml: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(Schema.Struct({}), [
                      Schema.Record(Schema.String, Schema.Unknown),
                    ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                    Schema.Null,
                  ]),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['saml'].includes(key)),
              ),
            ),
            Schema.Null,
          ]),
        ),
        plan: Schema.StructWithRest(
          Schema.Struct({
            plan: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            includedAiCredits: Schema.Number,
            lastFreeAiCreditsRenewalDate: Schema.optionalKey(
              Schema.Union([Schema.String, Schema.Null]),
            ),
            tablesEnabled: Schema.Boolean,
            eventStreamingEnabled: Schema.Boolean,
            aiCreditsAutoTopUpState: Schema.Literals(['enabled', 'disabled']),
            aiCreditsAutoTopUpThreshold: Schema.optionalKey(
              Schema.Union([Schema.Number, Schema.Null]),
            ),
            aiCreditsAutoTopUpCreditsToAdd: Schema.optionalKey(
              Schema.Union([Schema.Number, Schema.Null]),
            ),
            maxAutoTopUpCreditsMonthly: Schema.optionalKey(
              Schema.Union([Schema.Number, Schema.Null]),
            ),
            environmentsEnabled: Schema.Boolean,
            analyticsEnabled: Schema.Boolean,
            showPoweredBy: Schema.Boolean,
            auditLogEnabled: Schema.Boolean,
            embeddingEnabled: Schema.Boolean,
            agentsEnabled: Schema.Boolean,
            aiProvidersEnabled: Schema.Boolean,
            chatEnabled: Schema.Boolean,
            managePiecesEnabled: Schema.Boolean,
            manageTemplatesEnabled: Schema.Boolean,
            customAppearanceEnabled: Schema.Boolean,
            teamProjectsLimit: Schema.Literals(['NONE', 'ONE', 'UNLIMITED']),
            projectRolesEnabled: Schema.Boolean,
            globalConnectionsEnabled: Schema.Boolean,
            customRolesEnabled: Schema.Boolean,
            apiKeysEnabled: Schema.Boolean,
            ssoEnabled: Schema.Boolean,
            secretManagersEnabled: Schema.Boolean,
            scimEnabled: Schema.Boolean,
            licenseKey: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            licenseExpiresAt: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            stripeCustomerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            stripeSubscriptionId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            stripeSubscriptionStatus: Schema.optionalKey(
              Schema.Union([Schema.String, Schema.Null]),
            ),
            stripeSubscriptionStartDate: Schema.optionalKey(
              Schema.Union([Schema.Number, Schema.Null]),
            ),
            stripeSubscriptionEndDate: Schema.optionalKey(
              Schema.Union([Schema.Number, Schema.Null]),
            ),
            stripeSubscriptionCancelDate: Schema.optionalKey(
              Schema.Union([Schema.Number, Schema.Null]),
            ),
            projectsLimit: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
            activeFlowsLimit: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
            dedicatedWorkers: Schema.optionalKey(
              Schema.Union([
                Schema.StructWithRest(Schema.Struct({ trustedEnvironment: Schema.Boolean }), [
                  Schema.Record(Schema.String, Schema.Unknown),
                ]).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['trustedEnvironment'].includes(key)),
                  ),
                ),
                Schema.Null,
              ]),
            ),
            canary: Schema.Boolean,
            customDomainsEnabled: Schema.Boolean,
            workerGroupId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'plan',
                'includedAiCredits',
                'lastFreeAiCreditsRenewalDate',
                'tablesEnabled',
                'eventStreamingEnabled',
                'aiCreditsAutoTopUpState',
                'aiCreditsAutoTopUpThreshold',
                'aiCreditsAutoTopUpCreditsToAdd',
                'maxAutoTopUpCreditsMonthly',
                'environmentsEnabled',
                'analyticsEnabled',
                'showPoweredBy',
                'auditLogEnabled',
                'embeddingEnabled',
                'agentsEnabled',
                'aiProvidersEnabled',
                'chatEnabled',
                'managePiecesEnabled',
                'manageTemplatesEnabled',
                'customAppearanceEnabled',
                'teamProjectsLimit',
                'projectRolesEnabled',
                'globalConnectionsEnabled',
                'customRolesEnabled',
                'apiKeysEnabled',
                'ssoEnabled',
                'secretManagersEnabled',
                'scimEnabled',
                'licenseKey',
                'licenseExpiresAt',
                'stripeCustomerId',
                'stripeSubscriptionId',
                'stripeSubscriptionStatus',
                'stripeSubscriptionStartDate',
                'stripeSubscriptionEndDate',
                'stripeSubscriptionCancelDate',
                'projectsLimit',
                'activeFlowsLimit',
                'dedicatedWorkers',
                'canary',
                'customDomainsEnabled',
                'workerGroupId',
              ].includes(key),
            ),
          ),
        ),
        usage: Schema.optionalKey(
          Schema.StructWithRest(
            Schema.Struct({
              totalAiCreditsUsed: Schema.Number,
              totalAiCreditsUsedThisMonth: Schema.Number,
              aiCreditsRemaining: Schema.Number,
              aiCreditsLimit: Schema.Number,
              activeFlows: Schema.Number,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'totalAiCreditsUsed',
                  'totalAiCreditsUsedThisMonth',
                  'aiCreditsRemaining',
                  'aiCreditsLimit',
                  'activeFlows',
                ].includes(key),
              ),
            ),
          ),
        ),
        id: Schema.String,
        created: Schema.String,
        updated: Schema.String,
        ownerId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
        name: Schema.String,
        primaryColor: Schema.String,
        logoIconUrl: Schema.String,
        fullLogoUrl: Schema.String,
        favIconUrl: Schema.String,
        filteredPieceNames: Schema.Array(Schema.String),
        filteredPieceBehavior: Schema.Literals(['ALLOWED', 'BLOCKED']),
        cloudAuthEnabled: Schema.Boolean,
        googleAuthEnabled: Schema.Boolean,
        enforceAllowedAuthDomains: Schema.Boolean,
        allowedAuthDomains: Schema.Array(Schema.String),
        allowedEmbedOrigins: Schema.Array(Schema.String),
        ssoDomain: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        ssoDomainVerification: Schema.optionalKey(
          Schema.Union([
            Schema.StructWithRest(
              Schema.Struct({
                status: Schema.Literals(['PENDING_VERIFICATION', 'VERIFIED']),
                record: Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('TXT'),
                    name: Schema.String,
                    value: Schema.String,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) => ['type', 'name', 'value'].includes(key)),
                  ),
                ),
                createdAt: Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['status', 'record', 'createdAt'].includes(key)),
              ),
            ),
            Schema.Null,
          ]),
        ),
        emailAuthEnabled: Schema.Boolean,
        pinnedPieces: Schema.Array(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'federatedAuthProviders',
            'plan',
            'usage',
            'id',
            'created',
            'updated',
            'ownerId',
            'name',
            'primaryColor',
            'logoIconUrl',
            'fullLogoUrl',
            'favIconUrl',
            'filteredPieceNames',
            'filteredPieceBehavior',
            'cloudAuthEnabled',
            'googleAuthEnabled',
            'enforceAllowedAuthDomains',
            'allowedAuthDomains',
            'allowedEmbedOrigins',
            'ssoDomain',
            'ssoDomainVerification',
            'emailAuthEnabled',
            'pinnedPieces',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const getV1ProjectsProjectIdMcpServerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
})

export const postV1ProjectsProjectIdMcpServerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ disabledTools: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
})

export const postV1ProjectsProjectIdMcpServerRotateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const getV1McpServerHandler = defineHandler({})

export const postV1McpServerHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ disabledTools: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
})

export const postV1McpServerRotateHandler = defineHandler({})

export const postV1McpOauthApproveHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ authRequestId: Schema.String, projectId: Schema.optionalKey(Schema.String) }),
  ),
})

export const postV1ProjectsProjectIdAgentToolsMcpValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(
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
})

export const getV1UsersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(UserSchema),
        next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
      ),
    ),
  ),
})

export const getV1UsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.String,
        email: Schema.String,
        firstName: Schema.String,
        status: Schema.Literals(['ACTIVE', 'INACTIVE']),
        externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        platformId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        platformRole: Schema.Literals(['ADMIN', 'MEMBER', 'OPERATOR']),
        lastName: Schema.String,
        created: Schema.String,
        updated: Schema.String,
        lastActiveDate: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        imageUrl: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        badges: Schema.Array(
          Schema.StructWithRest(Schema.Struct({ name: Schema.String, created: Schema.String }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['name', 'created'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'email',
            'firstName',
            'status',
            'externalId',
            'platformId',
            'platformRole',
            'lastName',
            'created',
            'updated',
            'lastActiveDate',
            'imageUrl',
            'badges',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const postV1UsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.Literals(['ACTIVE', 'INACTIVE'])),
      platformRole: Schema.optionalKey(Schema.Literals(['ADMIN', 'MEMBER', 'OPERATOR'])),
      externalId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UserSchema),
})

export const deleteV1UsersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getV1UserInvitationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(UserInvitationSchema),
        next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
      ),
    ),
  ),
})

export const postV1UserInvitationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.String,
        created: Schema.String,
        updated: Schema.String,
        email: Schema.String,
        status: Schema.Literals(['PENDING', 'ACCEPTED']),
        type: Schema.Literals(['PLATFORM', 'PROJECT']),
        platformId: Schema.String,
        platformRole: Schema.optionalKey(
          Schema.Union([Schema.Literals(['ADMIN', 'MEMBER', 'OPERATOR']), Schema.Null]),
        ),
        projectId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        projectRoleId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        projectRole: Schema.optionalKey(
          Schema.Union([
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.String,
                created: Schema.String,
                updated: Schema.String,
                name: Schema.String,
                permissions: Schema.Array(Schema.String),
                platformId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                type: Schema.String,
                userCount: Schema.optionalKey(Schema.Number),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'id',
                    'created',
                    'updated',
                    'name',
                    'permissions',
                    'platformId',
                    'type',
                    'userCount',
                  ].includes(key),
                ),
              ),
            ),
            Schema.Null,
          ]),
        ),
        link: Schema.optionalKey(Schema.String),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'created',
            'updated',
            'email',
            'status',
            'type',
            'platformId',
            'platformRole',
            'projectId',
            'projectRoleId',
            'projectRole',
            'link',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const deleteV1UserInvitationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getV1WorkerMachinesQueueMetricsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        queues: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({ name: Schema.String, waiting: Schema.Number, active: Schema.Number }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['name', 'waiting', 'active'].includes(key)),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['queues'].includes(key))),
    ),
  ),
})

export const getV1TablesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.String,
        created: Schema.String,
        updated: Schema.String,
        name: Schema.String,
        folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        projectId: Schema.String,
        externalId: Schema.String,
        status: Schema.optionalKey(
          Schema.Union([Schema.Literals(['ENABLED', 'DISABLED']), Schema.Null]),
        ),
        trigger: Schema.optionalKey(
          Schema.Union([Schema.Literals(['ON_NEW_RECORD', 'ON_UPDATE_RECORD']), Schema.Null]),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'created',
            'updated',
            'name',
            'folderId',
            'projectId',
            'externalId',
            'status',
            'trigger',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const postV1TablesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      trigger: Schema.optionalKey(Schema.Literals(['ON_NEW_RECORD', 'ON_UPDATE_RECORD'])),
      status: Schema.optionalKey(Schema.Literals(['ENABLED', 'DISABLED'])),
      folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    }),
  ),
})

export const deleteV1TablesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getV1TablesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String,
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      folderId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.String,
              created: Schema.String,
              updated: Schema.String,
              name: Schema.String,
              folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              projectId: Schema.String,
              externalId: Schema.String,
              status: Schema.optionalKey(
                Schema.Union([Schema.Literals(['ENABLED', 'DISABLED']), Schema.Null]),
              ),
              trigger: Schema.optionalKey(
                Schema.Union([Schema.Literals(['ON_NEW_RECORD', 'ON_UPDATE_RECORD']), Schema.Null]),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'id',
                  'created',
                  'updated',
                  'name',
                  'folderId',
                  'projectId',
                  'externalId',
                  'status',
                  'trigger',
                ].includes(key),
              ),
            ),
          ),
        ),
        next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
      ),
    ),
  ),
})

export const getV1TablesIdTemplateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        name: Schema.String,
        type: Schema.Literals(['OFFICIAL', 'SHARED', 'CUSTOM']),
        summary: Schema.String,
        description: Schema.String,
        tags: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              title: Schema.String,
              color: Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/)),
              icon: Schema.optionalKey(Schema.String),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['title', 'color', 'icon'].includes(key)),
            ),
          ),
        ),
        blogUrl: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        metadata: Schema.optionalKey(
          Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
        ),
        author: Schema.String,
        categories: Schema.Array(Schema.String),
        pieces: Schema.Array(Schema.String),
        flows: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                displayName: Schema.String,
                trigger: Schema.Union([
                  Schema.StructWithRest(
                    Schema.Struct({
                      name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                      valid: Schema.Boolean,
                      displayName: Schema.String,
                      nextAction: Schema.optionalKey(Schema.Unknown),
                      lastUpdatedDate: Schema.String,
                      type: Schema.Literal('PIECE_TRIGGER'),
                      settings: Schema.StructWithRest(
                        Schema.Struct({
                          sampleData: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                sampleDataFileId: Schema.optionalKey(Schema.String),
                                sampleDataInputFileId: Schema.optionalKey(Schema.String),
                                lastTestDate: Schema.optionalKey(Schema.String),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'sampleDataFileId',
                                    'sampleDataInputFileId',
                                    'lastTestDate',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          ),
                          propertySettings: Schema.Record(
                            Schema.String,
                            Schema.StructWithRest(
                              Schema.Struct({
                                type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                                schema: Schema.optionalKey(Schema.Unknown),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) => ['type', 'schema'].includes(key)),
                              ),
                            ),
                          ),
                          customLogoUrl: Schema.optionalKey(Schema.String),
                          pieceName: Schema.String,
                          pieceVersion: Schema.String.check(
                            Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                          ),
                          triggerName: Schema.optionalKey(Schema.String),
                          input: Schema.Record(Schema.String, Schema.Unknown),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'sampleData',
                              'propertySettings',
                              'customLogoUrl',
                              'pieceName',
                              'pieceVersion',
                              'triggerName',
                              'input',
                            ].includes(key),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'name',
                          'valid',
                          'displayName',
                          'nextAction',
                          'lastUpdatedDate',
                          'type',
                          'settings',
                        ].includes(key),
                      ),
                    ),
                  ),
                  Schema.StructWithRest(
                    Schema.Struct({
                      name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                      valid: Schema.Boolean,
                      displayName: Schema.String,
                      nextAction: Schema.optionalKey(Schema.Unknown),
                      lastUpdatedDate: Schema.String,
                      type: Schema.Literal('EMPTY'),
                      settings: Schema.Unknown,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'name',
                          'valid',
                          'displayName',
                          'nextAction',
                          'lastUpdatedDate',
                          'type',
                          'settings',
                        ].includes(key),
                      ),
                    ),
                  ),
                ]),
                valid: Schema.Boolean,
                schemaVersion: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                description: Schema.optionalKey(Schema.String),
                notes: Schema.optionalKey(
                  Schema.Array(
                    Schema.StructWithRest(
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
                        position: Schema.StructWithRest(
                          Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['x', 'y'].includes(key)),
                          ),
                        ),
                        size: Schema.StructWithRest(
                          Schema.Struct({ width: Schema.Number, height: Schema.Number }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['width', 'height'].includes(key)),
                          ),
                        ),
                        createdAt: Schema.String,
                        updatedAt: Schema.String,
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'id',
                            'content',
                            'ownerId',
                            'color',
                            'position',
                            'size',
                            'createdAt',
                            'updatedAt',
                          ].includes(key),
                        ),
                      ),
                    ),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'displayName',
                    'trigger',
                    'valid',
                    'schemaVersion',
                    'description',
                    'notes',
                  ].includes(key),
                ),
              ),
            ),
          ),
        ),
        tables: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                name: Schema.String,
                externalId: Schema.String,
                fields: Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      name: Schema.String,
                      type: Schema.String,
                      data: Schema.optionalKey(
                        Schema.Union([
                          Schema.StructWithRest(
                            Schema.Struct({
                              options: Schema.Array(
                                Schema.StructWithRest(Schema.Struct({ value: Schema.String }), [
                                  Schema.Record(Schema.String, Schema.Unknown),
                                ]).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) => ['value'].includes(key)),
                                  ),
                                ),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['options'].includes(key)),
                            ),
                          ),
                          Schema.Null,
                        ]),
                      ),
                      externalId: Schema.String,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['name', 'type', 'data', 'externalId'].includes(key),
                      ),
                    ),
                  ),
                ),
                status: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                trigger: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                data: Schema.optionalKey(
                  Schema.Union([
                    Schema.StructWithRest(
                      Schema.Struct({
                        type: Schema.Literal('CSV'),
                        rows: Schema.Array(
                          Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({ fieldId: Schema.String, value: Schema.String }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['fieldId', 'value'].includes(key),
                                ),
                              ),
                            ),
                          ),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) => ['type', 'rows'].includes(key)),
                      ),
                    ),
                    Schema.Null,
                  ]),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['name', 'externalId', 'fields', 'status', 'trigger', 'data'].includes(key),
                ),
              ),
            ),
          ),
        ),
        status: Schema.Literals(['PUBLISHED', 'ARCHIVED']),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'name',
            'type',
            'summary',
            'description',
            'tags',
            'blogUrl',
            'metadata',
            'author',
            'categories',
            'pieces',
            'flows',
            'tables',
            'status',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const getV1TablesCountHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ projectId: Schema.String, folderId: Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number),
})

export const getV1TablesIdExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        fields: Schema.Array(
          Schema.StructWithRest(Schema.Struct({ id: Schema.String, name: Schema.String }), [
            Schema.Record(Schema.String, Schema.Unknown),
          ]).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['id', 'name'].includes(key)),
            ),
          ),
        ),
        rows: Schema.Array(Schema.Record(Schema.String, Schema.String)),
        name: Schema.String,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['fields', 'rows', 'name'].includes(key)),
      ),
    ),
  ),
})

export const postV1TablesIdWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      events: Schema.Array(Schema.Literals(['RECORD_CREATED', 'RECORD_UPDATED', 'RECORD_DELETED'])),
      webhookUrl: Schema.String,
      flowId: Schema.String,
    }),
  ),
})

export const deleteV1TablesIdWebhooksWebhookIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, webhookId: Schema.String })),
})

export const postV1TablesIdClearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postV1RecordsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.String,
        created: Schema.String,
        updated: Schema.String,
        tableId: Schema.String,
        projectId: Schema.String,
        cells: Schema.Record(
          Schema.String,
          Schema.StructWithRest(
            Schema.Struct({
              updated: Schema.String,
              created: Schema.String,
              value: Schema.Unknown,
              fieldName: Schema.String,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['updated', 'created', 'value', 'fieldName'].includes(key),
              ),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['id', 'created', 'updated', 'tableId', 'projectId', 'cells'].includes(key),
        ),
      ),
    ),
  ),
})

export const getV1RecordsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tableId: Schema.String,
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
                Schema.Struct({ fieldId: Schema.String, operator: Schema.Literal('not_exists') }),
              ]),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.String,
              created: Schema.String,
              updated: Schema.String,
              tableId: Schema.String,
              projectId: Schema.String,
              cells: Schema.Record(
                Schema.String,
                Schema.StructWithRest(
                  Schema.Struct({
                    updated: Schema.String,
                    created: Schema.String,
                    value: Schema.Unknown,
                    fieldName: Schema.String,
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['updated', 'created', 'value', 'fieldName'].includes(key),
                    ),
                  ),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['id', 'created', 'updated', 'tableId', 'projectId', 'cells'].includes(key),
              ),
            ),
          ),
        ),
        next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
      ),
    ),
  ),
})

export const deleteV1RecordsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ tableId: Schema.String, ids: Schema.Array(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.String,
          created: Schema.String,
          updated: Schema.String,
          tableId: Schema.String,
          projectId: Schema.String,
          cells: Schema.Record(
            Schema.String,
            Schema.StructWithRest(
              Schema.Struct({
                updated: Schema.String,
                created: Schema.String,
                value: Schema.Unknown,
                fieldName: Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['updated', 'created', 'value', 'fieldName'].includes(key),
                ),
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['id', 'created', 'updated', 'tableId', 'projectId', 'cells'].includes(key),
          ),
        ),
      ),
    ),
  ),
})

export const getV1KnowledgeBaseFilesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const postV1KnowledgeBaseFilesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({ fileId: Schema.String, displayName: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ id: Schema.String }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['id'].includes(key)))),
  ),
})

export const postV1KnowledgeBaseFilesUploadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
  form: Schema.toStandardSchemaV1(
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
})

export const deleteV1KnowledgeBaseFilesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String })),
})

export const getV1KnowledgeBaseFilesIdChunksCountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postV1KnowledgeBaseFilesIdExtractChunksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postV1KnowledgeBaseFilesIdStoreChunksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
})

export const getV1KnowledgeBaseFilesIdChunksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ embedded: Schema.optionalKey(Schema.Literals(['true', 'false'])) }),
  ),
})

export const postV1KnowledgeBaseFilesSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
})

export const getV1TemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postV1TemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
                  color: Schema.Literals(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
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
})

export const deleteV1TemplatesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getV1TemplatesCategoriesHandler = defineHandler({})

export const getV1TemplatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literals(['OFFICIAL', 'SHARED', 'CUSTOM'])),
      pieces: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
})

export const postV1TemplatesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
                  color: Schema.Literals(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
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
})

export const getV1ProjectsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      externalId: Schema.optionalKey(Schema.String),
      externalUserId: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['TEAM', 'PERSONAL']))),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(ProjectSchema),
        next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
      ),
    ),
  ),
})

export const postV1ProjectsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const postV1ProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ProjectSchema),
})

export const deleteV1ProjectsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getV1ProjectMembersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      projectId: Schema.String,
      projectRoleId: Schema.optionalKey(Schema.String),
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.String,
              created: Schema.String,
              updated: Schema.String,
              platformId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
              userId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
              projectId: Schema.String,
              projectRoleId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
              user: UserSchema,
              projectRole: Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.String,
                  created: Schema.String,
                  updated: Schema.String,
                  name: Schema.String,
                  permissions: Schema.Array(Schema.String),
                  platformId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                  type: Schema.String,
                  userCount: Schema.optionalKey(Schema.Number),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'id',
                      'created',
                      'updated',
                      'name',
                      'permissions',
                      'platformId',
                      'type',
                      'userCount',
                    ].includes(key),
                  ),
                ),
              ),
              project: Schema.StructWithRest(
                Schema.Struct({ id: Schema.String, displayName: Schema.String }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['id', 'displayName'].includes(key)),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'id',
                  'created',
                  'updated',
                  'platformId',
                  'userId',
                  'projectId',
                  'projectRoleId',
                  'user',
                  'projectRole',
                  'project',
                ].includes(key),
              ),
            ),
          ),
        ),
        next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
      ),
    ),
  ),
})

export const deleteV1ProjectMembersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postV1PiecesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({}), [Schema.Record(Schema.String, Schema.Unknown)]).check(
      Schema.makeFilter((input) => Object.keys(input).length === 0),
    ),
  ),
})

export const postV1GitReposHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(GitRepoSchema),
})

export const getV1EventDestinationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(
          Schema.Union([
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.String,
                created: Schema.String,
                updated: Schema.String,
                platformId: Schema.String,
                events: Schema.Array(
                  Schema.Literals([
                    'flow.created',
                    'flow.deleted',
                    'flow.updated',
                    'flow.published',
                    'flow.activated',
                    'flow.deactivated',
                    'flow.run.resumed',
                    'flow.run.started',
                    'flow.run.finished',
                    'flow.run.retried',
                    'folder.created',
                    'folder.updated',
                    'folder.deleted',
                    'connection.upserted',
                    'connection.deleted',
                    'user.signed.up',
                    'user.signed.in',
                    'user.password.reset',
                    'user.email.verified',
                    'signing.key.created',
                    'project.role.created',
                    'project.role.deleted',
                    'project.role.updated',
                    'project.release.created',
                  ]),
                ),
                url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                scope: Schema.Literal('PLATFORM'),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['id', 'created', 'updated', 'platformId', 'events', 'url', 'scope'].includes(
                    key,
                  ),
                ),
              ),
            ),
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.String,
                created: Schema.String,
                updated: Schema.String,
                platformId: Schema.String,
                events: Schema.Array(
                  Schema.Literals([
                    'flow.created',
                    'flow.deleted',
                    'flow.updated',
                    'flow.published',
                    'flow.activated',
                    'flow.deactivated',
                    'flow.run.resumed',
                    'flow.run.started',
                    'flow.run.finished',
                    'flow.run.retried',
                    'folder.created',
                    'folder.updated',
                    'folder.deleted',
                    'connection.upserted',
                    'connection.deleted',
                    'user.signed.up',
                    'user.signed.in',
                    'user.password.reset',
                    'user.email.verified',
                    'signing.key.created',
                    'project.role.created',
                    'project.role.deleted',
                    'project.role.updated',
                    'project.release.created',
                  ]),
                ),
                url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                scope: Schema.Literal('PROJECT'),
                projectId: Schema.String,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'id',
                    'created',
                    'updated',
                    'platformId',
                    'events',
                    'url',
                    'scope',
                    'projectId',
                  ].includes(key),
                ),
              ),
            ),
          ]),
        ),
        next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
      ),
    ),
  ),
})

export const getV1ProjectRolesIdProjectMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.String,
              created: Schema.String,
              updated: Schema.String,
              platformId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
              userId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
              projectId: Schema.String,
              projectRoleId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
              user: UserSchema,
              projectRole: Schema.StructWithRest(
                Schema.Struct({
                  id: Schema.String,
                  created: Schema.String,
                  updated: Schema.String,
                  name: Schema.String,
                  permissions: Schema.Array(Schema.String),
                  platformId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                  type: Schema.String,
                  userCount: Schema.optionalKey(Schema.Number),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'id',
                      'created',
                      'updated',
                      'name',
                      'permissions',
                      'platformId',
                      'type',
                      'userCount',
                    ].includes(key),
                  ),
                ),
              ),
              project: Schema.StructWithRest(
                Schema.Struct({ id: Schema.String, displayName: Schema.String }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['id', 'displayName'].includes(key)),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'id',
                  'created',
                  'updated',
                  'platformId',
                  'userId',
                  'projectId',
                  'projectRoleId',
                  'user',
                  'projectRole',
                  'project',
                ].includes(key),
              ),
            ),
          ),
        ),
        next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
      ),
    ),
  ),
})

export const postV1ProjectReleasesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(ProjectReleaseSchema),
})

export const getV1GlobalConnectionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cursor: Schema.optionalKey(Schema.String),
      scope: Schema.optionalKey(Schema.Literals(['PROJECT', 'PLATFORM'])),
      pieceName: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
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
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['ACTIVE', 'MISSING', 'ERROR']))),
        ),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        data: Schema.Array(AppConnectionSchema),
        next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
      ),
    ),
  ),
})

export const postV1GlobalConnectionsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(AppConnectionSchema),
})

export const postV1GlobalConnectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(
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
})

export const deleteV1GlobalConnectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postV1EmbedSubdomainAllowedEmbedOriginsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EmbeddingInputSchema),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ allowedEmbedOrigins: Schema.Array(Schema.String) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['allowedEmbedOrigins'].includes(key)),
      ),
    ),
  ),
})

export const getV1AgentsConversationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
    }),
  ),
})

export const postV1AgentsConversationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      modelName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    }),
  ),
})

export const getV1AgentsConversationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postV1AgentsConversationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
      modelName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
    }),
  ),
})

export const deleteV1AgentsConversationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getV1AgentsConversationsIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const postV1AgentsConversationsIdMessagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
})

export const postV1AgentsToolApprovalsGateIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ gateId: Schema.String })),
  json: Schema.toStandardSchemaV1(Schema.Struct({ approved: Schema.Boolean })),
})

export const postV1PlatformConfigurationsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.String,
        created: Schema.String,
        updated: Schema.String,
        platformId: Schema.String,
        isProductTelemetryEnabled: Schema.Boolean,
        isInfraSetupTelemetryEnabled: Schema.Boolean,
        maxBarrierSignals: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(10000),
        ),
        aiSpecificModelsVisible: Schema.Boolean,
        defaultChatModel: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({ type: Schema.Literal('tier'), tierId: Schema.String }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['type', 'tierId'].includes(key)),
                ),
              ),
              Schema.StructWithRest(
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
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['type', 'provider', 'providerConfigId', 'modelId'].includes(key),
                  ),
                ),
              ),
            ]),
            Schema.Null,
          ]),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'created',
            'updated',
            'platformId',
            'isProductTelemetryEnabled',
            'isInfraSetupTelemetryEnabled',
            'maxBarrierSignals',
            'aiSpecificModelsVisible',
            'defaultChatModel',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const getV1AiProvidersConfigsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        id: Schema.String,
        name: Schema.String,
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
        config: Schema.Union([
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
        enabledForChat: Schema.Boolean,
        modelScope: Schema.Literals(['all', 'selected']),
        modelIds: Schema.Array(Schema.String),
        projectScope: Schema.Literals(['all', 'selected', 'except']),
        projectIds: Schema.Array(Schema.String),
        status: Schema.Literals(['active', 'out_of_credits', 'rejected', 'unreachable']),
        statusReason: Schema.Union([Schema.String, Schema.Null]),
        statusUpdated: Schema.Union([Schema.String, Schema.Null]),
      }),
    ),
  ),
})

export const getV1AiProvidersConfigsIdModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.String,
          name: Schema.String,
          type: Schema.Literals(['image', 'text']),
          metadata: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                contextTokens: Schema.optionalKey(Schema.Number),
                maxOutputTokens: Schema.optionalKey(Schema.Number),
                releaseDate: Schema.optionalKey(Schema.String),
                inputCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                outputCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                cacheReadCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                cacheWriteCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                supportsToolCalling: Schema.optionalKey(Schema.Boolean),
                supportsReasoning: Schema.optionalKey(Schema.Boolean),
                supportsVision: Schema.optionalKey(Schema.Boolean),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'contextTokens',
                    'maxOutputTokens',
                    'releaseDate',
                    'inputCostPerMillionTokens',
                    'outputCostPerMillionTokens',
                    'cacheReadCostPerMillionTokens',
                    'cacheWriteCostPerMillionTokens',
                    'supportsToolCalling',
                    'supportsReasoning',
                    'supportsVision',
                  ].includes(key),
                ),
              ),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) => ['id', 'name', 'type', 'metadata'].includes(key)),
        ),
      ),
    ),
  ),
})

export const getV1AiProvidersConfigsIdSuggestedModelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getV1AiProvidersModelOptionsPlatformHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ surface: Schema.Literals(['flow', 'agent', 'chat']) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        tiers: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              id: Schema.String,
              name: Schema.String,
              emoji: Schema.String,
              description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              isDefault: Schema.Boolean,
              isFast: Schema.Boolean,
              main: Schema.StructWithRest(
                Schema.Struct({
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
                  modelId: Schema.String,
                  name: Schema.String,
                  keyName: Schema.String,
                  metadata: Schema.optionalKey(
                    Schema.StructWithRest(
                      Schema.Struct({
                        contextTokens: Schema.optionalKey(Schema.Number),
                        maxOutputTokens: Schema.optionalKey(Schema.Number),
                        releaseDate: Schema.optionalKey(Schema.String),
                        inputCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                        outputCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                        cacheReadCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                        cacheWriteCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                        supportsToolCalling: Schema.optionalKey(Schema.Boolean),
                        supportsReasoning: Schema.optionalKey(Schema.Boolean),
                        supportsVision: Schema.optionalKey(Schema.Boolean),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'contextTokens',
                            'maxOutputTokens',
                            'releaseDate',
                            'inputCostPerMillionTokens',
                            'outputCostPerMillionTokens',
                            'cacheReadCostPerMillionTokens',
                            'cacheWriteCostPerMillionTokens',
                            'supportsToolCalling',
                            'supportsReasoning',
                            'supportsVision',
                          ].includes(key),
                        ),
                      ),
                    ),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['provider', 'modelId', 'name', 'keyName', 'metadata'].includes(key),
                  ),
                ),
              ),
              fallbacks: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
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
                    modelId: Schema.String,
                    name: Schema.String,
                    keyName: Schema.String,
                    metadata: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          contextTokens: Schema.optionalKey(Schema.Number),
                          maxOutputTokens: Schema.optionalKey(Schema.Number),
                          releaseDate: Schema.optionalKey(Schema.String),
                          inputCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                          outputCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                          cacheReadCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                          cacheWriteCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                          supportsToolCalling: Schema.optionalKey(Schema.Boolean),
                          supportsReasoning: Schema.optionalKey(Schema.Boolean),
                          supportsVision: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'contextTokens',
                              'maxOutputTokens',
                              'releaseDate',
                              'inputCostPerMillionTokens',
                              'outputCostPerMillionTokens',
                              'cacheReadCostPerMillionTokens',
                              'cacheWriteCostPerMillionTokens',
                              'supportsToolCalling',
                              'supportsReasoning',
                              'supportsVision',
                            ].includes(key),
                          ),
                        ),
                      ),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['provider', 'modelId', 'name', 'keyName', 'metadata'].includes(key),
                    ),
                  ),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'id',
                  'name',
                  'emoji',
                  'description',
                  'isDefault',
                  'isFast',
                  'main',
                  'fallbacks',
                ].includes(key),
              ),
            ),
          ),
        ),
        credits: Schema.optionalKey(
          Schema.Union([
            Schema.StructWithRest(
              Schema.Struct({
                providerConfigId: Schema.String,
                defaultTierId: Schema.String,
                tiers: Schema.Array(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.String,
                      label: Schema.String,
                      model: Schema.StructWithRest(
                        Schema.Struct({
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
                          modelId: Schema.String,
                          name: Schema.String,
                          keyName: Schema.String,
                          metadata: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({
                                contextTokens: Schema.optionalKey(Schema.Number),
                                maxOutputTokens: Schema.optionalKey(Schema.Number),
                                releaseDate: Schema.optionalKey(Schema.String),
                                inputCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                                outputCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                                cacheReadCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                                cacheWriteCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                                supportsToolCalling: Schema.optionalKey(Schema.Boolean),
                                supportsReasoning: Schema.optionalKey(Schema.Boolean),
                                supportsVision: Schema.optionalKey(Schema.Boolean),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'contextTokens',
                                    'maxOutputTokens',
                                    'releaseDate',
                                    'inputCostPerMillionTokens',
                                    'outputCostPerMillionTokens',
                                    'cacheReadCostPerMillionTokens',
                                    'cacheWriteCostPerMillionTokens',
                                    'supportsToolCalling',
                                    'supportsReasoning',
                                    'supportsVision',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['provider', 'modelId', 'name', 'keyName', 'metadata'].includes(key),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['id', 'label', 'model'].includes(key)),
                    ),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['providerConfigId', 'defaultTierId', 'tiers'].includes(key),
                ),
              ),
            ),
            Schema.Null,
          ]),
        ),
        keys: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              providerConfigId: Schema.String,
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
              name: Schema.String,
              models: Schema.Array(
                Schema.StructWithRest(
                  Schema.Struct({
                    id: Schema.String,
                    name: Schema.String,
                    type: Schema.Literals(['image', 'text']),
                    metadata: Schema.optionalKey(
                      Schema.StructWithRest(
                        Schema.Struct({
                          contextTokens: Schema.optionalKey(Schema.Number),
                          maxOutputTokens: Schema.optionalKey(Schema.Number),
                          releaseDate: Schema.optionalKey(Schema.String),
                          inputCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                          outputCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                          cacheReadCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                          cacheWriteCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                          supportsToolCalling: Schema.optionalKey(Schema.Boolean),
                          supportsReasoning: Schema.optionalKey(Schema.Boolean),
                          supportsVision: Schema.optionalKey(Schema.Boolean),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'contextTokens',
                              'maxOutputTokens',
                              'releaseDate',
                              'inputCostPerMillionTokens',
                              'outputCostPerMillionTokens',
                              'cacheReadCostPerMillionTokens',
                              'cacheWriteCostPerMillionTokens',
                              'supportsToolCalling',
                              'supportsReasoning',
                              'supportsVision',
                            ].includes(key),
                          ),
                        ),
                      ),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['id', 'name', 'type', 'metadata'].includes(key),
                    ),
                  ),
                ),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                ['providerConfigId', 'provider', 'name', 'models'].includes(key),
              ),
            ),
          ),
        ),
        defaultChoice: Schema.optionalKey(
          Schema.Union([
            Schema.Union([
              Schema.StructWithRest(
                Schema.Struct({ type: Schema.Literal('tier'), tierId: Schema.String }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['type', 'tierId'].includes(key)),
                ),
              ),
              Schema.StructWithRest(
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
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['type', 'provider', 'providerConfigId', 'modelId'].includes(key),
                  ),
                ),
              ),
            ]),
            Schema.Null,
          ]),
        ),
        movedTiers: Schema.Record(Schema.String, Schema.String),
        specificModelsHidden: Schema.Boolean,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'tiers',
            'credits',
            'keys',
            'defaultChoice',
            'movedTiers',
            'specificModelsHidden',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const postV1AiProvidersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['apiKey'].includes(key))),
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
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['apiKey'].includes(key))),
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
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['apiKey'].includes(key))),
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
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['apiKey'].includes(key))),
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
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['apiKey'].includes(key))),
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
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['apiKey'].includes(key))),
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
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['apiKey'].includes(key))),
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
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['apiKey'].includes(key))),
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
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['apiKey'].includes(key))),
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
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['apiKey'].includes(key))),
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
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['apiKey'].includes(key))),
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
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['apiKey'].includes(key))),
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
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['apiKey'].includes(key))),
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
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['apiKey'].includes(key))),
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
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['apiKey'].includes(key))),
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
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['apiKey'].includes(key))),
        ),
      }),
    ]),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      name: Schema.String,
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
      config: Schema.Union([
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
      enabledForChat: Schema.Boolean,
      modelScope: Schema.Literals(['all', 'selected']),
      modelIds: Schema.Array(Schema.String),
      projectScope: Schema.Literals(['all', 'selected', 'except']),
      projectIds: Schema.Array(Schema.String),
      status: Schema.Literals(['active', 'out_of_credits', 'rejected', 'unreachable']),
      statusReason: Schema.Union([Schema.String, Schema.Null]),
      statusUpdated: Schema.Union([Schema.String, Schema.Null]),
    }),
  ),
})

export const postV1AiProvidersIdRecheckHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        status: Schema.Literals(['active', 'out_of_credits', 'rejected', 'unreachable']),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['status'].includes(key))),
    ),
  ),
})

export const postV1AiProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      name: Schema.String,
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
      config: Schema.Union([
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
      enabledForChat: Schema.Boolean,
      modelScope: Schema.Literals(['all', 'selected']),
      modelIds: Schema.Array(Schema.String),
      projectScope: Schema.Literals(['all', 'selected', 'except']),
      projectIds: Schema.Array(Schema.String),
      status: Schema.Literals(['active', 'out_of_credits', 'rejected', 'unreachable']),
      statusReason: Schema.Union([Schema.String, Schema.Null]),
      statusUpdated: Schema.Union([Schema.String, Schema.Null]),
    }),
  ),
})

export const deleteV1AiProvidersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getV1PlatformModelTiersAdminHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.String,
          created: Schema.String,
          updated: Schema.String,
          platformId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
          name: Schema.String,
          emoji: Schema.String,
          description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          position: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-9007199254740991),
            Schema.isLessThanOrEqualTo(9007199254740991),
          ),
          entries: Schema.Array(
            Schema.StructWithRest(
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
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['configId', 'modelId'].includes(key)),
              ),
            ),
          ),
          isDefault: Schema.Boolean,
          isFast: Schema.Boolean,
          thinkingBudget: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-9007199254740991),
                Schema.isLessThanOrEqualTo(9007199254740991),
              ),
              Schema.Null,
            ]),
          ),
          deleted: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          replacedBy: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)), Schema.Null]),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'id',
              'created',
              'updated',
              'platformId',
              'name',
              'emoji',
              'description',
              'position',
              'entries',
              'isDefault',
              'isFast',
              'thinkingBudget',
              'deleted',
              'replacedBy',
            ].includes(key),
          ),
        ),
      ),
    ),
  ),
})

export const postV1PlatformModelTiersHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.String,
        created: Schema.String,
        updated: Schema.String,
        platformId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
        name: Schema.String,
        emoji: Schema.String,
        description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        position: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-9007199254740991),
          Schema.isLessThanOrEqualTo(9007199254740991),
        ),
        entries: Schema.Array(
          Schema.StructWithRest(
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
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['configId', 'modelId'].includes(key)),
            ),
          ),
        ),
        isDefault: Schema.Boolean,
        isFast: Schema.Boolean,
        thinkingBudget: Schema.optionalKey(
          Schema.Union([
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-9007199254740991),
              Schema.isLessThanOrEqualTo(9007199254740991),
            ),
            Schema.Null,
          ]),
        ),
        deleted: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        replacedBy: Schema.optionalKey(
          Schema.Union([Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)), Schema.Null]),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'created',
            'updated',
            'platformId',
            'name',
            'emoji',
            'description',
            'position',
            'entries',
            'isDefault',
            'isFast',
            'thinkingBudget',
            'deleted',
            'replacedBy',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const postV1PlatformModelTiersReorderHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      tierIds: Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/))).check(
        Schema.isMinLength(1),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.String,
          created: Schema.String,
          updated: Schema.String,
          platformId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
          name: Schema.String,
          emoji: Schema.String,
          description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          position: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(-9007199254740991),
            Schema.isLessThanOrEqualTo(9007199254740991),
          ),
          entries: Schema.Array(
            Schema.StructWithRest(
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
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['configId', 'modelId'].includes(key)),
              ),
            ),
          ),
          isDefault: Schema.Boolean,
          isFast: Schema.Boolean,
          thinkingBudget: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-9007199254740991),
                Schema.isLessThanOrEqualTo(9007199254740991),
              ),
              Schema.Null,
            ]),
          ),
          deleted: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          replacedBy: Schema.optionalKey(
            Schema.Union([Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)), Schema.Null]),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'id',
              'created',
              'updated',
              'platformId',
              'name',
              'emoji',
              'description',
              'position',
              'entries',
              'isDefault',
              'isFast',
              'thinkingBudget',
              'deleted',
              'replacedBy',
            ].includes(key),
          ),
        ),
      ),
    ),
  ),
})

export const postV1PlatformModelTiersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        id: Schema.String,
        created: Schema.String,
        updated: Schema.String,
        platformId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
        name: Schema.String,
        emoji: Schema.String,
        description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        position: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(-9007199254740991),
          Schema.isLessThanOrEqualTo(9007199254740991),
        ),
        entries: Schema.Array(
          Schema.StructWithRest(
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
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['configId', 'modelId'].includes(key)),
            ),
          ),
        ),
        isDefault: Schema.Boolean,
        isFast: Schema.Boolean,
        thinkingBudget: Schema.optionalKey(
          Schema.Union([
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(-9007199254740991),
              Schema.isLessThanOrEqualTo(9007199254740991),
            ),
            Schema.Null,
          ]),
        ),
        deleted: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
        replacedBy: Schema.optionalKey(
          Schema.Union([Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)), Schema.Null]),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'id',
            'created',
            'updated',
            'platformId',
            'name',
            'emoji',
            'description',
            'position',
            'entries',
            'isDefault',
            'isFast',
            'thinkingBudget',
            'deleted',
            'replacedBy',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const deleteV1PlatformModelTiersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      replacedBy: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/))),
    }),
  ),
})

export const getV1AiToolsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.StructWithRest(
        Schema.Struct({
          id: Schema.String,
          capability: Schema.Literals([
            'WEB_SEARCH',
            'WEB_SCRAPING',
            'IMAGE_GENERATION',
            'EMBEDDINGS',
          ]),
          provider: Schema.Literals(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']),
          config: Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
          enabled: Schema.Boolean,
          hasApiKey: Schema.Boolean,
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['id', 'capability', 'provider', 'config', 'enabled', 'hasApiKey'].includes(key),
          ),
        ),
      ),
    ),
  ),
})

export const postV1AiToolsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      capability: Schema.Literals(['WEB_SEARCH', 'WEB_SCRAPING', 'IMAGE_GENERATION', 'EMBEDDINGS']),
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
})

export const postV1AiToolsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  json: Schema.toStandardSchemaV1(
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
})

export const deleteV1AiToolsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getV1AiUsageOverviewHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        history: Schema.StructWithRest(
          Schema.Struct({
            trackingSince: Schema.Union([Schema.String, Schema.Null]),
            hasAnyUsage: Schema.Boolean,
            coveredDays: Schema.Number,
            periodDays: Schema.Number,
            currentCoverage: Schema.Number,
            comparable: Schema.Boolean,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'trackingSince',
                'hasAnyUsage',
                'coveredDays',
                'periodDays',
                'currentCoverage',
                'comparable',
              ].includes(key),
            ),
          ),
        ),
        ranges: Schema.StructWithRest(
          Schema.Struct({
            current: Schema.StructWithRest(
              Schema.Struct({ start: Schema.String, end: Schema.String }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['start', 'end'].includes(key)),
              ),
            ),
            previous: Schema.StructWithRest(
              Schema.Struct({ start: Schema.String, end: Schema.String }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['start', 'end'].includes(key)),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['current', 'previous'].includes(key)),
          ),
        ),
        totals: Schema.StructWithRest(
          Schema.Struct({
            spendUsd: Schema.Number,
            previousSpendUsd: Schema.Number,
            calls: Schema.Number,
            previousCalls: Schema.Number,
            tokens: Schema.Number,
            previousTokens: Schema.Number,
            cacheShare: Schema.Number,
            managedCredits: Schema.Number,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'spendUsd',
                'previousSpendUsd',
                'calls',
                'previousCalls',
                'tokens',
                'previousTokens',
                'cacheShare',
                'managedCredits',
              ].includes(key),
            ),
          ),
        ),
        series: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              label: Schema.String,
              spendUsd: Schema.Union([Schema.Number, Schema.Null]),
              calls: Schema.Union([Schema.Number, Schema.Null]),
              tokens: Schema.Union([Schema.Number, Schema.Null]),
              previousSpendUsd: Schema.Union([Schema.Number, Schema.Null]),
              previousCalls: Schema.Union([Schema.Number, Schema.Null]),
              previousTokens: Schema.Union([Schema.Number, Schema.Null]),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'label',
                  'spendUsd',
                  'calls',
                  'tokens',
                  'previousSpendUsd',
                  'previousCalls',
                  'previousTokens',
                ].includes(key),
              ),
            ),
          ),
        ),
        bySource: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              source: Schema.Literals([
                'flow-steps',
                'agent-steps',
                'agents',
                'chat',
                'knowledge-base',
              ]),
              spendUsd: Schema.Number,
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['source', 'spendUsd'].includes(key)),
            ),
          ),
        ),
        top: Schema.Record(
          Schema.String,
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                dimension: Schema.Literals(['project', 'flow', 'agent', 'user', 'key', 'model']),
                id: Schema.String,
                name: Schema.Union([Schema.String, Schema.Null]),
                parent: Schema.optionalKey(Schema.String),
                provider: Schema.optionalKey(
                  Schema.Literals([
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
                ),
                flowCount: Schema.optionalKey(Schema.Number),
                agentCount: Schema.optionalKey(Schema.Number),
                spendUsd: Schema.Number,
                previousSpendUsd: Schema.Number,
                calls: Schema.Number,
                tokens: Schema.Number,
                comparable: Schema.Boolean,
                sharedUsd: Schema.optionalKey(Schema.Number),
                inputPrice: Schema.optionalKey(Schema.Number),
                outputPrice: Schema.optionalKey(Schema.Number),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'dimension',
                    'id',
                    'name',
                    'parent',
                    'provider',
                    'flowCount',
                    'agentCount',
                    'spendUsd',
                    'previousSpendUsd',
                    'calls',
                    'tokens',
                    'comparable',
                    'sharedUsd',
                    'inputPrice',
                    'outputPrice',
                  ].includes(key),
                ),
              ),
            ),
          ),
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['project', 'flow', 'agent', 'user', 'key', 'model'].includes(key),
            ),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['history', 'ranges', 'totals', 'series', 'bySource', 'top'].includes(key),
        ),
      ),
    ),
  ),
})

export const getV1AiUsageItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        history: Schema.StructWithRest(
          Schema.Struct({
            trackingSince: Schema.Union([Schema.String, Schema.Null]),
            hasAnyUsage: Schema.Boolean,
            coveredDays: Schema.Number,
            periodDays: Schema.Number,
            currentCoverage: Schema.Number,
            comparable: Schema.Boolean,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'trackingSince',
                'hasAnyUsage',
                'coveredDays',
                'periodDays',
                'currentCoverage',
                'comparable',
              ].includes(key),
            ),
          ),
        ),
        ranges: Schema.StructWithRest(
          Schema.Struct({
            current: Schema.StructWithRest(
              Schema.Struct({ start: Schema.String, end: Schema.String }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['start', 'end'].includes(key)),
              ),
            ),
            previous: Schema.StructWithRest(
              Schema.Struct({ start: Schema.String, end: Schema.String }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['start', 'end'].includes(key)),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['current', 'previous'].includes(key)),
          ),
        ),
        items: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              dimension: Schema.Literals(['project', 'flow', 'agent', 'user', 'key', 'model']),
              id: Schema.String,
              name: Schema.Union([Schema.String, Schema.Null]),
              parent: Schema.optionalKey(Schema.String),
              provider: Schema.optionalKey(
                Schema.Literals([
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
              ),
              flowCount: Schema.optionalKey(Schema.Number),
              agentCount: Schema.optionalKey(Schema.Number),
              spendUsd: Schema.Number,
              previousSpendUsd: Schema.Number,
              calls: Schema.Number,
              tokens: Schema.Number,
              comparable: Schema.Boolean,
              sharedUsd: Schema.optionalKey(Schema.Number),
              inputPrice: Schema.optionalKey(Schema.Number),
              outputPrice: Schema.optionalKey(Schema.Number),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'dimension',
                  'id',
                  'name',
                  'parent',
                  'provider',
                  'flowCount',
                  'agentCount',
                  'spendUsd',
                  'previousSpendUsd',
                  'calls',
                  'tokens',
                  'comparable',
                  'sharedUsd',
                  'inputPrice',
                  'outputPrice',
                ].includes(key),
              ),
            ),
          ),
        ),
        count: Schema.Number,
        itemsSpendUsd: Schema.Number,
        totalSpendUsd: Schema.Number,
        truncated: Schema.Boolean,
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'history',
            'ranges',
            'items',
            'count',
            'itemsSpendUsd',
            'totalSpendUsd',
            'truncated',
          ].includes(key),
        ),
      ),
    ),
  ),
})

export const getV1AiUsageItemsDimensionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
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
  query: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        history: Schema.StructWithRest(
          Schema.Struct({
            trackingSince: Schema.Union([Schema.String, Schema.Null]),
            hasAnyUsage: Schema.Boolean,
            coveredDays: Schema.Number,
            periodDays: Schema.Number,
            currentCoverage: Schema.Number,
            comparable: Schema.Boolean,
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'trackingSince',
                'hasAnyUsage',
                'coveredDays',
                'periodDays',
                'currentCoverage',
                'comparable',
              ].includes(key),
            ),
          ),
        ),
        ranges: Schema.StructWithRest(
          Schema.Struct({
            current: Schema.StructWithRest(
              Schema.Struct({ start: Schema.String, end: Schema.String }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['start', 'end'].includes(key)),
              ),
            ),
            previous: Schema.StructWithRest(
              Schema.Struct({ start: Schema.String, end: Schema.String }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['start', 'end'].includes(key)),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['current', 'previous'].includes(key)),
          ),
        ),
        item: Schema.StructWithRest(
          Schema.Struct({
            dimension: Schema.Literals(['project', 'flow', 'agent', 'user', 'key', 'model']),
            id: Schema.String,
            name: Schema.Union([Schema.String, Schema.Null]),
            parent: Schema.optionalKey(Schema.String),
            provider: Schema.optionalKey(
              Schema.Literals([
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
            ),
            flowCount: Schema.optionalKey(Schema.Number),
            agentCount: Schema.optionalKey(Schema.Number),
            spendUsd: Schema.Number,
            previousSpendUsd: Schema.Number,
            calls: Schema.Number,
            tokens: Schema.Number,
            comparable: Schema.Boolean,
            sharedUsd: Schema.optionalKey(Schema.Number),
            inputPrice: Schema.optionalKey(Schema.Number),
            outputPrice: Schema.optionalKey(Schema.Number),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'dimension',
                'id',
                'name',
                'parent',
                'provider',
                'flowCount',
                'agentCount',
                'spendUsd',
                'previousSpendUsd',
                'calls',
                'tokens',
                'comparable',
                'sharedUsd',
                'inputPrice',
                'outputPrice',
              ].includes(key),
            ),
          ),
        ),
        series: Schema.Array(
          Schema.StructWithRest(
            Schema.Struct({
              label: Schema.String,
              spendUsd: Schema.Union([Schema.Number, Schema.Null]),
              calls: Schema.Union([Schema.Number, Schema.Null]),
              tokens: Schema.Union([Schema.Number, Schema.Null]),
              previousSpendUsd: Schema.Union([Schema.Number, Schema.Null]),
              previousCalls: Schema.Union([Schema.Number, Schema.Null]),
              previousTokens: Schema.Union([Schema.Number, Schema.Null]),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          ).check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) =>
                [
                  'label',
                  'spendUsd',
                  'calls',
                  'tokens',
                  'previousSpendUsd',
                  'previousCalls',
                  'previousTokens',
                ].includes(key),
              ),
            ),
          ),
        ),
        related: Schema.Record(
          Schema.String,
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                dimension: Schema.Literals(['project', 'flow', 'agent', 'user', 'key', 'model']),
                id: Schema.String,
                name: Schema.Union([Schema.String, Schema.Null]),
                parent: Schema.optionalKey(Schema.String),
                provider: Schema.optionalKey(
                  Schema.Literals([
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
                ),
                flowCount: Schema.optionalKey(Schema.Number),
                agentCount: Schema.optionalKey(Schema.Number),
                spendUsd: Schema.Number,
                previousSpendUsd: Schema.Number,
                calls: Schema.Number,
                tokens: Schema.Number,
                comparable: Schema.Boolean,
                sharedUsd: Schema.optionalKey(Schema.Number),
                inputPrice: Schema.optionalKey(Schema.Number),
                outputPrice: Schema.optionalKey(Schema.Number),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  [
                    'dimension',
                    'id',
                    'name',
                    'parent',
                    'provider',
                    'flowCount',
                    'agentCount',
                    'spendUsd',
                    'previousSpendUsd',
                    'calls',
                    'tokens',
                    'comparable',
                    'sharedUsd',
                    'inputPrice',
                    'outputPrice',
                  ].includes(key),
                ),
              ),
            ),
          ),
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['project', 'flow', 'agent', 'user', 'key', 'model'].includes(key),
            ),
          ),
        ),
        bySource: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                source: Schema.Literals([
                  'flow-steps',
                  'agent-steps',
                  'agents',
                  'chat',
                  'knowledge-base',
                ]),
                spendUsd: Schema.Number,
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['source', 'spendUsd'].includes(key)),
              ),
            ),
          ),
        ),
        runs: Schema.optionalKey(Schema.Number),
        reportedUsd: Schema.optionalKey(Schema.Number),
        estimatedUsd: Schema.optionalKey(Schema.Number),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          [
            'history',
            'ranges',
            'item',
            'series',
            'related',
            'bySource',
            'runs',
            'reportedUsd',
            'estimatedUsd',
          ].includes(key),
        ),
      ),
    ),
  ),
})
