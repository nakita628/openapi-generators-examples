import { Effect, Schema } from 'effect'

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
)
  .check(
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
  .annotate({ identifier: 'user' })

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
)
  .check(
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
  .annotate({ identifier: 'app-connection' })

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
}).annotate({ identifier: 'flow.createdInput' })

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
}).annotate({ identifier: 'flow.updatedInput' })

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
}).annotate({ identifier: 'flow.deletedInput' })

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
}).annotate({ identifier: 'flow.publishedInput' })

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
}).annotate({ identifier: 'flow.activatedInput' })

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
}).annotate({ identifier: 'flow.deactivatedInput' })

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
}).annotate({ identifier: 'connection.upsertedInput' })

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
}).annotate({ identifier: 'connection.deletedInput' })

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
}).annotate({ identifier: 'folder.createdInput' })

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
}).annotate({ identifier: 'folder.updatedInput' })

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
}).annotate({ identifier: 'folder.deletedInput' })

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
}).annotate({ identifier: 'flow.run.startedInput' })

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
}).annotate({ identifier: 'flow.run.finishedInput' })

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
}).annotate({ identifier: 'flow.run.retriedInput' })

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
}).annotate({ identifier: 'agent.action.executedInput' })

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
}).annotate({ identifier: 'user.signed.upInput' })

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
}).annotate({ identifier: 'user.signed.inInput' })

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
}).annotate({ identifier: 'user.password.resetInput' })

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
}).annotate({ identifier: 'user.invitation.sentInput' })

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
}).annotate({ identifier: 'user.invitation.acceptedInput' })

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
}).annotate({ identifier: 'user.invitation.deletedInput' })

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
}).annotate({ identifier: 'user.email.verifiedInput' })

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
}).annotate({ identifier: 'signing.key.createdInput' })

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
}).annotate({ identifier: 'project.role.createdInput' })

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
}).annotate({ identifier: 'project.release.createdInput' })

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
}).annotate({ identifier: 'templateInput' })

export type TemplateInput = Schema.Schema.Type<typeof TemplateInputSchema>

export const FolderInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  projectId: Schema.String,
  displayName: Schema.String,
  displayOrder: Schema.Number,
}).annotate({ identifier: 'folderInput' })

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
}).annotate({ identifier: 'userInput' })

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
}).annotate({ identifier: 'user-invitationInput' })

export type UserInvitationInput = Schema.Schema.Type<typeof UserInvitationInputSchema>

export const ProjectMemberInputSchema = Schema.Struct({
  id: Schema.String,
  created: Schema.String,
  updated: Schema.String,
  platformId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
  userId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
  projectId: Schema.String,
  projectRoleId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
}).annotate({ identifier: 'project-memberInput' })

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
}).annotate({ identifier: 'projectInput' })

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
}).annotate({ identifier: 'flowInput' })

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
}).annotate({ identifier: 'flow-runInput' })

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
}).annotate({ identifier: 'app-connectionInput' })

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
}).annotate({ identifier: 'pieceInput' })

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
}).annotate({ identifier: 'git-repoInput' })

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
}).annotate({ identifier: 'project-releaseInput' })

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
}).annotate({ identifier: 'embeddingInput' })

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
)
  .check(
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
  .annotate({ identifier: 'flow.created' })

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
)
  .check(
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
  .annotate({ identifier: 'flow.updated' })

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
)
  .check(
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
  .annotate({ identifier: 'flow.deleted' })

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
)
  .check(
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
  .annotate({ identifier: 'flow.published' })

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
)
  .check(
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
  .annotate({ identifier: 'flow.activated' })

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
)
  .check(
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
  .annotate({ identifier: 'flow.deactivated' })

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
)
  .check(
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
  .annotate({ identifier: 'connection.upserted' })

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
)
  .check(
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
  .annotate({ identifier: 'connection.deleted' })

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
)
  .check(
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
  .annotate({ identifier: 'folder.created' })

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
)
  .check(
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
  .annotate({ identifier: 'folder.updated' })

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
)
  .check(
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
  .annotate({ identifier: 'folder.deleted' })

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
)
  .check(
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
  .annotate({ identifier: 'flow.run.started' })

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
)
  .check(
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
  .annotate({ identifier: 'flow.run.finished' })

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
)
  .check(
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
  .annotate({ identifier: 'flow.run.retried' })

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
)
  .check(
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
  .annotate({ identifier: 'user.signed.up' })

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
)
  .check(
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
  .annotate({ identifier: 'user.signed.in' })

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
)
  .check(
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
  .annotate({ identifier: 'user.password.reset' })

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
)
  .check(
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
  .annotate({ identifier: 'user.invitation.sent' })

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
)
  .check(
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
  .annotate({ identifier: 'user.invitation.accepted' })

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
)
  .check(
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
  .annotate({ identifier: 'user.invitation.deleted' })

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
)
  .check(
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
  .annotate({ identifier: 'user.email.verified' })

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
)
  .check(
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
  .annotate({ identifier: 'signing.key.created' })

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
)
  .check(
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
  .annotate({ identifier: 'project.role.created' })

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
)
  .check(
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
  .annotate({ identifier: 'project.release.created' })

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
)
  .check(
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
  .annotate({ identifier: 'template' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'created', 'updated', 'projectId', 'displayName', 'displayOrder'].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'folder' })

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
)
  .check(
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
  .annotate({ identifier: 'user-invitation' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['id', 'created', 'updated', 'platformId', 'userId', 'projectId', 'projectRoleId'].includes(
          key,
        ),
      ),
    ),
  )
  .annotate({ identifier: 'project-member' })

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
)
  .check(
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
  .annotate({ identifier: 'project' })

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
)
  .check(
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
  .annotate({ identifier: 'flow' })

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
)
  .check(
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
  .annotate({ identifier: 'flow-run' })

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
)
  .check(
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
  .annotate({ identifier: 'piece' })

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
)
  .check(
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
  .annotate({ identifier: 'git-repo' })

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
)
  .check(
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
  .annotate({ identifier: 'project-release' })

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
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['allowedEmbedOrigins'].includes(key)),
    ),
  )
  .annotate({ identifier: 'embedding' })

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
}).annotate({ identifier: 'variableInput' })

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
)
  .check(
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
  .annotate({ identifier: 'variable' })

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
}).annotate({ identifier: 'audit.log.retention.updatedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'audit.log.retention.updated' })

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
}).annotate({ identifier: 'authentication.email.enabledInput' })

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
)
  .check(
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
  .annotate({ identifier: 'authentication.email.enabled' })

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
}).annotate({ identifier: 'authentication.email.disabledInput' })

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
)
  .check(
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
  .annotate({ identifier: 'authentication.email.disabled' })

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
}).annotate({ identifier: 'authentication.google.enabledInput' })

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
)
  .check(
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
  .annotate({ identifier: 'authentication.google.enabled' })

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
}).annotate({ identifier: 'authentication.google.disabledInput' })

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
)
  .check(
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
  .annotate({ identifier: 'authentication.google.disabled' })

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
}).annotate({ identifier: 'authentication.allowed.domain.addedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'authentication.allowed.domain.added' })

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
}).annotate({ identifier: 'authentication.allowed.domain.removedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'authentication.allowed.domain.removed' })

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
}).annotate({ identifier: 'authentication.allowed.domain.enforcement.enabledInput' })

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
)
  .check(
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
  .annotate({ identifier: 'authentication.allowed.domain.enforcement.enabled' })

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
}).annotate({ identifier: 'authentication.allowed.domain.enforcement.disabledInput' })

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
)
  .check(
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
  .annotate({ identifier: 'authentication.allowed.domain.enforcement.disabled' })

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
}).annotate({ identifier: 'sso.domain.addedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'sso.domain.added' })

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
}).annotate({ identifier: 'sso.domain.verifiedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'sso.domain.verified' })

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
}).annotate({ identifier: 'sso.domain.verification.cancelledInput' })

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
)
  .check(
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
  .annotate({ identifier: 'sso.domain.verification.cancelled' })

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
}).annotate({ identifier: 'sso.domain.removedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'sso.domain.removed' })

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
}).annotate({ identifier: 'sso.domain.expiredInput' })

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
)
  .check(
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
  .annotate({ identifier: 'sso.domain.expired' })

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
}).annotate({ identifier: 'sso.saml.connectedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'sso.saml.connected' })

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
}).annotate({ identifier: 'sso.saml.replacedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'sso.saml.replaced' })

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
}).annotate({ identifier: 'sso.saml.disabledInput' })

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
)
  .check(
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
  .annotate({ identifier: 'sso.saml.disabled' })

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
)
  .check(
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
  .annotate({ identifier: 'sso.saml.enabled' })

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
)
  .check(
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
  .annotate({ identifier: 'sso.saml.removed' })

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
)
  .check(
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
  .annotate({ identifier: 'agent.action.executed' })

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
}).annotate({ identifier: 'flow.approval.requestedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'flow.approval.requested' })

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
}).annotate({ identifier: 'flow.approval.grantedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'flow.approval.granted' })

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
}).annotate({ identifier: 'flow.approval.rejectedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'flow.approval.rejected' })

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
}).annotate({ identifier: 'flow.approval.withdrawnInput' })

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
)
  .check(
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
  .annotate({ identifier: 'flow.approval.withdrawn' })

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
}).annotate({ identifier: 'flow.pieces.upgradedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'flow.pieces.upgraded' })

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
}).annotate({ identifier: 'flow.pieces.revertedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'flow.pieces.reverted' })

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
}).annotate({ identifier: 'flow.run.resumedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'flow.run.resumed' })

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
}).annotate({ identifier: 'agent.createdInput' })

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
)
  .check(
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
  .annotate({ identifier: 'agent.created' })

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
}).annotate({ identifier: 'agent.updatedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'agent.updated' })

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
}).annotate({ identifier: 'agent.deletedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'agent.deleted' })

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
}).annotate({ identifier: 'agent.publishedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'agent.published' })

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
}).annotate({ identifier: 'agent.unpublishedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'agent.unpublished' })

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
}).annotate({ identifier: 'variable.upsertedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'variable.upserted' })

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
}).annotate({ identifier: 'variable.deletedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'variable.deleted' })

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
}).annotate({ identifier: 'variable.value.revealedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'variable.value.revealed' })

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
}).annotate({ identifier: 'project.role.updatedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'project.role.updated' })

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
}).annotate({ identifier: 'project.role.deletedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'project.role.deleted' })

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
}).annotate({ identifier: 'project.replacedInput' })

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
)
  .check(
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
  .annotate({ identifier: 'project.replaced' })

export type ProjectReplaced = Schema.Schema.Type<typeof ProjectReplacedSchema>

export const ApiKeySecurityScheme = {
  type: 'http',
  description: 'Use your api key generated from the admin console',
  scheme: 'bearer',
}
