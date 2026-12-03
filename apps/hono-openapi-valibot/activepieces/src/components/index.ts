import * as v from 'valibot'

export const UserSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    email: v.string(),
    firstName: v.string(),
    status: v.picklist(['ACTIVE', 'INACTIVE']),
    externalId: v.optional(v.union([v.string(), v.null()])),
    platformId: v.optional(v.union([v.string(), v.null()])),
    platformRole: v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']),
    lastName: v.string(),
    created: v.string(),
    updated: v.string(),
    lastActiveDate: v.optional(v.union([v.string(), v.null()])),
    imageUrl: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'user' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const AppConnectionSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    externalId: v.string(),
    displayName: v.string(),
    type: v.picklist([
      'OAUTH2',
      'PLATFORM_OAUTH2',
      'CLOUD_OAUTH2',
      'SECRET_TEXT',
      'BASIC_AUTH',
      'CUSTOM_AUTH',
      'NO_AUTH',
    ]),
    pieceName: v.string(),
    projectIds: v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/))),
    platformId: v.optional(v.union([v.string(), v.null()])),
    scope: v.picklist(['PROJECT', 'PLATFORM']),
    status: v.picklist(['ACTIVE', 'MISSING', 'ERROR']),
    ownerId: v.optional(v.union([v.string(), v.null()])),
    owner: v.optional(v.union([UserSchema, v.null()])),
    metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    flowIds: v.optional(
      v.union([v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/))), v.null()]),
    ),
    pieceVersion: v.string(),
    preSelectForNewProjects: v.boolean(),
    usingSecretManager: v.boolean(),
  }),
  v.metadata({ ref: 'app-connection' }),
)

export type AppConnection = v.InferOutput<typeof AppConnectionSchema>

export const GlobalConnectionSchema = AppConnectionSchema

export type GlobalConnection = v.InferOutput<typeof GlobalConnectionSchema>

export const FlowCreatedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.created'),
    data: v.object({
      flow: v.object({
        id: v.string(),
        externalId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(
        v.object({
          displayName: v.string(),
          externalId: v.optional(v.union([v.string(), v.null()])),
        }),
      ),
    }),
  }),
  v.metadata({ ref: 'flow.createdInput' }),
)

export type FlowCreatedInput = v.InferOutput<typeof FlowCreatedInputSchema>

export const FlowUpdatedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.updated'),
    data: v.object({
      flow: v.object({
        id: v.string(),
        externalId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      flowVersion: v.object({
        id: v.string(),
        displayName: v.string(),
        flowId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      request: v.union([
        v.pipe(
          v.object({
            type: v.literal('MOVE_ACTION'),
            request: v.object({
              name: v.string(),
              newParentStep: v.string(),
              stepLocationRelativeToNewParent: v.optional(
                v.picklist([
                  'AFTER',
                  'INSIDE_LOOP',
                  'INSIDE_BATCH',
                  'INSIDE_BRANCH',
                  'INSIDE_ON_SUCCESS_BRANCH',
                  'INSIDE_ON_FAILURE_BRANCH',
                ]),
              ),
              branchIndex: v.optional(v.number()),
            }),
          }),
          v.description('Move Action'),
        ),
        v.pipe(
          v.object({
            type: v.literal('CHANGE_STATUS'),
            request: v.object({ status: v.picklist(['ENABLED', 'DISABLED']) }),
          }),
          v.description('Change Status'),
        ),
        v.pipe(
          v.object({
            type: v.literal('LOCK_AND_PUBLISH'),
            request: v.partial(v.object({ status: v.picklist(['ENABLED', 'DISABLED']) })),
          }),
          v.description('Lock and Publish'),
        ),
        v.pipe(
          v.object({
            type: v.literal('USE_AS_DRAFT'),
            request: v.object({ versionId: v.string() }),
          }),
          v.description('Copy as Draft'),
        ),
        v.pipe(
          v.object({ type: v.literal('LOCK_FLOW'), request: v.partial(v.object({})) }),
          v.description('Lock Flow'),
        ),
        v.pipe(
          v.object({
            type: v.literal('IMPORT_FLOW'),
            request: v.object({
              displayName: v.string(),
              trigger: v.union([
                v.object({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  nextAction: v.optional(v.any()),
                  lastUpdatedDate: v.string(),
                  type: v.literal('PIECE_TRIGGER'),
                  settings: v.object({
                    sampleData: v.optional(
                      v.partial(
                        v.object({
                          sampleDataFileId: v.string(),
                          sampleDataInputFileId: v.string(),
                          lastTestDate: v.string(),
                        }),
                      ),
                    ),
                    propertySettings: v.record(
                      v.string(),
                      v.object({
                        type: v.picklist(['MANUAL', 'DYNAMIC']),
                        schema: v.optional(v.any()),
                      }),
                    ),
                    customLogoUrl: v.optional(v.string()),
                    pieceName: v.string(),
                    pieceVersion: v.pipe(v.string(), v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/)),
                    triggerName: v.optional(v.string()),
                    input: v.record(v.string(), v.any()),
                  }),
                }),
                v.object({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  nextAction: v.optional(v.any()),
                  lastUpdatedDate: v.string(),
                  type: v.literal('EMPTY'),
                  settings: v.any(),
                }),
              ]),
              schemaVersion: v.optional(v.union([v.string(), v.null()])),
              notes: v.optional(
                v.union([
                  v.array(
                    v.object({
                      id: v.string(),
                      content: v.string(),
                      ownerId: v.optional(v.union([v.string(), v.null()])),
                      color: v.picklist(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                      position: v.object({ x: v.number(), y: v.number() }),
                      size: v.object({ width: v.number(), height: v.number() }),
                      createdAt: v.string(),
                      updatedAt: v.string(),
                    }),
                  ),
                  v.null(),
                ]),
              ),
            }),
          }),
          v.description('Import Flow'),
        ),
        v.pipe(
          v.object({
            type: v.literal('CHANGE_NAME'),
            request: v.object({ displayName: v.string() }),
          }),
          v.description('Change Name'),
        ),
        v.pipe(
          v.object({
            type: v.literal('DELETE_ACTION'),
            request: v.object({ names: v.array(v.string()) }),
          }),
          v.description('Delete Action'),
        ),
        v.pipe(
          v.object({
            type: v.literal('UPDATE_ACTION'),
            request: v.union([
              v.intersect([
                v.object({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  skip: v.optional(v.boolean()),
                  type: v.literal('CODE'),
                }),
                v.object({
                  settings: v.object({
                    customLogoUrl: v.optional(v.string()),
                    sourceCode: v.object({ packageJson: v.string(), code: v.string() }),
                    input: v.record(v.string(), v.any()),
                    errorHandlingOptions: v.optional(
                      v.partial(
                        v.object({
                          continueOnFailure: v.partial(v.object({ value: v.boolean() })),
                          retryOnFailure: v.partial(v.object({ value: v.boolean() })),
                        }),
                      ),
                    ),
                    useDeno: v.optional(v.boolean()),
                  }),
                }),
              ]),
              v.intersect([
                v.object({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  skip: v.optional(v.boolean()),
                  type: v.literal('LOOP_ON_ITEMS'),
                }),
                v.object({
                  settings: v.object({ customLogoUrl: v.optional(v.string()), items: v.string() }),
                }),
              ]),
              v.intersect([
                v.object({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  skip: v.optional(v.boolean()),
                  type: v.literal('PROCESS_IN_BATCHES'),
                }),
                v.object({
                  settings: v.object({
                    customLogoUrl: v.optional(v.string()),
                    items: v.string(),
                    batchSize: v.optional(v.number(), 10),
                    timeoutSeconds: v.optional(v.number()),
                    errorHandlingOptions: v.optional(
                      v.partial(
                        v.object({
                          continueOnFailure: v.partial(v.object({ value: v.boolean() })),
                          retryOnFailure: v.partial(v.object({ value: v.boolean() })),
                        }),
                      ),
                    ),
                  }),
                }),
              ]),
              v.intersect([
                v.object({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  skip: v.optional(v.boolean()),
                  type: v.literal('PIECE'),
                }),
                v.object({
                  settings: v.object({
                    customLogoUrl: v.optional(v.string()),
                    propertySettings: v.record(
                      v.string(),
                      v.object({
                        type: v.picklist(['MANUAL', 'DYNAMIC']),
                        schema: v.optional(v.any()),
                      }),
                    ),
                    pieceName: v.string(),
                    pieceVersion: v.pipe(v.string(), v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/)),
                    actionName: v.optional(v.string()),
                    input: v.record(v.string(), v.any()),
                    errorHandlingOptions: v.optional(
                      v.partial(
                        v.object({
                          continueOnFailure: v.partial(v.object({ value: v.boolean() })),
                          retryOnFailure: v.partial(v.object({ value: v.boolean() })),
                        }),
                      ),
                    ),
                  }),
                }),
              ]),
              v.intersect([
                v.object({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  skip: v.optional(v.boolean()),
                  type: v.literal('ROUTER'),
                }),
                v.object({
                  settings: v.object({
                    customLogoUrl: v.optional(v.string()),
                    branches: v.array(
                      v.union([
                        v.object({
                          conditions: v.array(
                            v.array(
                              v.union([
                                v.object({
                                  firstValue: v.string(),
                                  secondValue: v.string(),
                                  caseSensitive: v.optional(v.boolean()),
                                  operator: v.optional(
                                    v.union([
                                      v.literal('TEXT_CONTAINS'),
                                      v.literal('TEXT_DOES_NOT_CONTAIN'),
                                      v.literal('TEXT_EXACTLY_MATCHES'),
                                      v.literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                      v.literal('TEXT_START_WITH'),
                                      v.literal('TEXT_DOES_NOT_START_WITH'),
                                      v.literal('TEXT_ENDS_WITH'),
                                      v.literal('TEXT_DOES_NOT_END_WITH'),
                                      v.literal('LIST_CONTAINS'),
                                      v.literal('LIST_DOES_NOT_CONTAIN'),
                                    ]),
                                  ),
                                }),
                                v.object({
                                  firstValue: v.string(),
                                  secondValue: v.string(),
                                  operator: v.optional(
                                    v.union([
                                      v.literal('NUMBER_IS_GREATER_THAN'),
                                      v.literal('NUMBER_IS_LESS_THAN'),
                                      v.literal('NUMBER_IS_EQUAL_TO'),
                                    ]),
                                  ),
                                }),
                                v.object({
                                  firstValue: v.string(),
                                  secondValue: v.string(),
                                  operator: v.optional(
                                    v.union([
                                      v.literal('DATE_IS_BEFORE'),
                                      v.literal('DATE_IS_EQUAL'),
                                      v.literal('DATE_IS_AFTER'),
                                    ]),
                                  ),
                                }),
                                v.object({
                                  firstValue: v.string(),
                                  operator: v.optional(
                                    v.union([
                                      v.literal('EXISTS'),
                                      v.literal('DOES_NOT_EXIST'),
                                      v.literal('BOOLEAN_IS_TRUE'),
                                      v.literal('BOOLEAN_IS_FALSE'),
                                      v.literal('LIST_IS_EMPTY'),
                                      v.literal('LIST_IS_NOT_EMPTY'),
                                    ]),
                                  ),
                                }),
                              ]),
                            ),
                          ),
                          branchType: v.literal('CONDITION'),
                          branchName: v.string(),
                        }),
                        v.object({ branchType: v.literal('FALLBACK'), branchName: v.string() }),
                      ]),
                    ),
                    executionType: v.picklist(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
                  }),
                }),
              ]),
              v.intersect([
                v.object({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  skip: v.optional(v.boolean()),
                  type: v.literal('AI_ROUTER'),
                }),
                v.object({
                  settings: v.object({
                    customLogoUrl: v.optional(v.string()),
                    text: v.string(),
                    question: v.string(),
                    branches: v.array(
                      v.union([
                        v.object({
                          branchType: v.literal('CONDITION'),
                          branchName: v.string(),
                          description: v.optional(v.string()),
                        }),
                        v.object({
                          branchType: v.literal('FALLBACK'),
                          branchName: v.string(),
                          description: v.optional(v.string()),
                        }),
                      ]),
                    ),
                    matchMode: v.optional(v.picklist(['BEST_MATCH', 'ALL_MATCHES'])),
                    minConfidence: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                    model: v.optional(v.string()),
                  }),
                }),
              ]),
            ]),
          }),
          v.description('Update Action'),
        ),
        v.pipe(
          v.object({
            type: v.literal('ADD_ACTION'),
            request: v.object({
              parentStep: v.string(),
              stepLocationRelativeToParent: v.optional(
                v.picklist([
                  'AFTER',
                  'INSIDE_LOOP',
                  'INSIDE_BATCH',
                  'INSIDE_BRANCH',
                  'INSIDE_ON_SUCCESS_BRANCH',
                  'INSIDE_ON_FAILURE_BRANCH',
                ]),
              ),
              branchIndex: v.optional(v.number()),
              action: v.union([
                v.intersect([
                  v.object({
                    name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: v.boolean(),
                    displayName: v.string(),
                    skip: v.optional(v.boolean()),
                    type: v.literal('CODE'),
                  }),
                  v.object({
                    settings: v.object({
                      customLogoUrl: v.optional(v.string()),
                      sourceCode: v.object({ packageJson: v.string(), code: v.string() }),
                      input: v.record(v.string(), v.any()),
                      errorHandlingOptions: v.optional(
                        v.partial(
                          v.object({
                            continueOnFailure: v.partial(v.object({ value: v.boolean() })),
                            retryOnFailure: v.partial(v.object({ value: v.boolean() })),
                          }),
                        ),
                      ),
                      useDeno: v.optional(v.boolean()),
                    }),
                  }),
                ]),
                v.intersect([
                  v.object({
                    name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: v.boolean(),
                    displayName: v.string(),
                    skip: v.optional(v.boolean()),
                    type: v.literal('LOOP_ON_ITEMS'),
                  }),
                  v.object({
                    settings: v.object({
                      customLogoUrl: v.optional(v.string()),
                      items: v.string(),
                    }),
                  }),
                ]),
                v.intersect([
                  v.object({
                    name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: v.boolean(),
                    displayName: v.string(),
                    skip: v.optional(v.boolean()),
                    type: v.literal('PROCESS_IN_BATCHES'),
                  }),
                  v.object({
                    settings: v.object({
                      customLogoUrl: v.optional(v.string()),
                      items: v.string(),
                      batchSize: v.optional(v.number(), 10),
                      timeoutSeconds: v.optional(v.number()),
                      errorHandlingOptions: v.optional(
                        v.partial(
                          v.object({
                            continueOnFailure: v.partial(v.object({ value: v.boolean() })),
                            retryOnFailure: v.partial(v.object({ value: v.boolean() })),
                          }),
                        ),
                      ),
                    }),
                  }),
                ]),
                v.intersect([
                  v.object({
                    name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: v.boolean(),
                    displayName: v.string(),
                    skip: v.optional(v.boolean()),
                    type: v.literal('PIECE'),
                  }),
                  v.object({
                    settings: v.object({
                      customLogoUrl: v.optional(v.string()),
                      propertySettings: v.record(
                        v.string(),
                        v.object({
                          type: v.picklist(['MANUAL', 'DYNAMIC']),
                          schema: v.optional(v.any()),
                        }),
                      ),
                      pieceName: v.string(),
                      pieceVersion: v.pipe(v.string(), v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/)),
                      actionName: v.optional(v.string()),
                      input: v.record(v.string(), v.any()),
                      errorHandlingOptions: v.optional(
                        v.partial(
                          v.object({
                            continueOnFailure: v.partial(v.object({ value: v.boolean() })),
                            retryOnFailure: v.partial(v.object({ value: v.boolean() })),
                          }),
                        ),
                      ),
                    }),
                  }),
                ]),
                v.intersect([
                  v.object({
                    name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: v.boolean(),
                    displayName: v.string(),
                    skip: v.optional(v.boolean()),
                    type: v.literal('ROUTER'),
                  }),
                  v.object({
                    settings: v.object({
                      customLogoUrl: v.optional(v.string()),
                      branches: v.array(
                        v.union([
                          v.object({
                            conditions: v.array(
                              v.array(
                                v.union([
                                  v.object({
                                    firstValue: v.string(),
                                    secondValue: v.string(),
                                    caseSensitive: v.optional(v.boolean()),
                                    operator: v.optional(
                                      v.union([
                                        v.literal('TEXT_CONTAINS'),
                                        v.literal('TEXT_DOES_NOT_CONTAIN'),
                                        v.literal('TEXT_EXACTLY_MATCHES'),
                                        v.literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                        v.literal('TEXT_START_WITH'),
                                        v.literal('TEXT_DOES_NOT_START_WITH'),
                                        v.literal('TEXT_ENDS_WITH'),
                                        v.literal('TEXT_DOES_NOT_END_WITH'),
                                        v.literal('LIST_CONTAINS'),
                                        v.literal('LIST_DOES_NOT_CONTAIN'),
                                      ]),
                                    ),
                                  }),
                                  v.object({
                                    firstValue: v.string(),
                                    secondValue: v.string(),
                                    operator: v.optional(
                                      v.union([
                                        v.literal('NUMBER_IS_GREATER_THAN'),
                                        v.literal('NUMBER_IS_LESS_THAN'),
                                        v.literal('NUMBER_IS_EQUAL_TO'),
                                      ]),
                                    ),
                                  }),
                                  v.object({
                                    firstValue: v.string(),
                                    secondValue: v.string(),
                                    operator: v.optional(
                                      v.union([
                                        v.literal('DATE_IS_BEFORE'),
                                        v.literal('DATE_IS_EQUAL'),
                                        v.literal('DATE_IS_AFTER'),
                                      ]),
                                    ),
                                  }),
                                  v.object({
                                    firstValue: v.string(),
                                    operator: v.optional(
                                      v.union([
                                        v.literal('EXISTS'),
                                        v.literal('DOES_NOT_EXIST'),
                                        v.literal('BOOLEAN_IS_TRUE'),
                                        v.literal('BOOLEAN_IS_FALSE'),
                                        v.literal('LIST_IS_EMPTY'),
                                        v.literal('LIST_IS_NOT_EMPTY'),
                                      ]),
                                    ),
                                  }),
                                ]),
                              ),
                            ),
                            branchType: v.literal('CONDITION'),
                            branchName: v.string(),
                          }),
                          v.object({ branchType: v.literal('FALLBACK'), branchName: v.string() }),
                        ]),
                      ),
                      executionType: v.picklist(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
                    }),
                  }),
                ]),
                v.intersect([
                  v.object({
                    name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: v.boolean(),
                    displayName: v.string(),
                    skip: v.optional(v.boolean()),
                    type: v.literal('AI_ROUTER'),
                  }),
                  v.object({
                    settings: v.object({
                      customLogoUrl: v.optional(v.string()),
                      text: v.string(),
                      question: v.string(),
                      branches: v.array(
                        v.union([
                          v.object({
                            branchType: v.literal('CONDITION'),
                            branchName: v.string(),
                            description: v.optional(v.string()),
                          }),
                          v.object({
                            branchType: v.literal('FALLBACK'),
                            branchName: v.string(),
                            description: v.optional(v.string()),
                          }),
                        ]),
                      ),
                      matchMode: v.optional(v.picklist(['BEST_MATCH', 'ALL_MATCHES'])),
                      minConfidence: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                      model: v.optional(v.string()),
                    }),
                  }),
                ]),
              ]),
            }),
          }),
          v.description('Add Action'),
        ),
        v.pipe(
          v.object({
            type: v.literal('UPDATE_TRIGGER'),
            request: v.union([
              v.object({
                name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: v.boolean(),
                displayName: v.string(),
                nextAction: v.optional(v.any()),
                type: v.literal('EMPTY'),
                settings: v.any(),
              }),
              v.intersect([
                v.object({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  nextAction: v.optional(v.any()),
                  type: v.literal('PIECE_TRIGGER'),
                }),
                v.object({
                  settings: v.object({
                    propertySettings: v.record(
                      v.string(),
                      v.object({
                        type: v.picklist(['MANUAL', 'DYNAMIC']),
                        schema: v.optional(v.any()),
                      }),
                    ),
                    customLogoUrl: v.optional(v.string()),
                    pieceName: v.string(),
                    pieceVersion: v.pipe(v.string(), v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/)),
                    triggerName: v.optional(v.string()),
                    input: v.record(v.string(), v.any()),
                  }),
                }),
              ]),
            ]),
          }),
          v.description('Update Trigger'),
        ),
        v.pipe(
          v.object({
            type: v.literal('CHANGE_FOLDER'),
            request: v.partial(v.object({ folderId: v.union([v.string(), v.null()]) })),
          }),
          v.description('Change Folder'),
        ),
        v.pipe(
          v.object({
            type: v.literal('DUPLICATE_ACTION'),
            request: v.object({ stepName: v.string() }),
          }),
          v.description('Duplicate Action'),
        ),
        v.pipe(
          v.object({
            type: v.literal('DELETE_BRANCH'),
            request: v.object({ branchIndex: v.number(), stepName: v.string() }),
          }),
          v.description('Delete Branch'),
        ),
        v.pipe(
          v.object({
            type: v.literal('ADD_BRANCH'),
            request: v.object({
              branchIndex: v.number(),
              stepName: v.string(),
              conditions: v.optional(
                v.array(
                  v.array(
                    v.union([
                      v.object({
                        firstValue: v.string(),
                        secondValue: v.string(),
                        caseSensitive: v.optional(v.boolean()),
                        operator: v.optional(
                          v.union([
                            v.literal('TEXT_CONTAINS'),
                            v.literal('TEXT_DOES_NOT_CONTAIN'),
                            v.literal('TEXT_EXACTLY_MATCHES'),
                            v.literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                            v.literal('TEXT_START_WITH'),
                            v.literal('TEXT_DOES_NOT_START_WITH'),
                            v.literal('TEXT_ENDS_WITH'),
                            v.literal('TEXT_DOES_NOT_END_WITH'),
                            v.literal('LIST_CONTAINS'),
                            v.literal('LIST_DOES_NOT_CONTAIN'),
                          ]),
                        ),
                      }),
                      v.object({
                        firstValue: v.string(),
                        secondValue: v.string(),
                        operator: v.optional(
                          v.union([
                            v.literal('NUMBER_IS_GREATER_THAN'),
                            v.literal('NUMBER_IS_LESS_THAN'),
                            v.literal('NUMBER_IS_EQUAL_TO'),
                          ]),
                        ),
                      }),
                      v.object({
                        firstValue: v.string(),
                        secondValue: v.string(),
                        operator: v.optional(
                          v.union([
                            v.literal('DATE_IS_BEFORE'),
                            v.literal('DATE_IS_EQUAL'),
                            v.literal('DATE_IS_AFTER'),
                          ]),
                        ),
                      }),
                      v.object({
                        firstValue: v.string(),
                        operator: v.optional(
                          v.union([
                            v.literal('EXISTS'),
                            v.literal('DOES_NOT_EXIST'),
                            v.literal('BOOLEAN_IS_TRUE'),
                            v.literal('BOOLEAN_IS_FALSE'),
                            v.literal('LIST_IS_EMPTY'),
                            v.literal('LIST_IS_NOT_EMPTY'),
                          ]),
                        ),
                      }),
                    ]),
                  ),
                ),
              ),
              description: v.optional(v.string()),
              branchName: v.string(),
            }),
          }),
          v.description('Add Branch'),
        ),
        v.pipe(
          v.object({
            type: v.literal('DUPLICATE_BRANCH'),
            request: v.object({ branchIndex: v.number(), stepName: v.string() }),
          }),
          v.description('Duplicate Branch'),
        ),
        v.pipe(
          v.object({
            type: v.literal('SET_SKIP_ACTION'),
            request: v.object({ names: v.array(v.string()), skip: v.boolean() }),
          }),
          v.description('Skip Action'),
        ),
        v.pipe(
          v.object({
            type: v.literal('UPDATE_METADATA'),
            request: v.partial(
              v.object({ metadata: v.union([v.record(v.string(), v.any()), v.null()]) }),
            ),
          }),
          v.description('Update Metadata'),
        ),
        v.object({
          type: v.literal('MOVE_BRANCH'),
          request: v.object({
            sourceBranchIndex: v.number(),
            targetBranchIndex: v.number(),
            stepName: v.string(),
          }),
        }),
        v.object({
          type: v.literal('SAVE_SAMPLE_DATA'),
          request: v.object({
            stepName: v.string(),
            payload: v.any(),
            type: v.picklist(['INPUT', 'OUTPUT']),
          }),
        }),
        v.pipe(
          v.object({
            type: v.literal('UPDATE_MINUTES_SAVED'),
            request: v.partial(v.object({ timeSavedPerRun: v.union([v.number(), v.null()]) })),
          }),
          v.description('Update Minutes Saved'),
        ),
        v.pipe(
          v.object({ type: v.literal('UPDATE_OWNER'), request: v.object({ ownerId: v.string() }) }),
          v.description('Update Owner'),
        ),
        v.pipe(
          v.object({
            type: v.literal('UPDATE_NOTE'),
            request: v.object({
              id: v.string(),
              content: v.string(),
              ownerId: v.optional(v.union([v.string(), v.null()])),
              color: v.picklist(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
              position: v.object({ x: v.number(), y: v.number() }),
              size: v.object({ width: v.number(), height: v.number() }),
            }),
          }),
          v.description('Update Note'),
        ),
        v.pipe(
          v.object({ type: v.literal('DELETE_NOTE'), request: v.object({ id: v.string() }) }),
          v.description('Delete Note'),
        ),
        v.pipe(
          v.object({
            type: v.literal('ADD_NOTE'),
            request: v.object({
              id: v.string(),
              content: v.string(),
              color: v.picklist(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
              position: v.object({ x: v.number(), y: v.number() }),
              size: v.object({ width: v.number(), height: v.number() }),
            }),
          }),
          v.description('Add Note'),
        ),
        v.pipe(
          v.object({
            type: v.literal('UPDATE_SAMPLE_DATA_INFO'),
            request: v.object({
              stepName: v.string(),
              sampleDataSettings: v.optional(
                v.union([
                  v.partial(
                    v.object({ sampleDataFileId: v.string(), sampleDataInputFileId: v.string() }),
                  ),
                  v.null(),
                ]),
              ),
            }),
          }),
          v.description('Update Sample Data Info'),
        ),
      ]),
      reason: v.optional(v.string()),
      project: v.optional(
        v.object({
          displayName: v.string(),
          externalId: v.optional(v.union([v.string(), v.null()])),
        }),
      ),
    }),
  }),
  v.metadata({ ref: 'flow.updatedInput' }),
)

export type FlowUpdatedInput = v.InferOutput<typeof FlowUpdatedInputSchema>

export const FlowDeletedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.deleted'),
    data: v.object({
      flow: v.object({
        id: v.string(),
        externalId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      flowVersion: v.object({
        id: v.string(),
        displayName: v.string(),
        flowId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(
        v.object({
          displayName: v.string(),
          externalId: v.optional(v.union([v.string(), v.null()])),
        }),
      ),
    }),
  }),
  v.metadata({ ref: 'flow.deletedInput' }),
)

export type FlowDeletedInput = v.InferOutput<typeof FlowDeletedInputSchema>

export const FlowPublishedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.published'),
    data: v.object({
      flow: v.object({
        id: v.string(),
        externalId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      flowVersion: v.object({
        id: v.string(),
        displayName: v.string(),
        flowId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(
        v.object({
          displayName: v.string(),
          externalId: v.optional(v.union([v.string(), v.null()])),
        }),
      ),
    }),
  }),
  v.metadata({ ref: 'flow.publishedInput' }),
)

export type FlowPublishedInput = v.InferOutput<typeof FlowPublishedInputSchema>

export const FlowActivatedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.activated'),
    data: v.object({
      flow: v.object({
        id: v.string(),
        externalId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      flowVersion: v.object({
        id: v.string(),
        displayName: v.string(),
        flowId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(
        v.object({
          displayName: v.string(),
          externalId: v.optional(v.union([v.string(), v.null()])),
        }),
      ),
    }),
  }),
  v.metadata({ ref: 'flow.activatedInput' }),
)

export type FlowActivatedInput = v.InferOutput<typeof FlowActivatedInputSchema>

export const FlowDeactivatedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.deactivated'),
    data: v.object({
      flow: v.object({
        id: v.string(),
        externalId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      flowVersion: v.object({
        id: v.string(),
        displayName: v.string(),
        flowId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(
        v.object({
          displayName: v.string(),
          externalId: v.optional(v.union([v.string(), v.null()])),
        }),
      ),
    }),
  }),
  v.metadata({ ref: 'flow.deactivatedInput' }),
)

export type FlowDeactivatedInput = v.InferOutput<typeof FlowDeactivatedInputSchema>

export const ConnectionUpsertedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('connection.upserted'),
    data: v.object({
      connection: v.object({
        displayName: v.string(),
        externalId: v.string(),
        pieceName: v.string(),
        status: v.string(),
        type: v.string(),
        id: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(v.object({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'connection.upsertedInput' }),
)

export type ConnectionUpsertedInput = v.InferOutput<typeof ConnectionUpsertedInputSchema>

export const ConnectionDeletedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('connection.deleted'),
    data: v.object({
      connection: v.object({
        displayName: v.string(),
        externalId: v.string(),
        pieceName: v.string(),
        status: v.string(),
        type: v.string(),
        id: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(v.object({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'connection.deletedInput' }),
)

export type ConnectionDeletedInput = v.InferOutput<typeof ConnectionDeletedInputSchema>

export const FolderCreatedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('folder.created'),
    data: v.object({
      folder: v.object({
        id: v.string(),
        displayName: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(v.object({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'folder.createdInput' }),
)

export type FolderCreatedInput = v.InferOutput<typeof FolderCreatedInputSchema>

export const FolderUpdatedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('folder.updated'),
    data: v.object({
      folder: v.object({
        id: v.string(),
        displayName: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(v.object({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'folder.updatedInput' }),
)

export type FolderUpdatedInput = v.InferOutput<typeof FolderUpdatedInputSchema>

export const FolderDeletedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('folder.deleted'),
    data: v.object({
      folder: v.object({
        id: v.string(),
        displayName: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(v.object({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'folder.deletedInput' }),
)

export type FolderDeletedInput = v.InferOutput<typeof FolderDeletedInputSchema>

export const FlowRunStartedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.run.started'),
    data: v.object({
      flowRun: v.object({
        id: v.string(),
        startTime: v.optional(v.union([v.string(), v.null()])),
        finishTime: v.optional(v.union([v.string(), v.null()])),
        duration: v.optional(v.number()),
        triggeredBy: v.optional(v.string()),
        environment: v.string(),
        flowId: v.string(),
        flowVersionId: v.string(),
        stepNameToTest: v.optional(v.union([v.string(), v.null()])),
        flowDisplayName: v.optional(v.string()),
        status: v.string(),
      }),
      project: v.optional(v.object({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'flow.run.startedInput' }),
)

export type FlowRunStartedInput = v.InferOutput<typeof FlowRunStartedInputSchema>

export const FlowRunFinishedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.run.finished'),
    data: v.object({
      flowRun: v.object({
        id: v.string(),
        startTime: v.optional(v.union([v.string(), v.null()])),
        finishTime: v.optional(v.union([v.string(), v.null()])),
        duration: v.optional(v.number()),
        triggeredBy: v.optional(v.string()),
        environment: v.string(),
        flowId: v.string(),
        flowVersionId: v.string(),
        stepNameToTest: v.optional(v.union([v.string(), v.null()])),
        flowDisplayName: v.optional(v.string()),
        status: v.string(),
      }),
      project: v.optional(v.object({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'flow.run.finishedInput' }),
)

export type FlowRunFinishedInput = v.InferOutput<typeof FlowRunFinishedInputSchema>

export const FlowRunRetriedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.run.retried'),
    data: v.object({
      flowRun: v.object({
        id: v.string(),
        startTime: v.optional(v.union([v.string(), v.null()])),
        finishTime: v.optional(v.union([v.string(), v.null()])),
        duration: v.optional(v.number()),
        triggeredBy: v.optional(v.string()),
        environment: v.string(),
        flowId: v.string(),
        flowVersionId: v.string(),
        stepNameToTest: v.optional(v.union([v.string(), v.null()])),
        flowDisplayName: v.optional(v.string()),
        status: v.string(),
      }),
      project: v.optional(v.object({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'flow.run.retriedInput' }),
)

export type FlowRunRetriedInput = v.InferOutput<typeof FlowRunRetriedInputSchema>

export const AgentActionExecutedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('agent.action.executed'),
    data: v.object({
      source: v.picklist(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER']),
      conversation: v.optional(
        v.object({
          id: v.string(),
          source: v.picklist(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER']),
        }),
      ),
      agent: v.optional(v.object({ id: v.string(), displayName: v.optional(v.string()) })),
      flow: v.optional(v.object({ id: v.string(), runId: v.string() })),
      action: v.union([
        v.object({
          kind: v.literal('PIECE'),
          pieceName: v.string(),
          pieceDisplayName: v.string(),
          actionName: v.string(),
          displayName: v.string(),
        }),
        v.object({ kind: v.literal('FLOW'), flowId: v.string(), displayName: v.string() }),
      ]),
      outcome: v.optional(v.picklist(['SUCCEEDED', 'FAILED'])),
      connection: v.optional(v.object({ externalId: v.string(), label: v.optional(v.string()) })),
    }),
  }),
  v.metadata({ ref: 'agent.action.executedInput' }),
)

export type AgentActionExecutedInput = v.InferOutput<typeof AgentActionExecutedInputSchema>

export const UserSignedUpInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('user.signed.up'),
    data: v.partial(
      v.object({
        source: v.union([v.literal('credentials'), v.literal('sso'), v.literal('managed')]),
        method: v.picklist(['EMAIL', 'GOOGLE', 'SAML', 'JWT']),
        user: v.object({
          email: v.string(),
          id: v.string(),
          firstName: v.string(),
          lastName: v.string(),
        }),
      }),
    ),
  }),
  v.metadata({ ref: 'user.signed.upInput' }),
)

export type UserSignedUpInput = v.InferOutput<typeof UserSignedUpInputSchema>

export const UserSignedInInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('user.signed.in'),
    data: v.partial(
      v.object({
        user: v.object({
          email: v.string(),
          id: v.string(),
          firstName: v.string(),
          lastName: v.string(),
        }),
        method: v.picklist(['EMAIL', 'GOOGLE', 'SAML', 'JWT']),
      }),
    ),
  }),
  v.metadata({ ref: 'user.signed.inInput' }),
)

export type UserSignedInInput = v.InferOutput<typeof UserSignedInInputSchema>

export const UserPasswordResetInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('user.password.reset'),
    data: v.partial(
      v.object({
        user: v.object({
          email: v.string(),
          id: v.string(),
          firstName: v.string(),
          lastName: v.string(),
        }),
      }),
    ),
  }),
  v.metadata({ ref: 'user.password.resetInput' }),
)

export type UserPasswordResetInput = v.InferOutput<typeof UserPasswordResetInputSchema>

export const UserInvitationSentInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('user.invitation.sent'),
    data: v.object({
      invitation: v.object({
        id: v.string(),
        email: v.string(),
        type: v.picklist(['PLATFORM', 'PROJECT']),
        platformRole: v.optional(v.union([v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']), v.null()])),
        projectId: v.optional(v.union([v.string(), v.null()])),
      }),
      projectRole: v.optional(v.union([v.object({ id: v.string(), name: v.string() }), v.null()])),
    }),
  }),
  v.metadata({ ref: 'user.invitation.sentInput' }),
)

export type UserInvitationSentInput = v.InferOutput<typeof UserInvitationSentInputSchema>

export const UserInvitationAcceptedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('user.invitation.accepted'),
    data: v.object({
      invitation: v.object({
        id: v.string(),
        email: v.string(),
        type: v.picklist(['PLATFORM', 'PROJECT']),
        platformRole: v.optional(v.union([v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']), v.null()])),
        projectId: v.optional(v.union([v.string(), v.null()])),
      }),
      projectRole: v.optional(v.union([v.object({ id: v.string(), name: v.string() }), v.null()])),
    }),
  }),
  v.metadata({ ref: 'user.invitation.acceptedInput' }),
)

export type UserInvitationAcceptedInput = v.InferOutput<typeof UserInvitationAcceptedInputSchema>

export const UserInvitationDeletedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('user.invitation.deleted'),
    data: v.object({
      invitation: v.object({
        id: v.string(),
        email: v.string(),
        type: v.picklist(['PLATFORM', 'PROJECT']),
        platformRole: v.optional(v.union([v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']), v.null()])),
        projectId: v.optional(v.union([v.string(), v.null()])),
      }),
      projectRole: v.optional(v.union([v.object({ id: v.string(), name: v.string() }), v.null()])),
    }),
  }),
  v.metadata({ ref: 'user.invitation.deletedInput' }),
)

export type UserInvitationDeletedInput = v.InferOutput<typeof UserInvitationDeletedInputSchema>

export const UserEmailVerifiedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('user.email.verified'),
    data: v.partial(
      v.object({
        user: v.object({
          email: v.string(),
          id: v.string(),
          firstName: v.string(),
          lastName: v.string(),
        }),
      }),
    ),
  }),
  v.metadata({ ref: 'user.email.verifiedInput' }),
)

export type UserEmailVerifiedInput = v.InferOutput<typeof UserEmailVerifiedInputSchema>

export const SigningKeyCreatedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.union([v.literal('signing.key.created')]),
    data: v.object({
      signingKey: v.object({
        id: v.string(),
        created: v.string(),
        updated: v.string(),
        displayName: v.string(),
      }),
    }),
  }),
  v.metadata({ ref: 'signing.key.createdInput' }),
)

export type SigningKeyCreatedInput = v.InferOutput<typeof SigningKeyCreatedInputSchema>

export const ProjectRoleCreatedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.union([
      v.literal('project.role.created'),
      v.literal('project.role.updated'),
      v.literal('project.role.deleted'),
    ]),
    data: v.object({
      projectRole: v.object({
        id: v.string(),
        created: v.string(),
        updated: v.string(),
        name: v.string(),
        permissions: v.array(v.string()),
        platformId: v.optional(v.union([v.string(), v.null()])),
      }),
    }),
  }),
  v.metadata({ ref: 'project.role.createdInput' }),
)

export type ProjectRoleCreatedInput = v.InferOutput<typeof ProjectRoleCreatedInputSchema>

export const ProjectReleaseCreatedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('project.release.created'),
    data: v.object({
      release: v.object({
        name: v.string(),
        description: v.optional(v.union([v.string(), v.null()])),
        type: v.string(),
        projectId: v.string(),
        importedByUser: v.optional(
          v.object({
            id: v.string(),
            email: v.string(),
            firstName: v.string(),
            status: v.string(),
            externalId: v.optional(v.union([v.string(), v.null()])),
            platformId: v.optional(v.union([v.string(), v.null()])),
            platformRole: v.string(),
            lastName: v.string(),
            created: v.string(),
            updated: v.string(),
            lastActiveDate: v.optional(v.union([v.string(), v.null()])),
            imageUrl: v.optional(v.union([v.string(), v.null()])),
          }),
        ),
      }),
    }),
  }),
  v.metadata({ ref: 'project.release.createdInput' }),
)

export type ProjectReleaseCreatedInput = v.InferOutput<typeof ProjectReleaseCreatedInputSchema>

export const TemplateInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    name: v.string(),
    type: v.picklist(['OFFICIAL', 'SHARED', 'CUSTOM']),
    summary: v.string(),
    description: v.string(),
    tags: v.array(
      v.object({
        title: v.string(),
        color: v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/)),
        icon: v.optional(v.string()),
      }),
    ),
    blogUrl: v.optional(v.union([v.string(), v.null()])),
    metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    author: v.string(),
    categories: v.array(v.string()),
    pieces: v.array(v.string()),
    platformId: v.optional(v.union([v.string(), v.null()])),
    flows: v.optional(
      v.array(
        v.object({
          displayName: v.string(),
          trigger: v.union([
            v.object({
              name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
              valid: v.boolean(),
              displayName: v.string(),
              nextAction: v.optional(v.any()),
              lastUpdatedDate: v.string(),
              type: v.literal('PIECE_TRIGGER'),
              settings: v.object({
                sampleData: v.optional(
                  v.partial(
                    v.object({
                      sampleDataFileId: v.string(),
                      sampleDataInputFileId: v.string(),
                      lastTestDate: v.string(),
                    }),
                  ),
                ),
                propertySettings: v.record(
                  v.string(),
                  v.object({
                    type: v.picklist(['MANUAL', 'DYNAMIC']),
                    schema: v.optional(v.any()),
                  }),
                ),
                customLogoUrl: v.optional(v.string()),
                pieceName: v.string(),
                pieceVersion: v.pipe(v.string(), v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/)),
                triggerName: v.optional(v.string()),
                input: v.record(v.string(), v.any()),
              }),
            }),
            v.object({
              name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
              valid: v.boolean(),
              displayName: v.string(),
              nextAction: v.optional(v.any()),
              lastUpdatedDate: v.string(),
              type: v.literal('EMPTY'),
              settings: v.any(),
            }),
          ]),
          valid: v.boolean(),
          schemaVersion: v.optional(v.union([v.string(), v.null()])),
          description: v.optional(v.string()),
          notes: v.optional(
            v.array(
              v.object({
                id: v.string(),
                content: v.string(),
                ownerId: v.optional(v.union([v.string(), v.null()])),
                color: v.picklist(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                position: v.object({ x: v.number(), y: v.number() }),
                size: v.object({ width: v.number(), height: v.number() }),
                createdAt: v.string(),
                updatedAt: v.string(),
              }),
            ),
          ),
        }),
      ),
    ),
    tables: v.optional(
      v.array(
        v.object({
          name: v.string(),
          externalId: v.string(),
          fields: v.array(
            v.object({
              name: v.string(),
              type: v.string(),
              data: v.optional(
                v.union([
                  v.object({ options: v.array(v.object({ value: v.string() })) }),
                  v.null(),
                ]),
              ),
              externalId: v.string(),
            }),
          ),
          status: v.optional(v.union([v.string(), v.null()])),
          trigger: v.optional(v.union([v.string(), v.null()])),
          data: v.optional(
            v.union([
              v.object({
                type: v.literal('CSV'),
                rows: v.array(v.array(v.object({ fieldId: v.string(), value: v.string() }))),
              }),
              v.null(),
            ]),
          ),
        }),
      ),
    ),
    status: v.picklist(['PUBLISHED', 'ARCHIVED']),
  }),
  v.metadata({ ref: 'templateInput' }),
)

export type TemplateInput = v.InferOutput<typeof TemplateInputSchema>

export const FolderInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    projectId: v.string(),
    displayName: v.string(),
    displayOrder: v.number(),
  }),
  v.metadata({ ref: 'folderInput' }),
)

export type FolderInput = v.InferOutput<typeof FolderInputSchema>

export const UserInputSchema = v.pipe(
  v.object({
    id: v.string(),
    email: v.string(),
    firstName: v.string(),
    status: v.picklist(['ACTIVE', 'INACTIVE']),
    externalId: v.optional(v.union([v.string(), v.null()])),
    platformId: v.optional(v.union([v.string(), v.null()])),
    platformRole: v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']),
    lastName: v.string(),
    created: v.string(),
    updated: v.string(),
    lastActiveDate: v.optional(v.union([v.string(), v.null()])),
    imageUrl: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'userInput' }),
)

export type UserInput = v.InferOutput<typeof UserInputSchema>

export const UserInvitationInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    email: v.string(),
    status: v.picklist(['PENDING', 'ACCEPTED']),
    type: v.picklist(['PLATFORM', 'PROJECT']),
    platformId: v.string(),
    platformRole: v.optional(v.union([v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']), v.null()])),
    projectId: v.optional(v.union([v.string(), v.null()])),
    projectRoleId: v.optional(v.union([v.string(), v.null()])),
    projectRole: v.optional(
      v.union([
        v.object({
          id: v.string(),
          created: v.string(),
          updated: v.string(),
          name: v.string(),
          permissions: v.array(v.string()),
          platformId: v.optional(v.union([v.string(), v.null()])),
          type: v.string(),
          userCount: v.optional(v.number()),
        }),
        v.null(),
      ]),
    ),
  }),
  v.metadata({ ref: 'user-invitationInput' }),
)

export type UserInvitationInput = v.InferOutput<typeof UserInvitationInputSchema>

export const ProjectMemberInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
    userId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
    projectId: v.string(),
    projectRoleId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
  }),
  v.metadata({ ref: 'project-memberInput' }),
)

export type ProjectMemberInput = v.InferOutput<typeof ProjectMemberInputSchema>

export const ProjectInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    ownerId: v.string(),
    displayName: v.string(),
    platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
    maxConcurrentJobs: v.optional(v.union([v.number(), v.null()])),
    type: v.picklist(['TEAM', 'PERSONAL']),
    icon: v.object({
      color: v.picklist([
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
    externalId: v.optional(v.union([v.string(), v.null()])),
    releasesEnabled: v.boolean(),
    metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    poolId: v.optional(v.union([v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)), v.null()])),
    plan: v.object({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      projectId: v.string(),
      locked: v.optional(v.boolean(), false),
      name: v.string(),
      piecesFilterType: v.picklist(['NONE', 'ALLOWED']),
      pieces: v.array(v.string()),
    }),
    analytics: v.object({
      totalUsers: v.number(),
      activeUsers: v.number(),
      totalFlows: v.number(),
      activeFlows: v.number(),
    }),
  }),
  v.metadata({ ref: 'projectInput' }),
)

export type ProjectInput = v.InferOutput<typeof ProjectInputSchema>

export const FlowInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    projectId: v.string(),
    externalId: v.string(),
    ownerId: v.optional(v.union([v.string(), v.null()])),
    folderId: v.optional(v.union([v.string(), v.null()])),
    status: v.picklist(['ENABLED', 'DISABLED']),
    publishedVersionId: v.optional(v.union([v.string(), v.null()])),
    metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    operationStatus: v.picklist(['NONE', 'DELETING', 'ENABLING', 'DISABLING']),
    timeSavedPerRun: v.optional(v.union([v.number(), v.null()])),
    templateId: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'flowInput' }),
)

export type FlowInput = v.InferOutput<typeof FlowInputSchema>

export const FlowRunInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    projectId: v.string(),
    flowId: v.string(),
    parentRunId: v.optional(v.string()),
    failParentOnFailure: v.boolean(),
    triggeredBy: v.optional(v.string()),
    tags: v.optional(v.array(v.string())),
    flowVersionId: v.string(),
    flowVersion: v.optional(v.partial(v.object({ displayName: v.string() }))),
    logsFileId: v.optional(v.union([v.string(), v.null()])),
    status: v.picklist([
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
    startTime: v.optional(v.union([v.string(), v.null()])),
    finishTime: v.optional(v.union([v.string(), v.null()])),
    environment: v.picklist(['PRODUCTION', 'TESTING']),
    steps: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    failedStep: v.optional(v.object({ name: v.string(), displayName: v.string() })),
    stepNameToTest: v.optional(v.string()),
    archivedAt: v.optional(v.union([v.string(), v.null()])),
    stepsCount: v.optional(v.number()),
  }),
  v.metadata({ ref: 'flow-runInput' }),
)

export type FlowRunInput = v.InferOutput<typeof FlowRunInputSchema>

export const AppConnectionInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    externalId: v.string(),
    displayName: v.string(),
    type: v.picklist([
      'OAUTH2',
      'PLATFORM_OAUTH2',
      'CLOUD_OAUTH2',
      'SECRET_TEXT',
      'BASIC_AUTH',
      'CUSTOM_AUTH',
      'NO_AUTH',
    ]),
    pieceName: v.string(),
    projectIds: v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/))),
    platformId: v.optional(v.union([v.string(), v.null()])),
    scope: v.picklist(['PROJECT', 'PLATFORM']),
    status: v.picklist(['ACTIVE', 'MISSING', 'ERROR']),
    ownerId: v.optional(v.union([v.string(), v.null()])),
    owner: v.optional(v.union([UserInputSchema, v.null()])),
    metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    flowIds: v.optional(
      v.union([v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/))), v.null()]),
    ),
    pieceVersion: v.string(),
    preSelectForNewProjects: v.boolean(),
    usingSecretManager: v.boolean(),
  }),
  v.metadata({ ref: 'app-connectionInput' }),
)

export type AppConnectionInput = v.InferOutput<typeof AppConnectionInputSchema>

export const PieceInputSchema = v.pipe(
  v.object({
    id: v.optional(v.string()),
    name: v.string(),
    displayName: v.string(),
    logoUrl: v.string(),
    description: v.string(),
    authors: v.array(v.string()),
    platformId: v.optional(v.string()),
    directoryPath: v.optional(v.string()),
    auth: v.optional(
      v.union([
        v.union([
          v.object({
            displayName: v.string(),
            description: v.optional(v.string()),
            username: v.object({ displayName: v.string(), description: v.optional(v.string()) }),
            password: v.object({ displayName: v.string(), description: v.optional(v.string()) }),
            type: v.literal('BASIC_AUTH'),
            required: v.boolean(),
            defaultValue: v.optional(v.any()),
          }),
          v.object({
            displayName: v.string(),
            description: v.optional(v.string()),
            props: v.record(
              v.string(),
              v.union([
                v.object({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  type: v.literal('SHORT_TEXT'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
                v.object({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  type: v.literal('LONG_TEXT'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
                v.object({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  type: v.literal('NUMBER'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
                v.object({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  type: v.literal('CHECKBOX'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
                v.object({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  options: v.object({
                    disabled: v.optional(v.boolean()),
                    placeholder: v.optional(v.string()),
                    options: v.array(v.object({ label: v.string(), value: v.any() })),
                  }),
                  type: v.literal('STATIC_DROPDOWN'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
              ]),
            ),
            type: v.literal('CUSTOM_AUTH'),
            required: v.boolean(),
            defaultValue: v.optional(v.any()),
          }),
          v.object({
            displayName: v.string(),
            description: v.optional(v.string()),
            props: v.optional(
              v.record(
                v.string(),
                v.union([
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('SHORT_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('SECRET_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    options: v.object({
                      disabled: v.optional(v.boolean()),
                      placeholder: v.optional(v.string()),
                      options: v.array(v.object({ label: v.string(), value: v.any() })),
                    }),
                    type: v.literal('STATIC_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                ]),
              ),
            ),
            authUrl: v.string(),
            tokenUrl: v.string(),
            scope: v.array(v.string()),
            prompt: v.optional(
              v.union([
                v.literal('none'),
                v.literal('consent'),
                v.literal('login'),
                v.literal('omit'),
              ]),
            ),
            pkce: v.optional(v.boolean()),
            pkceMethod: v.optional(v.union([v.literal('plain'), v.literal('S256')])),
            authorizationMethod: v.optional(v.picklist(['HEADER', 'BODY'])),
            grantType: v.optional(
              v.union([
                v.picklist(['authorization_code', 'client_credentials']),
                v.literal('both_client_credentials_and_authorization_code'),
              ]),
            ),
            extra: v.optional(v.record(v.string(), v.string())),
            type: v.literal('OAUTH2'),
            required: v.boolean(),
            defaultValue: v.optional(v.any()),
          }),
          v.object({
            displayName: v.string(),
            description: v.optional(v.string()),
            type: v.literal('SECRET_TEXT'),
            required: v.boolean(),
            defaultValue: v.optional(v.any()),
          }),
        ]),
        v.array(
          v.union([
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              username: v.object({ displayName: v.string(), description: v.optional(v.string()) }),
              password: v.object({ displayName: v.string(), description: v.optional(v.string()) }),
              type: v.literal('BASIC_AUTH'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              props: v.record(
                v.string(),
                v.union([
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('SHORT_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('LONG_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('NUMBER'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('CHECKBOX'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.object({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    options: v.object({
                      disabled: v.optional(v.boolean()),
                      placeholder: v.optional(v.string()),
                      options: v.array(v.object({ label: v.string(), value: v.any() })),
                    }),
                    type: v.literal('STATIC_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                ]),
              ),
              type: v.literal('CUSTOM_AUTH'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              props: v.optional(
                v.record(
                  v.string(),
                  v.union([
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('SHORT_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('SECRET_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      options: v.object({
                        disabled: v.optional(v.boolean()),
                        placeholder: v.optional(v.string()),
                        options: v.array(v.object({ label: v.string(), value: v.any() })),
                      }),
                      type: v.literal('STATIC_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                  ]),
                ),
              ),
              authUrl: v.string(),
              tokenUrl: v.string(),
              scope: v.array(v.string()),
              prompt: v.optional(
                v.union([
                  v.literal('none'),
                  v.literal('consent'),
                  v.literal('login'),
                  v.literal('omit'),
                ]),
              ),
              pkce: v.optional(v.boolean()),
              pkceMethod: v.optional(v.union([v.literal('plain'), v.literal('S256')])),
              authorizationMethod: v.optional(v.picklist(['HEADER', 'BODY'])),
              grantType: v.optional(
                v.union([
                  v.picklist(['authorization_code', 'client_credentials']),
                  v.literal('both_client_credentials_and_authorization_code'),
                ]),
              ),
              extra: v.optional(v.record(v.string(), v.string())),
              type: v.literal('OAUTH2'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.object({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('SECRET_TEXT'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
          ]),
        ),
      ]),
    ),
    version: v.string(),
    categories: v.optional(
      v.array(
        v.picklist([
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
    minimumSupportedRelease: v.optional(v.string()),
    maximumSupportedRelease: v.optional(v.string()),
    i18n: v.optional(v.record(v.string(), v.record(v.string(), v.string()))),
    actions: v.record(
      v.string(),
      v.object({
        name: v.string(),
        displayName: v.string(),
        description: v.string(),
        props: v.record(
          v.string(),
          v.union([
            v.union([
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('SHORT_TEXT'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('LONG_TEXT'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('MARKDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('CHECKBOX'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                options: v.object({
                  disabled: v.optional(v.boolean()),
                  placeholder: v.optional(v.string()),
                  options: v.array(v.object({ label: v.string(), value: v.any() })),
                }),
                type: v.literal('STATIC_DROPDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                options: v.object({
                  disabled: v.optional(v.boolean()),
                  placeholder: v.optional(v.string()),
                  options: v.array(v.object({ label: v.string(), value: v.any() })),
                }),
                type: v.literal('STATIC_MULTI_SELECT_DROPDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('DROPDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
                refreshers: v.array(v.string()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('MULTI_SELECT_DROPDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
                refreshers: v.array(v.string()),
              }),
              v.object({
                refreshers: v.array(v.string()),
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('DYNAMIC'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('NUMBER'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                properties: v.record(
                  v.string(),
                  v.union([
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('SHORT_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('LONG_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      options: v.object({
                        disabled: v.optional(v.boolean()),
                        placeholder: v.optional(v.string()),
                        options: v.array(v.object({ label: v.string(), value: v.any() })),
                      }),
                      type: v.literal('STATIC_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('MULTI_SELECT_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                      refreshers: v.array(v.string()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      options: v.object({
                        disabled: v.optional(v.boolean()),
                        placeholder: v.optional(v.string()),
                        options: v.array(v.object({ label: v.string(), value: v.any() })),
                      }),
                      type: v.literal('STATIC_MULTI_SELECT_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('CHECKBOX'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('NUMBER'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('FILE'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('DATE_TIME'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                  ]),
                ),
                type: v.literal('ARRAY'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('OBJECT'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('JSON'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('DATE_TIME'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('FILE'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('COLOR'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
            ]),
            v.union([
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                username: v.object({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                }),
                password: v.object({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                }),
                type: v.literal('BASIC_AUTH'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                props: v.record(
                  v.string(),
                  v.union([
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('SHORT_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('LONG_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('NUMBER'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('CHECKBOX'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      options: v.object({
                        disabled: v.optional(v.boolean()),
                        placeholder: v.optional(v.string()),
                        options: v.array(v.object({ label: v.string(), value: v.any() })),
                      }),
                      type: v.literal('STATIC_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                  ]),
                ),
                type: v.literal('CUSTOM_AUTH'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                props: v.optional(
                  v.record(
                    v.string(),
                    v.union([
                      v.object({
                        displayName: v.string(),
                        description: v.optional(v.string()),
                        type: v.literal('SHORT_TEXT'),
                        required: v.boolean(),
                        defaultValue: v.optional(v.any()),
                      }),
                      v.object({
                        displayName: v.string(),
                        description: v.optional(v.string()),
                        type: v.literal('SECRET_TEXT'),
                        required: v.boolean(),
                        defaultValue: v.optional(v.any()),
                      }),
                      v.object({
                        displayName: v.string(),
                        description: v.optional(v.string()),
                        options: v.object({
                          disabled: v.optional(v.boolean()),
                          placeholder: v.optional(v.string()),
                          options: v.array(v.object({ label: v.string(), value: v.any() })),
                        }),
                        type: v.literal('STATIC_DROPDOWN'),
                        required: v.boolean(),
                        defaultValue: v.optional(v.any()),
                      }),
                    ]),
                  ),
                ),
                authUrl: v.string(),
                tokenUrl: v.string(),
                scope: v.array(v.string()),
                prompt: v.optional(
                  v.union([
                    v.literal('none'),
                    v.literal('consent'),
                    v.literal('login'),
                    v.literal('omit'),
                  ]),
                ),
                pkce: v.optional(v.boolean()),
                pkceMethod: v.optional(v.union([v.literal('plain'), v.literal('S256')])),
                authorizationMethod: v.optional(v.picklist(['HEADER', 'BODY'])),
                grantType: v.optional(
                  v.union([
                    v.picklist(['authorization_code', 'client_credentials']),
                    v.literal('both_client_credentials_and_authorization_code'),
                  ]),
                ),
                extra: v.optional(v.record(v.string(), v.string())),
                type: v.literal('OAUTH2'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('SECRET_TEXT'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
            ]),
          ]),
        ),
        requireAuth: v.boolean(),
        errorHandlingOptions: v.optional(
          v.object({
            retryOnFailure: v.partial(v.object({ defaultValue: v.boolean(), hide: v.boolean() })),
            continueOnFailure: v.partial(
              v.object({ defaultValue: v.boolean(), hide: v.boolean() }),
            ),
          }),
        ),
      }),
    ),
    triggers: v.record(
      v.string(),
      v.object({
        name: v.string(),
        displayName: v.string(),
        description: v.string(),
        props: v.record(
          v.string(),
          v.union([
            v.union([
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('SHORT_TEXT'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('LONG_TEXT'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('MARKDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('CHECKBOX'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                options: v.object({
                  disabled: v.optional(v.boolean()),
                  placeholder: v.optional(v.string()),
                  options: v.array(v.object({ label: v.string(), value: v.any() })),
                }),
                type: v.literal('STATIC_DROPDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                options: v.object({
                  disabled: v.optional(v.boolean()),
                  placeholder: v.optional(v.string()),
                  options: v.array(v.object({ label: v.string(), value: v.any() })),
                }),
                type: v.literal('STATIC_MULTI_SELECT_DROPDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('DROPDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
                refreshers: v.array(v.string()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('MULTI_SELECT_DROPDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
                refreshers: v.array(v.string()),
              }),
              v.object({
                refreshers: v.array(v.string()),
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('DYNAMIC'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('NUMBER'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                properties: v.record(
                  v.string(),
                  v.union([
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('SHORT_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('LONG_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      options: v.object({
                        disabled: v.optional(v.boolean()),
                        placeholder: v.optional(v.string()),
                        options: v.array(v.object({ label: v.string(), value: v.any() })),
                      }),
                      type: v.literal('STATIC_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('MULTI_SELECT_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                      refreshers: v.array(v.string()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      options: v.object({
                        disabled: v.optional(v.boolean()),
                        placeholder: v.optional(v.string()),
                        options: v.array(v.object({ label: v.string(), value: v.any() })),
                      }),
                      type: v.literal('STATIC_MULTI_SELECT_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('CHECKBOX'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('NUMBER'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('FILE'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('DATE_TIME'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                  ]),
                ),
                type: v.literal('ARRAY'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('OBJECT'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('JSON'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('DATE_TIME'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('FILE'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('COLOR'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
            ]),
            v.union([
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                username: v.object({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                }),
                password: v.object({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                }),
                type: v.literal('BASIC_AUTH'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                props: v.record(
                  v.string(),
                  v.union([
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('SHORT_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('LONG_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('NUMBER'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('CHECKBOX'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.object({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      options: v.object({
                        disabled: v.optional(v.boolean()),
                        placeholder: v.optional(v.string()),
                        options: v.array(v.object({ label: v.string(), value: v.any() })),
                      }),
                      type: v.literal('STATIC_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                  ]),
                ),
                type: v.literal('CUSTOM_AUTH'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                props: v.optional(
                  v.record(
                    v.string(),
                    v.union([
                      v.object({
                        displayName: v.string(),
                        description: v.optional(v.string()),
                        type: v.literal('SHORT_TEXT'),
                        required: v.boolean(),
                        defaultValue: v.optional(v.any()),
                      }),
                      v.object({
                        displayName: v.string(),
                        description: v.optional(v.string()),
                        type: v.literal('SECRET_TEXT'),
                        required: v.boolean(),
                        defaultValue: v.optional(v.any()),
                      }),
                      v.object({
                        displayName: v.string(),
                        description: v.optional(v.string()),
                        options: v.object({
                          disabled: v.optional(v.boolean()),
                          placeholder: v.optional(v.string()),
                          options: v.array(v.object({ label: v.string(), value: v.any() })),
                        }),
                        type: v.literal('STATIC_DROPDOWN'),
                        required: v.boolean(),
                        defaultValue: v.optional(v.any()),
                      }),
                    ]),
                  ),
                ),
                authUrl: v.string(),
                tokenUrl: v.string(),
                scope: v.array(v.string()),
                prompt: v.optional(
                  v.union([
                    v.literal('none'),
                    v.literal('consent'),
                    v.literal('login'),
                    v.literal('omit'),
                  ]),
                ),
                pkce: v.optional(v.boolean()),
                pkceMethod: v.optional(v.union([v.literal('plain'), v.literal('S256')])),
                authorizationMethod: v.optional(v.picklist(['HEADER', 'BODY'])),
                grantType: v.optional(
                  v.union([
                    v.picklist(['authorization_code', 'client_credentials']),
                    v.literal('both_client_credentials_and_authorization_code'),
                  ]),
                ),
                extra: v.optional(v.record(v.string(), v.string())),
                type: v.literal('OAUTH2'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.object({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('SECRET_TEXT'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
            ]),
          ]),
        ),
        errorHandlingOptions: v.optional(
          v.object({
            retryOnFailure: v.partial(v.object({ defaultValue: v.boolean(), hide: v.boolean() })),
            continueOnFailure: v.partial(
              v.object({ defaultValue: v.boolean(), hide: v.boolean() }),
            ),
          }),
        ),
        type: v.picklist(['POLLING', 'WEBHOOK', 'APP_WEBHOOK', 'MANUAL']),
        sampleData: v.any(),
        handshakeConfiguration: v.optional(v.any()),
        renewConfiguration: v.optional(
          v.union([
            v.object({ strategy: v.literal('CRON'), cronExpression: v.string() }),
            v.object({ strategy: v.literal('NONE') }),
          ]),
        ),
        testStrategy: v.picklist(['SIMULATION', 'TEST_FUNCTION']),
      }),
    ),
  }),
  v.metadata({ ref: 'pieceInput' }),
)

export type PieceInput = v.InferOutput<typeof PieceInputSchema>

export const GitRepoInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    remoteUrl: v.string(),
    branch: v.string(),
    branchType: v.picklist(['PRODUCTION', 'DEVELOPMENT']),
    projectId: v.string(),
    slug: v.string(),
  }),
  v.metadata({ ref: 'git-repoInput' }),
)

export type GitRepoInput = v.InferOutput<typeof GitRepoInputSchema>

export const ProjectReleaseInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    projectId: v.string(),
    name: v.string(),
    description: v.optional(v.union([v.string(), v.null()])),
    importedBy: v.optional(v.union([v.string(), v.null()])),
    fileId: v.string(),
    type: v.picklist(['GIT', 'PROJECT', 'ROLLBACK']),
    importedByUser: v.optional(UserInputSchema),
  }),
  v.metadata({ ref: 'project-releaseInput' }),
)

export type ProjectReleaseInput = v.InferOutput<typeof ProjectReleaseInputSchema>

export const EmbeddingInputSchema = v.pipe(
  v.object({
    allowedEmbedOrigins: v.pipe(
      v.array(v.pipe(v.string(), v.url(), v.maxCodePoints(300))),
      v.minLength(1),
      v.maxLength(50),
    ),
  }),
  v.metadata({ ref: 'embeddingInput' }),
)

export type EmbeddingInput = v.InferOutput<typeof EmbeddingInputSchema>

export const FlowCreatedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.created'),
    data: v.strictObject({
      flow: v.strictObject({
        id: v.string(),
        externalId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(
        v.strictObject({
          displayName: v.string(),
          externalId: v.optional(v.union([v.string(), v.null()])),
        }),
      ),
    }),
  }),
  v.metadata({ ref: 'flow.created' }),
)

export type FlowCreated = v.InferOutput<typeof FlowCreatedSchema>

export const FlowUpdatedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.updated'),
    data: v.strictObject({
      flow: v.strictObject({
        id: v.string(),
        externalId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      flowVersion: v.strictObject({
        id: v.string(),
        displayName: v.string(),
        flowId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      request: v.union([
        v.pipe(
          v.strictObject({
            type: v.literal('MOVE_ACTION'),
            request: v.strictObject({
              name: v.string(),
              newParentStep: v.string(),
              stepLocationRelativeToNewParent: v.optional(
                v.picklist([
                  'AFTER',
                  'INSIDE_LOOP',
                  'INSIDE_BATCH',
                  'INSIDE_BRANCH',
                  'INSIDE_ON_SUCCESS_BRANCH',
                  'INSIDE_ON_FAILURE_BRANCH',
                ]),
              ),
              branchIndex: v.optional(v.number()),
            }),
          }),
          v.description('Move Action'),
        ),
        v.pipe(
          v.strictObject({
            type: v.literal('CHANGE_STATUS'),
            request: v.strictObject({ status: v.picklist(['ENABLED', 'DISABLED']) }),
          }),
          v.description('Change Status'),
        ),
        v.pipe(
          v.strictObject({
            type: v.literal('LOCK_AND_PUBLISH'),
            request: v.partial(v.strictObject({ status: v.picklist(['ENABLED', 'DISABLED']) })),
          }),
          v.description('Lock and Publish'),
        ),
        v.pipe(
          v.strictObject({
            type: v.literal('USE_AS_DRAFT'),
            request: v.strictObject({ versionId: v.string() }),
          }),
          v.description('Copy as Draft'),
        ),
        v.pipe(
          v.strictObject({ type: v.literal('LOCK_FLOW'), request: v.partial(v.strictObject({})) }),
          v.description('Lock Flow'),
        ),
        v.pipe(
          v.strictObject({
            type: v.literal('IMPORT_FLOW'),
            request: v.strictObject({
              displayName: v.string(),
              trigger: v.union([
                v.strictObject({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  nextAction: v.optional(v.any()),
                  lastUpdatedDate: v.string(),
                  type: v.literal('PIECE_TRIGGER'),
                  settings: v.strictObject({
                    sampleData: v.optional(
                      v.partial(
                        v.strictObject({
                          sampleDataFileId: v.string(),
                          sampleDataInputFileId: v.string(),
                          lastTestDate: v.string(),
                        }),
                      ),
                    ),
                    propertySettings: v.record(
                      v.string(),
                      v.strictObject({
                        type: v.picklist(['MANUAL', 'DYNAMIC']),
                        schema: v.optional(v.any()),
                      }),
                    ),
                    customLogoUrl: v.optional(v.string()),
                    pieceName: v.string(),
                    pieceVersion: v.pipe(v.string(), v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/)),
                    triggerName: v.optional(v.string()),
                    input: v.record(v.string(), v.any()),
                  }),
                }),
                v.strictObject({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  nextAction: v.optional(v.any()),
                  lastUpdatedDate: v.string(),
                  type: v.literal('EMPTY'),
                  settings: v.any(),
                }),
              ]),
              schemaVersion: v.optional(v.union([v.string(), v.null()])),
              notes: v.optional(
                v.union([
                  v.array(
                    v.strictObject({
                      id: v.string(),
                      content: v.string(),
                      ownerId: v.optional(v.union([v.string(), v.null()])),
                      color: v.picklist(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                      position: v.strictObject({ x: v.number(), y: v.number() }),
                      size: v.strictObject({ width: v.number(), height: v.number() }),
                      createdAt: v.string(),
                      updatedAt: v.string(),
                    }),
                  ),
                  v.null(),
                ]),
              ),
            }),
          }),
          v.description('Import Flow'),
        ),
        v.pipe(
          v.strictObject({
            type: v.literal('CHANGE_NAME'),
            request: v.strictObject({ displayName: v.string() }),
          }),
          v.description('Change Name'),
        ),
        v.pipe(
          v.strictObject({
            type: v.literal('DELETE_ACTION'),
            request: v.strictObject({ names: v.array(v.string()) }),
          }),
          v.description('Delete Action'),
        ),
        v.pipe(
          v.strictObject({
            type: v.literal('UPDATE_ACTION'),
            request: v.union([
              v.intersect([
                v.strictObject({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  skip: v.optional(v.boolean()),
                  type: v.literal('CODE'),
                }),
                v.strictObject({
                  settings: v.strictObject({
                    customLogoUrl: v.optional(v.string()),
                    sourceCode: v.strictObject({ packageJson: v.string(), code: v.string() }),
                    input: v.record(v.string(), v.any()),
                    errorHandlingOptions: v.optional(
                      v.partial(
                        v.strictObject({
                          continueOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                          retryOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                        }),
                      ),
                    ),
                    useDeno: v.optional(v.boolean()),
                  }),
                }),
              ]),
              v.intersect([
                v.strictObject({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  skip: v.optional(v.boolean()),
                  type: v.literal('LOOP_ON_ITEMS'),
                }),
                v.strictObject({
                  settings: v.strictObject({
                    customLogoUrl: v.optional(v.string()),
                    items: v.string(),
                  }),
                }),
              ]),
              v.intersect([
                v.strictObject({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  skip: v.optional(v.boolean()),
                  type: v.literal('PROCESS_IN_BATCHES'),
                }),
                v.strictObject({
                  settings: v.strictObject({
                    customLogoUrl: v.optional(v.string()),
                    items: v.string(),
                    batchSize: v.optional(v.number(), 10),
                    timeoutSeconds: v.optional(v.number()),
                    errorHandlingOptions: v.optional(
                      v.partial(
                        v.strictObject({
                          continueOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                          retryOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                        }),
                      ),
                    ),
                  }),
                }),
              ]),
              v.intersect([
                v.strictObject({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  skip: v.optional(v.boolean()),
                  type: v.literal('PIECE'),
                }),
                v.strictObject({
                  settings: v.strictObject({
                    customLogoUrl: v.optional(v.string()),
                    propertySettings: v.record(
                      v.string(),
                      v.strictObject({
                        type: v.picklist(['MANUAL', 'DYNAMIC']),
                        schema: v.optional(v.any()),
                      }),
                    ),
                    pieceName: v.string(),
                    pieceVersion: v.pipe(v.string(), v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/)),
                    actionName: v.optional(v.string()),
                    input: v.record(v.string(), v.any()),
                    errorHandlingOptions: v.optional(
                      v.partial(
                        v.strictObject({
                          continueOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                          retryOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                        }),
                      ),
                    ),
                  }),
                }),
              ]),
              v.intersect([
                v.strictObject({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  skip: v.optional(v.boolean()),
                  type: v.literal('ROUTER'),
                }),
                v.strictObject({
                  settings: v.strictObject({
                    customLogoUrl: v.optional(v.string()),
                    branches: v.array(
                      v.union([
                        v.strictObject({
                          conditions: v.array(
                            v.array(
                              v.union([
                                v.strictObject({
                                  firstValue: v.string(),
                                  secondValue: v.string(),
                                  caseSensitive: v.optional(v.boolean()),
                                  operator: v.optional(
                                    v.union([
                                      v.literal('TEXT_CONTAINS'),
                                      v.literal('TEXT_DOES_NOT_CONTAIN'),
                                      v.literal('TEXT_EXACTLY_MATCHES'),
                                      v.literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                      v.literal('TEXT_START_WITH'),
                                      v.literal('TEXT_DOES_NOT_START_WITH'),
                                      v.literal('TEXT_ENDS_WITH'),
                                      v.literal('TEXT_DOES_NOT_END_WITH'),
                                      v.literal('LIST_CONTAINS'),
                                      v.literal('LIST_DOES_NOT_CONTAIN'),
                                    ]),
                                  ),
                                }),
                                v.strictObject({
                                  firstValue: v.string(),
                                  secondValue: v.string(),
                                  operator: v.optional(
                                    v.union([
                                      v.literal('NUMBER_IS_GREATER_THAN'),
                                      v.literal('NUMBER_IS_LESS_THAN'),
                                      v.literal('NUMBER_IS_EQUAL_TO'),
                                    ]),
                                  ),
                                }),
                                v.strictObject({
                                  firstValue: v.string(),
                                  secondValue: v.string(),
                                  operator: v.optional(
                                    v.union([
                                      v.literal('DATE_IS_BEFORE'),
                                      v.literal('DATE_IS_EQUAL'),
                                      v.literal('DATE_IS_AFTER'),
                                    ]),
                                  ),
                                }),
                                v.strictObject({
                                  firstValue: v.string(),
                                  operator: v.optional(
                                    v.union([
                                      v.literal('EXISTS'),
                                      v.literal('DOES_NOT_EXIST'),
                                      v.literal('BOOLEAN_IS_TRUE'),
                                      v.literal('BOOLEAN_IS_FALSE'),
                                      v.literal('LIST_IS_EMPTY'),
                                      v.literal('LIST_IS_NOT_EMPTY'),
                                    ]),
                                  ),
                                }),
                              ]),
                            ),
                          ),
                          branchType: v.literal('CONDITION'),
                          branchName: v.string(),
                        }),
                        v.strictObject({
                          branchType: v.literal('FALLBACK'),
                          branchName: v.string(),
                        }),
                      ]),
                    ),
                    executionType: v.picklist(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
                  }),
                }),
              ]),
              v.intersect([
                v.strictObject({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  skip: v.optional(v.boolean()),
                  type: v.literal('AI_ROUTER'),
                }),
                v.strictObject({
                  settings: v.strictObject({
                    customLogoUrl: v.optional(v.string()),
                    text: v.string(),
                    question: v.string(),
                    branches: v.array(
                      v.union([
                        v.strictObject({
                          branchType: v.literal('CONDITION'),
                          branchName: v.string(),
                          description: v.optional(v.string()),
                        }),
                        v.strictObject({
                          branchType: v.literal('FALLBACK'),
                          branchName: v.string(),
                          description: v.optional(v.string()),
                        }),
                      ]),
                    ),
                    matchMode: v.optional(v.picklist(['BEST_MATCH', 'ALL_MATCHES'])),
                    minConfidence: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                    model: v.optional(v.string()),
                  }),
                }),
              ]),
            ]),
          }),
          v.description('Update Action'),
        ),
        v.pipe(
          v.strictObject({
            type: v.literal('ADD_ACTION'),
            request: v.strictObject({
              parentStep: v.string(),
              stepLocationRelativeToParent: v.optional(
                v.picklist([
                  'AFTER',
                  'INSIDE_LOOP',
                  'INSIDE_BATCH',
                  'INSIDE_BRANCH',
                  'INSIDE_ON_SUCCESS_BRANCH',
                  'INSIDE_ON_FAILURE_BRANCH',
                ]),
              ),
              branchIndex: v.optional(v.number()),
              action: v.union([
                v.intersect([
                  v.strictObject({
                    name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: v.boolean(),
                    displayName: v.string(),
                    skip: v.optional(v.boolean()),
                    type: v.literal('CODE'),
                  }),
                  v.strictObject({
                    settings: v.strictObject({
                      customLogoUrl: v.optional(v.string()),
                      sourceCode: v.strictObject({ packageJson: v.string(), code: v.string() }),
                      input: v.record(v.string(), v.any()),
                      errorHandlingOptions: v.optional(
                        v.partial(
                          v.strictObject({
                            continueOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                            retryOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                          }),
                        ),
                      ),
                      useDeno: v.optional(v.boolean()),
                    }),
                  }),
                ]),
                v.intersect([
                  v.strictObject({
                    name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: v.boolean(),
                    displayName: v.string(),
                    skip: v.optional(v.boolean()),
                    type: v.literal('LOOP_ON_ITEMS'),
                  }),
                  v.strictObject({
                    settings: v.strictObject({
                      customLogoUrl: v.optional(v.string()),
                      items: v.string(),
                    }),
                  }),
                ]),
                v.intersect([
                  v.strictObject({
                    name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: v.boolean(),
                    displayName: v.string(),
                    skip: v.optional(v.boolean()),
                    type: v.literal('PROCESS_IN_BATCHES'),
                  }),
                  v.strictObject({
                    settings: v.strictObject({
                      customLogoUrl: v.optional(v.string()),
                      items: v.string(),
                      batchSize: v.optional(v.number(), 10),
                      timeoutSeconds: v.optional(v.number()),
                      errorHandlingOptions: v.optional(
                        v.partial(
                          v.strictObject({
                            continueOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                            retryOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                          }),
                        ),
                      ),
                    }),
                  }),
                ]),
                v.intersect([
                  v.strictObject({
                    name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: v.boolean(),
                    displayName: v.string(),
                    skip: v.optional(v.boolean()),
                    type: v.literal('PIECE'),
                  }),
                  v.strictObject({
                    settings: v.strictObject({
                      customLogoUrl: v.optional(v.string()),
                      propertySettings: v.record(
                        v.string(),
                        v.strictObject({
                          type: v.picklist(['MANUAL', 'DYNAMIC']),
                          schema: v.optional(v.any()),
                        }),
                      ),
                      pieceName: v.string(),
                      pieceVersion: v.pipe(v.string(), v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/)),
                      actionName: v.optional(v.string()),
                      input: v.record(v.string(), v.any()),
                      errorHandlingOptions: v.optional(
                        v.partial(
                          v.strictObject({
                            continueOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                            retryOnFailure: v.partial(v.strictObject({ value: v.boolean() })),
                          }),
                        ),
                      ),
                    }),
                  }),
                ]),
                v.intersect([
                  v.strictObject({
                    name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: v.boolean(),
                    displayName: v.string(),
                    skip: v.optional(v.boolean()),
                    type: v.literal('ROUTER'),
                  }),
                  v.strictObject({
                    settings: v.strictObject({
                      customLogoUrl: v.optional(v.string()),
                      branches: v.array(
                        v.union([
                          v.strictObject({
                            conditions: v.array(
                              v.array(
                                v.union([
                                  v.strictObject({
                                    firstValue: v.string(),
                                    secondValue: v.string(),
                                    caseSensitive: v.optional(v.boolean()),
                                    operator: v.optional(
                                      v.union([
                                        v.literal('TEXT_CONTAINS'),
                                        v.literal('TEXT_DOES_NOT_CONTAIN'),
                                        v.literal('TEXT_EXACTLY_MATCHES'),
                                        v.literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                        v.literal('TEXT_START_WITH'),
                                        v.literal('TEXT_DOES_NOT_START_WITH'),
                                        v.literal('TEXT_ENDS_WITH'),
                                        v.literal('TEXT_DOES_NOT_END_WITH'),
                                        v.literal('LIST_CONTAINS'),
                                        v.literal('LIST_DOES_NOT_CONTAIN'),
                                      ]),
                                    ),
                                  }),
                                  v.strictObject({
                                    firstValue: v.string(),
                                    secondValue: v.string(),
                                    operator: v.optional(
                                      v.union([
                                        v.literal('NUMBER_IS_GREATER_THAN'),
                                        v.literal('NUMBER_IS_LESS_THAN'),
                                        v.literal('NUMBER_IS_EQUAL_TO'),
                                      ]),
                                    ),
                                  }),
                                  v.strictObject({
                                    firstValue: v.string(),
                                    secondValue: v.string(),
                                    operator: v.optional(
                                      v.union([
                                        v.literal('DATE_IS_BEFORE'),
                                        v.literal('DATE_IS_EQUAL'),
                                        v.literal('DATE_IS_AFTER'),
                                      ]),
                                    ),
                                  }),
                                  v.strictObject({
                                    firstValue: v.string(),
                                    operator: v.optional(
                                      v.union([
                                        v.literal('EXISTS'),
                                        v.literal('DOES_NOT_EXIST'),
                                        v.literal('BOOLEAN_IS_TRUE'),
                                        v.literal('BOOLEAN_IS_FALSE'),
                                        v.literal('LIST_IS_EMPTY'),
                                        v.literal('LIST_IS_NOT_EMPTY'),
                                      ]),
                                    ),
                                  }),
                                ]),
                              ),
                            ),
                            branchType: v.literal('CONDITION'),
                            branchName: v.string(),
                          }),
                          v.strictObject({
                            branchType: v.literal('FALLBACK'),
                            branchName: v.string(),
                          }),
                        ]),
                      ),
                      executionType: v.picklist(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
                    }),
                  }),
                ]),
                v.intersect([
                  v.strictObject({
                    name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: v.boolean(),
                    displayName: v.string(),
                    skip: v.optional(v.boolean()),
                    type: v.literal('AI_ROUTER'),
                  }),
                  v.strictObject({
                    settings: v.strictObject({
                      customLogoUrl: v.optional(v.string()),
                      text: v.string(),
                      question: v.string(),
                      branches: v.array(
                        v.union([
                          v.strictObject({
                            branchType: v.literal('CONDITION'),
                            branchName: v.string(),
                            description: v.optional(v.string()),
                          }),
                          v.strictObject({
                            branchType: v.literal('FALLBACK'),
                            branchName: v.string(),
                            description: v.optional(v.string()),
                          }),
                        ]),
                      ),
                      matchMode: v.optional(v.picklist(['BEST_MATCH', 'ALL_MATCHES'])),
                      minConfidence: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
                      model: v.optional(v.string()),
                    }),
                  }),
                ]),
              ]),
            }),
          }),
          v.description('Add Action'),
        ),
        v.pipe(
          v.strictObject({
            type: v.literal('UPDATE_TRIGGER'),
            request: v.union([
              v.strictObject({
                name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: v.boolean(),
                displayName: v.string(),
                nextAction: v.optional(v.any()),
                type: v.literal('EMPTY'),
                settings: v.any(),
              }),
              v.intersect([
                v.strictObject({
                  name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: v.boolean(),
                  displayName: v.string(),
                  nextAction: v.optional(v.any()),
                  type: v.literal('PIECE_TRIGGER'),
                }),
                v.strictObject({
                  settings: v.strictObject({
                    propertySettings: v.record(
                      v.string(),
                      v.strictObject({
                        type: v.picklist(['MANUAL', 'DYNAMIC']),
                        schema: v.optional(v.any()),
                      }),
                    ),
                    customLogoUrl: v.optional(v.string()),
                    pieceName: v.string(),
                    pieceVersion: v.pipe(v.string(), v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/)),
                    triggerName: v.optional(v.string()),
                    input: v.record(v.string(), v.any()),
                  }),
                }),
              ]),
            ]),
          }),
          v.description('Update Trigger'),
        ),
        v.pipe(
          v.strictObject({
            type: v.literal('CHANGE_FOLDER'),
            request: v.partial(v.strictObject({ folderId: v.union([v.string(), v.null()]) })),
          }),
          v.description('Change Folder'),
        ),
        v.pipe(
          v.strictObject({
            type: v.literal('DUPLICATE_ACTION'),
            request: v.strictObject({ stepName: v.string() }),
          }),
          v.description('Duplicate Action'),
        ),
        v.pipe(
          v.strictObject({
            type: v.literal('DELETE_BRANCH'),
            request: v.strictObject({ branchIndex: v.number(), stepName: v.string() }),
          }),
          v.description('Delete Branch'),
        ),
        v.pipe(
          v.strictObject({
            type: v.literal('ADD_BRANCH'),
            request: v.strictObject({
              branchIndex: v.number(),
              stepName: v.string(),
              conditions: v.optional(
                v.array(
                  v.array(
                    v.union([
                      v.strictObject({
                        firstValue: v.string(),
                        secondValue: v.string(),
                        caseSensitive: v.optional(v.boolean()),
                        operator: v.optional(
                          v.union([
                            v.literal('TEXT_CONTAINS'),
                            v.literal('TEXT_DOES_NOT_CONTAIN'),
                            v.literal('TEXT_EXACTLY_MATCHES'),
                            v.literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                            v.literal('TEXT_START_WITH'),
                            v.literal('TEXT_DOES_NOT_START_WITH'),
                            v.literal('TEXT_ENDS_WITH'),
                            v.literal('TEXT_DOES_NOT_END_WITH'),
                            v.literal('LIST_CONTAINS'),
                            v.literal('LIST_DOES_NOT_CONTAIN'),
                          ]),
                        ),
                      }),
                      v.strictObject({
                        firstValue: v.string(),
                        secondValue: v.string(),
                        operator: v.optional(
                          v.union([
                            v.literal('NUMBER_IS_GREATER_THAN'),
                            v.literal('NUMBER_IS_LESS_THAN'),
                            v.literal('NUMBER_IS_EQUAL_TO'),
                          ]),
                        ),
                      }),
                      v.strictObject({
                        firstValue: v.string(),
                        secondValue: v.string(),
                        operator: v.optional(
                          v.union([
                            v.literal('DATE_IS_BEFORE'),
                            v.literal('DATE_IS_EQUAL'),
                            v.literal('DATE_IS_AFTER'),
                          ]),
                        ),
                      }),
                      v.strictObject({
                        firstValue: v.string(),
                        operator: v.optional(
                          v.union([
                            v.literal('EXISTS'),
                            v.literal('DOES_NOT_EXIST'),
                            v.literal('BOOLEAN_IS_TRUE'),
                            v.literal('BOOLEAN_IS_FALSE'),
                            v.literal('LIST_IS_EMPTY'),
                            v.literal('LIST_IS_NOT_EMPTY'),
                          ]),
                        ),
                      }),
                    ]),
                  ),
                ),
              ),
              description: v.optional(v.string()),
              branchName: v.string(),
            }),
          }),
          v.description('Add Branch'),
        ),
        v.pipe(
          v.strictObject({
            type: v.literal('DUPLICATE_BRANCH'),
            request: v.strictObject({ branchIndex: v.number(), stepName: v.string() }),
          }),
          v.description('Duplicate Branch'),
        ),
        v.pipe(
          v.strictObject({
            type: v.literal('SET_SKIP_ACTION'),
            request: v.strictObject({ names: v.array(v.string()), skip: v.boolean() }),
          }),
          v.description('Skip Action'),
        ),
        v.pipe(
          v.strictObject({
            type: v.literal('UPDATE_METADATA'),
            request: v.partial(
              v.strictObject({ metadata: v.union([v.record(v.string(), v.any()), v.null()]) }),
            ),
          }),
          v.description('Update Metadata'),
        ),
        v.strictObject({
          type: v.literal('MOVE_BRANCH'),
          request: v.strictObject({
            sourceBranchIndex: v.number(),
            targetBranchIndex: v.number(),
            stepName: v.string(),
          }),
        }),
        v.strictObject({
          type: v.literal('SAVE_SAMPLE_DATA'),
          request: v.strictObject({
            stepName: v.string(),
            payload: v.any(),
            type: v.picklist(['INPUT', 'OUTPUT']),
          }),
        }),
        v.pipe(
          v.strictObject({
            type: v.literal('UPDATE_MINUTES_SAVED'),
            request: v.partial(
              v.strictObject({ timeSavedPerRun: v.union([v.number(), v.null()]) }),
            ),
          }),
          v.description('Update Minutes Saved'),
        ),
        v.pipe(
          v.strictObject({
            type: v.literal('UPDATE_OWNER'),
            request: v.strictObject({ ownerId: v.string() }),
          }),
          v.description('Update Owner'),
        ),
        v.pipe(
          v.strictObject({
            type: v.literal('UPDATE_NOTE'),
            request: v.strictObject({
              id: v.string(),
              content: v.string(),
              ownerId: v.optional(v.union([v.string(), v.null()])),
              color: v.picklist(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
              position: v.strictObject({ x: v.number(), y: v.number() }),
              size: v.strictObject({ width: v.number(), height: v.number() }),
            }),
          }),
          v.description('Update Note'),
        ),
        v.pipe(
          v.strictObject({
            type: v.literal('DELETE_NOTE'),
            request: v.strictObject({ id: v.string() }),
          }),
          v.description('Delete Note'),
        ),
        v.pipe(
          v.strictObject({
            type: v.literal('ADD_NOTE'),
            request: v.strictObject({
              id: v.string(),
              content: v.string(),
              color: v.picklist(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
              position: v.strictObject({ x: v.number(), y: v.number() }),
              size: v.strictObject({ width: v.number(), height: v.number() }),
            }),
          }),
          v.description('Add Note'),
        ),
        v.pipe(
          v.strictObject({
            type: v.literal('UPDATE_SAMPLE_DATA_INFO'),
            request: v.strictObject({
              stepName: v.string(),
              sampleDataSettings: v.optional(
                v.union([
                  v.partial(
                    v.strictObject({
                      sampleDataFileId: v.string(),
                      sampleDataInputFileId: v.string(),
                    }),
                  ),
                  v.null(),
                ]),
              ),
            }),
          }),
          v.description('Update Sample Data Info'),
        ),
      ]),
      reason: v.optional(v.string()),
      project: v.optional(
        v.strictObject({
          displayName: v.string(),
          externalId: v.optional(v.union([v.string(), v.null()])),
        }),
      ),
    }),
  }),
  v.metadata({ ref: 'flow.updated' }),
)

export type FlowUpdated = v.InferOutput<typeof FlowUpdatedSchema>

export const FlowDeletedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.deleted'),
    data: v.strictObject({
      flow: v.strictObject({
        id: v.string(),
        externalId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      flowVersion: v.strictObject({
        id: v.string(),
        displayName: v.string(),
        flowId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(
        v.strictObject({
          displayName: v.string(),
          externalId: v.optional(v.union([v.string(), v.null()])),
        }),
      ),
    }),
  }),
  v.metadata({ ref: 'flow.deleted' }),
)

export type FlowDeleted = v.InferOutput<typeof FlowDeletedSchema>

export const FlowPublishedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.published'),
    data: v.strictObject({
      flow: v.strictObject({
        id: v.string(),
        externalId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      flowVersion: v.strictObject({
        id: v.string(),
        displayName: v.string(),
        flowId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(
        v.strictObject({
          displayName: v.string(),
          externalId: v.optional(v.union([v.string(), v.null()])),
        }),
      ),
    }),
  }),
  v.metadata({ ref: 'flow.published' }),
)

export type FlowPublished = v.InferOutput<typeof FlowPublishedSchema>

export const FlowActivatedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.activated'),
    data: v.strictObject({
      flow: v.strictObject({
        id: v.string(),
        externalId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      flowVersion: v.strictObject({
        id: v.string(),
        displayName: v.string(),
        flowId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(
        v.strictObject({
          displayName: v.string(),
          externalId: v.optional(v.union([v.string(), v.null()])),
        }),
      ),
    }),
  }),
  v.metadata({ ref: 'flow.activated' }),
)

export type FlowActivated = v.InferOutput<typeof FlowActivatedSchema>

export const FlowDeactivatedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.deactivated'),
    data: v.strictObject({
      flow: v.strictObject({
        id: v.string(),
        externalId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      flowVersion: v.strictObject({
        id: v.string(),
        displayName: v.string(),
        flowId: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(
        v.strictObject({
          displayName: v.string(),
          externalId: v.optional(v.union([v.string(), v.null()])),
        }),
      ),
    }),
  }),
  v.metadata({ ref: 'flow.deactivated' }),
)

export type FlowDeactivated = v.InferOutput<typeof FlowDeactivatedSchema>

export const ConnectionUpsertedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('connection.upserted'),
    data: v.strictObject({
      connection: v.strictObject({
        displayName: v.string(),
        externalId: v.string(),
        pieceName: v.string(),
        status: v.string(),
        type: v.string(),
        id: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(v.strictObject({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'connection.upserted' }),
)

export type ConnectionUpserted = v.InferOutput<typeof ConnectionUpsertedSchema>

export const ConnectionDeletedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('connection.deleted'),
    data: v.strictObject({
      connection: v.strictObject({
        displayName: v.string(),
        externalId: v.string(),
        pieceName: v.string(),
        status: v.string(),
        type: v.string(),
        id: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(v.strictObject({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'connection.deleted' }),
)

export type ConnectionDeleted = v.InferOutput<typeof ConnectionDeletedSchema>

export const FolderCreatedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('folder.created'),
    data: v.strictObject({
      folder: v.strictObject({
        id: v.string(),
        displayName: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(v.strictObject({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'folder.created' }),
)

export type FolderCreated = v.InferOutput<typeof FolderCreatedSchema>

export const FolderUpdatedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('folder.updated'),
    data: v.strictObject({
      folder: v.strictObject({
        id: v.string(),
        displayName: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(v.strictObject({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'folder.updated' }),
)

export type FolderUpdated = v.InferOutput<typeof FolderUpdatedSchema>

export const FolderDeletedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('folder.deleted'),
    data: v.strictObject({
      folder: v.strictObject({
        id: v.string(),
        displayName: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(v.strictObject({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'folder.deleted' }),
)

export type FolderDeleted = v.InferOutput<typeof FolderDeletedSchema>

export const FlowRunStartedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.run.started'),
    data: v.strictObject({
      flowRun: v.strictObject({
        id: v.string(),
        startTime: v.optional(v.union([v.string(), v.null()])),
        finishTime: v.optional(v.union([v.string(), v.null()])),
        duration: v.optional(v.number()),
        triggeredBy: v.optional(v.string()),
        environment: v.string(),
        flowId: v.string(),
        flowVersionId: v.string(),
        stepNameToTest: v.optional(v.union([v.string(), v.null()])),
        flowDisplayName: v.optional(v.string()),
        status: v.string(),
      }),
      project: v.optional(v.strictObject({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'flow.run.started' }),
)

export type FlowRunStarted = v.InferOutput<typeof FlowRunStartedSchema>

export const FlowRunFinishedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.run.finished'),
    data: v.strictObject({
      flowRun: v.strictObject({
        id: v.string(),
        startTime: v.optional(v.union([v.string(), v.null()])),
        finishTime: v.optional(v.union([v.string(), v.null()])),
        duration: v.optional(v.number()),
        triggeredBy: v.optional(v.string()),
        environment: v.string(),
        flowId: v.string(),
        flowVersionId: v.string(),
        stepNameToTest: v.optional(v.union([v.string(), v.null()])),
        flowDisplayName: v.optional(v.string()),
        status: v.string(),
      }),
      project: v.optional(v.strictObject({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'flow.run.finished' }),
)

export type FlowRunFinished = v.InferOutput<typeof FlowRunFinishedSchema>

export const FlowRunRetriedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.run.retried'),
    data: v.strictObject({
      flowRun: v.strictObject({
        id: v.string(),
        startTime: v.optional(v.union([v.string(), v.null()])),
        finishTime: v.optional(v.union([v.string(), v.null()])),
        duration: v.optional(v.number()),
        triggeredBy: v.optional(v.string()),
        environment: v.string(),
        flowId: v.string(),
        flowVersionId: v.string(),
        stepNameToTest: v.optional(v.union([v.string(), v.null()])),
        flowDisplayName: v.optional(v.string()),
        status: v.string(),
      }),
      project: v.optional(v.strictObject({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'flow.run.retried' }),
)

export type FlowRunRetried = v.InferOutput<typeof FlowRunRetriedSchema>

export const UserSignedUpSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('user.signed.up'),
    data: v.partial(
      v.strictObject({
        source: v.union([v.literal('credentials'), v.literal('sso'), v.literal('managed')]),
        method: v.picklist(['EMAIL', 'GOOGLE', 'SAML', 'JWT']),
        user: v.strictObject({
          email: v.string(),
          id: v.string(),
          firstName: v.string(),
          lastName: v.string(),
        }),
      }),
    ),
  }),
  v.metadata({ ref: 'user.signed.up' }),
)

export type UserSignedUp = v.InferOutput<typeof UserSignedUpSchema>

export const UserSignedInSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('user.signed.in'),
    data: v.partial(
      v.strictObject({
        user: v.strictObject({
          email: v.string(),
          id: v.string(),
          firstName: v.string(),
          lastName: v.string(),
        }),
        method: v.picklist(['EMAIL', 'GOOGLE', 'SAML', 'JWT']),
      }),
    ),
  }),
  v.metadata({ ref: 'user.signed.in' }),
)

export type UserSignedIn = v.InferOutput<typeof UserSignedInSchema>

export const UserPasswordResetSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('user.password.reset'),
    data: v.partial(
      v.strictObject({
        user: v.strictObject({
          email: v.string(),
          id: v.string(),
          firstName: v.string(),
          lastName: v.string(),
        }),
      }),
    ),
  }),
  v.metadata({ ref: 'user.password.reset' }),
)

export type UserPasswordReset = v.InferOutput<typeof UserPasswordResetSchema>

export const UserInvitationSentSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('user.invitation.sent'),
    data: v.strictObject({
      invitation: v.strictObject({
        id: v.string(),
        email: v.string(),
        type: v.picklist(['PLATFORM', 'PROJECT']),
        platformRole: v.optional(v.union([v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']), v.null()])),
        projectId: v.optional(v.union([v.string(), v.null()])),
      }),
      projectRole: v.optional(
        v.union([v.strictObject({ id: v.string(), name: v.string() }), v.null()]),
      ),
    }),
  }),
  v.metadata({ ref: 'user.invitation.sent' }),
)

export type UserInvitationSent = v.InferOutput<typeof UserInvitationSentSchema>

export const UserInvitationAcceptedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('user.invitation.accepted'),
    data: v.strictObject({
      invitation: v.strictObject({
        id: v.string(),
        email: v.string(),
        type: v.picklist(['PLATFORM', 'PROJECT']),
        platformRole: v.optional(v.union([v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']), v.null()])),
        projectId: v.optional(v.union([v.string(), v.null()])),
      }),
      projectRole: v.optional(
        v.union([v.strictObject({ id: v.string(), name: v.string() }), v.null()]),
      ),
    }),
  }),
  v.metadata({ ref: 'user.invitation.accepted' }),
)

export type UserInvitationAccepted = v.InferOutput<typeof UserInvitationAcceptedSchema>

export const UserInvitationDeletedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('user.invitation.deleted'),
    data: v.strictObject({
      invitation: v.strictObject({
        id: v.string(),
        email: v.string(),
        type: v.picklist(['PLATFORM', 'PROJECT']),
        platformRole: v.optional(v.union([v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']), v.null()])),
        projectId: v.optional(v.union([v.string(), v.null()])),
      }),
      projectRole: v.optional(
        v.union([v.strictObject({ id: v.string(), name: v.string() }), v.null()]),
      ),
    }),
  }),
  v.metadata({ ref: 'user.invitation.deleted' }),
)

export type UserInvitationDeleted = v.InferOutput<typeof UserInvitationDeletedSchema>

export const UserEmailVerifiedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('user.email.verified'),
    data: v.partial(
      v.strictObject({
        user: v.strictObject({
          email: v.string(),
          id: v.string(),
          firstName: v.string(),
          lastName: v.string(),
        }),
      }),
    ),
  }),
  v.metadata({ ref: 'user.email.verified' }),
)

export type UserEmailVerified = v.InferOutput<typeof UserEmailVerifiedSchema>

export const SigningKeyCreatedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.union([v.literal('signing.key.created')]),
    data: v.strictObject({
      signingKey: v.strictObject({
        id: v.string(),
        created: v.string(),
        updated: v.string(),
        displayName: v.string(),
      }),
    }),
  }),
  v.metadata({ ref: 'signing.key.created' }),
)

export type SigningKeyCreated = v.InferOutput<typeof SigningKeyCreatedSchema>

export const ProjectRoleCreatedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.union([
      v.literal('project.role.created'),
      v.literal('project.role.updated'),
      v.literal('project.role.deleted'),
    ]),
    data: v.strictObject({
      projectRole: v.strictObject({
        id: v.string(),
        created: v.string(),
        updated: v.string(),
        name: v.string(),
        permissions: v.array(v.string()),
        platformId: v.optional(v.union([v.string(), v.null()])),
      }),
    }),
  }),
  v.metadata({ ref: 'project.role.created' }),
)

export type ProjectRoleCreated = v.InferOutput<typeof ProjectRoleCreatedSchema>

export const ProjectReleaseCreatedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('project.release.created'),
    data: v.strictObject({
      release: v.strictObject({
        name: v.string(),
        description: v.optional(v.union([v.string(), v.null()])),
        type: v.string(),
        projectId: v.string(),
        importedByUser: v.optional(
          v.strictObject({
            id: v.string(),
            email: v.string(),
            firstName: v.string(),
            status: v.string(),
            externalId: v.optional(v.union([v.string(), v.null()])),
            platformId: v.optional(v.union([v.string(), v.null()])),
            platformRole: v.string(),
            lastName: v.string(),
            created: v.string(),
            updated: v.string(),
            lastActiveDate: v.optional(v.union([v.string(), v.null()])),
            imageUrl: v.optional(v.union([v.string(), v.null()])),
          }),
        ),
      }),
    }),
  }),
  v.metadata({ ref: 'project.release.created' }),
)

export type ProjectReleaseCreated = v.InferOutput<typeof ProjectReleaseCreatedSchema>

export const TemplateSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    name: v.string(),
    type: v.picklist(['OFFICIAL', 'SHARED', 'CUSTOM']),
    summary: v.string(),
    description: v.string(),
    tags: v.array(
      v.strictObject({
        title: v.string(),
        color: v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/)),
        icon: v.optional(v.string()),
      }),
    ),
    blogUrl: v.optional(v.union([v.string(), v.null()])),
    metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    author: v.string(),
    categories: v.array(v.string()),
    pieces: v.array(v.string()),
    platformId: v.optional(v.union([v.string(), v.null()])),
    flows: v.optional(
      v.array(
        v.strictObject({
          displayName: v.string(),
          trigger: v.union([
            v.strictObject({
              name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
              valid: v.boolean(),
              displayName: v.string(),
              nextAction: v.optional(v.any()),
              lastUpdatedDate: v.string(),
              type: v.literal('PIECE_TRIGGER'),
              settings: v.strictObject({
                sampleData: v.optional(
                  v.partial(
                    v.strictObject({
                      sampleDataFileId: v.string(),
                      sampleDataInputFileId: v.string(),
                      lastTestDate: v.string(),
                    }),
                  ),
                ),
                propertySettings: v.record(
                  v.string(),
                  v.strictObject({
                    type: v.picklist(['MANUAL', 'DYNAMIC']),
                    schema: v.optional(v.any()),
                  }),
                ),
                customLogoUrl: v.optional(v.string()),
                pieceName: v.string(),
                pieceVersion: v.pipe(v.string(), v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/)),
                triggerName: v.optional(v.string()),
                input: v.record(v.string(), v.any()),
              }),
            }),
            v.strictObject({
              name: v.pipe(v.string(), v.regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
              valid: v.boolean(),
              displayName: v.string(),
              nextAction: v.optional(v.any()),
              lastUpdatedDate: v.string(),
              type: v.literal('EMPTY'),
              settings: v.any(),
            }),
          ]),
          valid: v.boolean(),
          schemaVersion: v.optional(v.union([v.string(), v.null()])),
          description: v.optional(v.string()),
          notes: v.optional(
            v.array(
              v.strictObject({
                id: v.string(),
                content: v.string(),
                ownerId: v.optional(v.union([v.string(), v.null()])),
                color: v.picklist(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                position: v.strictObject({ x: v.number(), y: v.number() }),
                size: v.strictObject({ width: v.number(), height: v.number() }),
                createdAt: v.string(),
                updatedAt: v.string(),
              }),
            ),
          ),
        }),
      ),
    ),
    tables: v.optional(
      v.array(
        v.strictObject({
          name: v.string(),
          externalId: v.string(),
          fields: v.array(
            v.strictObject({
              name: v.string(),
              type: v.string(),
              data: v.optional(
                v.union([
                  v.strictObject({ options: v.array(v.strictObject({ value: v.string() })) }),
                  v.null(),
                ]),
              ),
              externalId: v.string(),
            }),
          ),
          status: v.optional(v.union([v.string(), v.null()])),
          trigger: v.optional(v.union([v.string(), v.null()])),
          data: v.optional(
            v.union([
              v.strictObject({
                type: v.literal('CSV'),
                rows: v.array(v.array(v.strictObject({ fieldId: v.string(), value: v.string() }))),
              }),
              v.null(),
            ]),
          ),
        }),
      ),
    ),
    status: v.picklist(['PUBLISHED', 'ARCHIVED']),
  }),
  v.metadata({ ref: 'template' }),
)

export type Template = v.InferOutput<typeof TemplateSchema>

export const FolderSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    projectId: v.string(),
    displayName: v.string(),
    displayOrder: v.number(),
  }),
  v.metadata({ ref: 'folder' }),
)

export type Folder = v.InferOutput<typeof FolderSchema>

export const UserInvitationSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    email: v.string(),
    status: v.picklist(['PENDING', 'ACCEPTED']),
    type: v.picklist(['PLATFORM', 'PROJECT']),
    platformId: v.string(),
    platformRole: v.optional(v.union([v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']), v.null()])),
    projectId: v.optional(v.union([v.string(), v.null()])),
    projectRoleId: v.optional(v.union([v.string(), v.null()])),
    projectRole: v.optional(
      v.union([
        v.strictObject({
          id: v.string(),
          created: v.string(),
          updated: v.string(),
          name: v.string(),
          permissions: v.array(v.string()),
          platformId: v.optional(v.union([v.string(), v.null()])),
          type: v.string(),
          userCount: v.optional(v.number()),
        }),
        v.null(),
      ]),
    ),
  }),
  v.metadata({ ref: 'user-invitation' }),
)

export type UserInvitation = v.InferOutput<typeof UserInvitationSchema>

export const ProjectMemberSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
    userId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
    projectId: v.string(),
    projectRoleId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
  }),
  v.metadata({ ref: 'project-member' }),
)

export type ProjectMember = v.InferOutput<typeof ProjectMemberSchema>

export const ProjectSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    ownerId: v.string(),
    displayName: v.string(),
    platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
    maxConcurrentJobs: v.optional(v.union([v.number(), v.null()])),
    type: v.picklist(['TEAM', 'PERSONAL']),
    icon: v.strictObject({
      color: v.picklist([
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
    externalId: v.optional(v.union([v.string(), v.null()])),
    releasesEnabled: v.boolean(),
    metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    poolId: v.optional(v.union([v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)), v.null()])),
    plan: v.strictObject({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      projectId: v.string(),
      locked: v.optional(v.boolean(), false),
      name: v.string(),
      piecesFilterType: v.picklist(['NONE', 'ALLOWED']),
      pieces: v.array(v.string()),
    }),
    analytics: v.strictObject({
      totalUsers: v.number(),
      activeUsers: v.number(),
      totalFlows: v.number(),
      activeFlows: v.number(),
    }),
  }),
  v.metadata({ ref: 'project' }),
)

export type Project = v.InferOutput<typeof ProjectSchema>

export const FlowSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    projectId: v.string(),
    externalId: v.string(),
    ownerId: v.optional(v.union([v.string(), v.null()])),
    folderId: v.optional(v.union([v.string(), v.null()])),
    status: v.picklist(['ENABLED', 'DISABLED']),
    publishedVersionId: v.optional(v.union([v.string(), v.null()])),
    metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    operationStatus: v.picklist(['NONE', 'DELETING', 'ENABLING', 'DISABLING']),
    timeSavedPerRun: v.optional(v.union([v.number(), v.null()])),
    templateId: v.optional(v.union([v.string(), v.null()])),
  }),
  v.metadata({ ref: 'flow' }),
)

export type Flow = v.InferOutput<typeof FlowSchema>

export const FlowRunSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    projectId: v.string(),
    flowId: v.string(),
    parentRunId: v.optional(v.string()),
    failParentOnFailure: v.boolean(),
    triggeredBy: v.optional(v.string()),
    tags: v.optional(v.array(v.string())),
    flowVersionId: v.string(),
    flowVersion: v.optional(v.partial(v.strictObject({ displayName: v.string() }))),
    logsFileId: v.optional(v.union([v.string(), v.null()])),
    status: v.picklist([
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
    startTime: v.optional(v.union([v.string(), v.null()])),
    finishTime: v.optional(v.union([v.string(), v.null()])),
    environment: v.picklist(['PRODUCTION', 'TESTING']),
    steps: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    failedStep: v.optional(v.strictObject({ name: v.string(), displayName: v.string() })),
    stepNameToTest: v.optional(v.string()),
    archivedAt: v.optional(v.union([v.string(), v.null()])),
    stepsCount: v.optional(v.number()),
  }),
  v.metadata({ ref: 'flow-run' }),
)

export type FlowRun = v.InferOutput<typeof FlowRunSchema>

export const PieceSchema = v.pipe(
  v.strictObject({
    id: v.optional(v.string()),
    name: v.string(),
    displayName: v.string(),
    logoUrl: v.string(),
    description: v.string(),
    authors: v.array(v.string()),
    platformId: v.optional(v.string()),
    directoryPath: v.optional(v.string()),
    auth: v.optional(
      v.union([
        v.union([
          v.strictObject({
            displayName: v.string(),
            description: v.optional(v.string()),
            username: v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
            }),
            password: v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
            }),
            type: v.literal('BASIC_AUTH'),
            required: v.boolean(),
            defaultValue: v.optional(v.any()),
          }),
          v.strictObject({
            displayName: v.string(),
            description: v.optional(v.string()),
            props: v.record(
              v.string(),
              v.union([
                v.strictObject({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  type: v.literal('SHORT_TEXT'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
                v.strictObject({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  type: v.literal('LONG_TEXT'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
                v.strictObject({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  type: v.literal('NUMBER'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
                v.strictObject({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  type: v.literal('CHECKBOX'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
                v.strictObject({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                  options: v.strictObject({
                    disabled: v.optional(v.boolean()),
                    placeholder: v.optional(v.string()),
                    options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                  }),
                  type: v.literal('STATIC_DROPDOWN'),
                  required: v.boolean(),
                  defaultValue: v.optional(v.any()),
                }),
              ]),
            ),
            type: v.literal('CUSTOM_AUTH'),
            required: v.boolean(),
            defaultValue: v.optional(v.any()),
          }),
          v.strictObject({
            displayName: v.string(),
            description: v.optional(v.string()),
            props: v.optional(
              v.record(
                v.string(),
                v.union([
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('SHORT_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('SECRET_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    options: v.strictObject({
                      disabled: v.optional(v.boolean()),
                      placeholder: v.optional(v.string()),
                      options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                    }),
                    type: v.literal('STATIC_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                ]),
              ),
            ),
            authUrl: v.string(),
            tokenUrl: v.string(),
            scope: v.array(v.string()),
            prompt: v.optional(
              v.union([
                v.literal('none'),
                v.literal('consent'),
                v.literal('login'),
                v.literal('omit'),
              ]),
            ),
            pkce: v.optional(v.boolean()),
            pkceMethod: v.optional(v.union([v.literal('plain'), v.literal('S256')])),
            authorizationMethod: v.optional(v.picklist(['HEADER', 'BODY'])),
            grantType: v.optional(
              v.union([
                v.picklist(['authorization_code', 'client_credentials']),
                v.literal('both_client_credentials_and_authorization_code'),
              ]),
            ),
            extra: v.optional(v.record(v.string(), v.string())),
            type: v.literal('OAUTH2'),
            required: v.boolean(),
            defaultValue: v.optional(v.any()),
          }),
          v.strictObject({
            displayName: v.string(),
            description: v.optional(v.string()),
            type: v.literal('SECRET_TEXT'),
            required: v.boolean(),
            defaultValue: v.optional(v.any()),
          }),
        ]),
        v.array(
          v.union([
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              username: v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
              }),
              password: v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
              }),
              type: v.literal('BASIC_AUTH'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              props: v.record(
                v.string(),
                v.union([
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('SHORT_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('LONG_TEXT'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('NUMBER'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    type: v.literal('CHECKBOX'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                  v.strictObject({
                    displayName: v.string(),
                    description: v.optional(v.string()),
                    options: v.strictObject({
                      disabled: v.optional(v.boolean()),
                      placeholder: v.optional(v.string()),
                      options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                    }),
                    type: v.literal('STATIC_DROPDOWN'),
                    required: v.boolean(),
                    defaultValue: v.optional(v.any()),
                  }),
                ]),
              ),
              type: v.literal('CUSTOM_AUTH'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              props: v.optional(
                v.record(
                  v.string(),
                  v.union([
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('SHORT_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('SECRET_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      options: v.strictObject({
                        disabled: v.optional(v.boolean()),
                        placeholder: v.optional(v.string()),
                        options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                      }),
                      type: v.literal('STATIC_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                  ]),
                ),
              ),
              authUrl: v.string(),
              tokenUrl: v.string(),
              scope: v.array(v.string()),
              prompt: v.optional(
                v.union([
                  v.literal('none'),
                  v.literal('consent'),
                  v.literal('login'),
                  v.literal('omit'),
                ]),
              ),
              pkce: v.optional(v.boolean()),
              pkceMethod: v.optional(v.union([v.literal('plain'), v.literal('S256')])),
              authorizationMethod: v.optional(v.picklist(['HEADER', 'BODY'])),
              grantType: v.optional(
                v.union([
                  v.picklist(['authorization_code', 'client_credentials']),
                  v.literal('both_client_credentials_and_authorization_code'),
                ]),
              ),
              extra: v.optional(v.record(v.string(), v.string())),
              type: v.literal('OAUTH2'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
            v.strictObject({
              displayName: v.string(),
              description: v.optional(v.string()),
              type: v.literal('SECRET_TEXT'),
              required: v.boolean(),
              defaultValue: v.optional(v.any()),
            }),
          ]),
        ),
      ]),
    ),
    version: v.string(),
    categories: v.optional(
      v.array(
        v.picklist([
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
    minimumSupportedRelease: v.optional(v.string()),
    maximumSupportedRelease: v.optional(v.string()),
    i18n: v.optional(v.record(v.string(), v.record(v.string(), v.string()))),
    actions: v.record(
      v.string(),
      v.strictObject({
        name: v.string(),
        displayName: v.string(),
        description: v.string(),
        props: v.record(
          v.string(),
          v.union([
            v.union([
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('SHORT_TEXT'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('LONG_TEXT'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('MARKDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('CHECKBOX'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                options: v.strictObject({
                  disabled: v.optional(v.boolean()),
                  placeholder: v.optional(v.string()),
                  options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                }),
                type: v.literal('STATIC_DROPDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                options: v.strictObject({
                  disabled: v.optional(v.boolean()),
                  placeholder: v.optional(v.string()),
                  options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                }),
                type: v.literal('STATIC_MULTI_SELECT_DROPDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('DROPDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
                refreshers: v.array(v.string()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('MULTI_SELECT_DROPDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
                refreshers: v.array(v.string()),
              }),
              v.strictObject({
                refreshers: v.array(v.string()),
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('DYNAMIC'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('NUMBER'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                properties: v.record(
                  v.string(),
                  v.union([
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('SHORT_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('LONG_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      options: v.strictObject({
                        disabled: v.optional(v.boolean()),
                        placeholder: v.optional(v.string()),
                        options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                      }),
                      type: v.literal('STATIC_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('MULTI_SELECT_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                      refreshers: v.array(v.string()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      options: v.strictObject({
                        disabled: v.optional(v.boolean()),
                        placeholder: v.optional(v.string()),
                        options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                      }),
                      type: v.literal('STATIC_MULTI_SELECT_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('CHECKBOX'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('NUMBER'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('FILE'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('DATE_TIME'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                  ]),
                ),
                type: v.literal('ARRAY'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('OBJECT'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('JSON'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('DATE_TIME'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('FILE'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('COLOR'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
            ]),
            v.union([
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                username: v.strictObject({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                }),
                password: v.strictObject({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                }),
                type: v.literal('BASIC_AUTH'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                props: v.record(
                  v.string(),
                  v.union([
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('SHORT_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('LONG_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('NUMBER'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('CHECKBOX'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      options: v.strictObject({
                        disabled: v.optional(v.boolean()),
                        placeholder: v.optional(v.string()),
                        options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                      }),
                      type: v.literal('STATIC_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                  ]),
                ),
                type: v.literal('CUSTOM_AUTH'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                props: v.optional(
                  v.record(
                    v.string(),
                    v.union([
                      v.strictObject({
                        displayName: v.string(),
                        description: v.optional(v.string()),
                        type: v.literal('SHORT_TEXT'),
                        required: v.boolean(),
                        defaultValue: v.optional(v.any()),
                      }),
                      v.strictObject({
                        displayName: v.string(),
                        description: v.optional(v.string()),
                        type: v.literal('SECRET_TEXT'),
                        required: v.boolean(),
                        defaultValue: v.optional(v.any()),
                      }),
                      v.strictObject({
                        displayName: v.string(),
                        description: v.optional(v.string()),
                        options: v.strictObject({
                          disabled: v.optional(v.boolean()),
                          placeholder: v.optional(v.string()),
                          options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                        }),
                        type: v.literal('STATIC_DROPDOWN'),
                        required: v.boolean(),
                        defaultValue: v.optional(v.any()),
                      }),
                    ]),
                  ),
                ),
                authUrl: v.string(),
                tokenUrl: v.string(),
                scope: v.array(v.string()),
                prompt: v.optional(
                  v.union([
                    v.literal('none'),
                    v.literal('consent'),
                    v.literal('login'),
                    v.literal('omit'),
                  ]),
                ),
                pkce: v.optional(v.boolean()),
                pkceMethod: v.optional(v.union([v.literal('plain'), v.literal('S256')])),
                authorizationMethod: v.optional(v.picklist(['HEADER', 'BODY'])),
                grantType: v.optional(
                  v.union([
                    v.picklist(['authorization_code', 'client_credentials']),
                    v.literal('both_client_credentials_and_authorization_code'),
                  ]),
                ),
                extra: v.optional(v.record(v.string(), v.string())),
                type: v.literal('OAUTH2'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('SECRET_TEXT'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
            ]),
          ]),
        ),
        requireAuth: v.boolean(),
        errorHandlingOptions: v.optional(
          v.strictObject({
            retryOnFailure: v.partial(
              v.strictObject({ defaultValue: v.boolean(), hide: v.boolean() }),
            ),
            continueOnFailure: v.partial(
              v.strictObject({ defaultValue: v.boolean(), hide: v.boolean() }),
            ),
          }),
        ),
      }),
    ),
    triggers: v.record(
      v.string(),
      v.strictObject({
        name: v.string(),
        displayName: v.string(),
        description: v.string(),
        props: v.record(
          v.string(),
          v.union([
            v.union([
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('SHORT_TEXT'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('LONG_TEXT'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('MARKDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('CHECKBOX'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                options: v.strictObject({
                  disabled: v.optional(v.boolean()),
                  placeholder: v.optional(v.string()),
                  options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                }),
                type: v.literal('STATIC_DROPDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                options: v.strictObject({
                  disabled: v.optional(v.boolean()),
                  placeholder: v.optional(v.string()),
                  options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                }),
                type: v.literal('STATIC_MULTI_SELECT_DROPDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('DROPDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
                refreshers: v.array(v.string()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('MULTI_SELECT_DROPDOWN'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
                refreshers: v.array(v.string()),
              }),
              v.strictObject({
                refreshers: v.array(v.string()),
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('DYNAMIC'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('NUMBER'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                properties: v.record(
                  v.string(),
                  v.union([
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('SHORT_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('LONG_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      options: v.strictObject({
                        disabled: v.optional(v.boolean()),
                        placeholder: v.optional(v.string()),
                        options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                      }),
                      type: v.literal('STATIC_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('MULTI_SELECT_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                      refreshers: v.array(v.string()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      options: v.strictObject({
                        disabled: v.optional(v.boolean()),
                        placeholder: v.optional(v.string()),
                        options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                      }),
                      type: v.literal('STATIC_MULTI_SELECT_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('CHECKBOX'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('NUMBER'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('FILE'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('DATE_TIME'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                  ]),
                ),
                type: v.literal('ARRAY'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('OBJECT'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('JSON'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('DATE_TIME'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('FILE'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('COLOR'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
            ]),
            v.union([
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                username: v.strictObject({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                }),
                password: v.strictObject({
                  displayName: v.string(),
                  description: v.optional(v.string()),
                }),
                type: v.literal('BASIC_AUTH'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                props: v.record(
                  v.string(),
                  v.union([
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('SHORT_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('LONG_TEXT'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('NUMBER'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      type: v.literal('CHECKBOX'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                    v.strictObject({
                      displayName: v.string(),
                      description: v.optional(v.string()),
                      options: v.strictObject({
                        disabled: v.optional(v.boolean()),
                        placeholder: v.optional(v.string()),
                        options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                      }),
                      type: v.literal('STATIC_DROPDOWN'),
                      required: v.boolean(),
                      defaultValue: v.optional(v.any()),
                    }),
                  ]),
                ),
                type: v.literal('CUSTOM_AUTH'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                props: v.optional(
                  v.record(
                    v.string(),
                    v.union([
                      v.strictObject({
                        displayName: v.string(),
                        description: v.optional(v.string()),
                        type: v.literal('SHORT_TEXT'),
                        required: v.boolean(),
                        defaultValue: v.optional(v.any()),
                      }),
                      v.strictObject({
                        displayName: v.string(),
                        description: v.optional(v.string()),
                        type: v.literal('SECRET_TEXT'),
                        required: v.boolean(),
                        defaultValue: v.optional(v.any()),
                      }),
                      v.strictObject({
                        displayName: v.string(),
                        description: v.optional(v.string()),
                        options: v.strictObject({
                          disabled: v.optional(v.boolean()),
                          placeholder: v.optional(v.string()),
                          options: v.array(v.strictObject({ label: v.string(), value: v.any() })),
                        }),
                        type: v.literal('STATIC_DROPDOWN'),
                        required: v.boolean(),
                        defaultValue: v.optional(v.any()),
                      }),
                    ]),
                  ),
                ),
                authUrl: v.string(),
                tokenUrl: v.string(),
                scope: v.array(v.string()),
                prompt: v.optional(
                  v.union([
                    v.literal('none'),
                    v.literal('consent'),
                    v.literal('login'),
                    v.literal('omit'),
                  ]),
                ),
                pkce: v.optional(v.boolean()),
                pkceMethod: v.optional(v.union([v.literal('plain'), v.literal('S256')])),
                authorizationMethod: v.optional(v.picklist(['HEADER', 'BODY'])),
                grantType: v.optional(
                  v.union([
                    v.picklist(['authorization_code', 'client_credentials']),
                    v.literal('both_client_credentials_and_authorization_code'),
                  ]),
                ),
                extra: v.optional(v.record(v.string(), v.string())),
                type: v.literal('OAUTH2'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
              v.strictObject({
                displayName: v.string(),
                description: v.optional(v.string()),
                type: v.literal('SECRET_TEXT'),
                required: v.boolean(),
                defaultValue: v.optional(v.any()),
              }),
            ]),
          ]),
        ),
        errorHandlingOptions: v.optional(
          v.strictObject({
            retryOnFailure: v.partial(
              v.strictObject({ defaultValue: v.boolean(), hide: v.boolean() }),
            ),
            continueOnFailure: v.partial(
              v.strictObject({ defaultValue: v.boolean(), hide: v.boolean() }),
            ),
          }),
        ),
        type: v.picklist(['POLLING', 'WEBHOOK', 'APP_WEBHOOK', 'MANUAL']),
        sampleData: v.any(),
        handshakeConfiguration: v.optional(v.any()),
        renewConfiguration: v.optional(
          v.union([
            v.strictObject({ strategy: v.literal('CRON'), cronExpression: v.string() }),
            v.strictObject({ strategy: v.literal('NONE') }),
          ]),
        ),
        testStrategy: v.picklist(['SIMULATION', 'TEST_FUNCTION']),
      }),
    ),
  }),
  v.metadata({ ref: 'piece' }),
)

export type Piece = v.InferOutput<typeof PieceSchema>

export const GitRepoSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    remoteUrl: v.string(),
    branch: v.string(),
    branchType: v.picklist(['PRODUCTION', 'DEVELOPMENT']),
    projectId: v.string(),
    slug: v.string(),
  }),
  v.metadata({ ref: 'git-repo' }),
)

export type GitRepo = v.InferOutput<typeof GitRepoSchema>

export const ProjectReleaseSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    projectId: v.string(),
    name: v.string(),
    description: v.optional(v.union([v.string(), v.null()])),
    importedBy: v.optional(v.union([v.string(), v.null()])),
    fileId: v.string(),
    type: v.picklist(['GIT', 'PROJECT', 'ROLLBACK']),
    importedByUser: v.optional(UserSchema),
  }),
  v.metadata({ ref: 'project-release' }),
)

export type ProjectRelease = v.InferOutput<typeof ProjectReleaseSchema>

export const EmbeddingSchema = v.pipe(
  v.strictObject({
    allowedEmbedOrigins: v.pipe(
      v.array(v.pipe(v.string(), v.url(), v.maxCodePoints(300))),
      v.minLength(1),
      v.maxLength(50),
    ),
  }),
  v.metadata({ ref: 'embedding' }),
)

export type Embedding = v.InferOutput<typeof EmbeddingSchema>

export const VariableInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    name: v.string(),
    projectId: v.string(),
    platformId: v.string(),
    ownerId: v.optional(v.union([v.string(), v.null()])),
    owner: v.optional(v.union([UserInputSchema, v.null()])),
    metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
  }),
  v.metadata({ ref: 'variableInput' }),
)

export type VariableInput = v.InferOutput<typeof VariableInputSchema>

export const VariableSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    name: v.string(),
    projectId: v.string(),
    platformId: v.string(),
    ownerId: v.optional(v.union([v.string(), v.null()])),
    owner: v.optional(v.union([UserSchema, v.null()])),
    metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
  }),
  v.metadata({ ref: 'variable' }),
)

export type Variable = v.InferOutput<typeof VariableSchema>

export const AuditLogRetentionUpdatedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('audit.log.retention.updated'),
    data: v.object({
      previousRetentionDays: v.union([v.number(), v.null()]),
      retentionDays: v.union([v.number(), v.null()]),
      instanceLimitDays: v.union([v.number(), v.null()]),
    }),
  }),
  v.metadata({ ref: 'audit.log.retention.updatedInput' }),
)

export type AuditLogRetentionUpdatedInput = v.InferOutput<
  typeof AuditLogRetentionUpdatedInputSchema
>

export const AuditLogRetentionUpdatedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('audit.log.retention.updated'),
    data: v.strictObject({
      previousRetentionDays: v.union([v.number(), v.null()]),
      retentionDays: v.union([v.number(), v.null()]),
      instanceLimitDays: v.union([v.number(), v.null()]),
    }),
  }),
  v.metadata({ ref: 'audit.log.retention.updated' }),
)

export type AuditLogRetentionUpdated = v.InferOutput<typeof AuditLogRetentionUpdatedSchema>

export const AuthenticationEmailEnabledInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('authentication.email.enabled'),
    data: v.partial(v.object({})),
  }),
  v.metadata({ ref: 'authentication.email.enabledInput' }),
)

export type AuthenticationEmailEnabledInput = v.InferOutput<
  typeof AuthenticationEmailEnabledInputSchema
>

export const AuthenticationEmailEnabledSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('authentication.email.enabled'),
    data: v.partial(v.strictObject({})),
  }),
  v.metadata({ ref: 'authentication.email.enabled' }),
)

export type AuthenticationEmailEnabled = v.InferOutput<typeof AuthenticationEmailEnabledSchema>

export const AuthenticationEmailDisabledInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('authentication.email.disabled'),
    data: v.partial(v.object({})),
  }),
  v.metadata({ ref: 'authentication.email.disabledInput' }),
)

export type AuthenticationEmailDisabledInput = v.InferOutput<
  typeof AuthenticationEmailDisabledInputSchema
>

export const AuthenticationEmailDisabledSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('authentication.email.disabled'),
    data: v.partial(v.strictObject({})),
  }),
  v.metadata({ ref: 'authentication.email.disabled' }),
)

export type AuthenticationEmailDisabled = v.InferOutput<typeof AuthenticationEmailDisabledSchema>

export const AuthenticationGoogleEnabledInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('authentication.google.enabled'),
    data: v.partial(v.object({})),
  }),
  v.metadata({ ref: 'authentication.google.enabledInput' }),
)

export type AuthenticationGoogleEnabledInput = v.InferOutput<
  typeof AuthenticationGoogleEnabledInputSchema
>

export const AuthenticationGoogleEnabledSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('authentication.google.enabled'),
    data: v.partial(v.strictObject({})),
  }),
  v.metadata({ ref: 'authentication.google.enabled' }),
)

export type AuthenticationGoogleEnabled = v.InferOutput<typeof AuthenticationGoogleEnabledSchema>

export const AuthenticationGoogleDisabledInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('authentication.google.disabled'),
    data: v.partial(v.object({})),
  }),
  v.metadata({ ref: 'authentication.google.disabledInput' }),
)

export type AuthenticationGoogleDisabledInput = v.InferOutput<
  typeof AuthenticationGoogleDisabledInputSchema
>

export const AuthenticationGoogleDisabledSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('authentication.google.disabled'),
    data: v.partial(v.strictObject({})),
  }),
  v.metadata({ ref: 'authentication.google.disabled' }),
)

export type AuthenticationGoogleDisabled = v.InferOutput<typeof AuthenticationGoogleDisabledSchema>

export const AuthenticationAllowedDomainAddedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('authentication.allowed.domain.added'),
    data: v.object({ domain: v.string() }),
  }),
  v.metadata({ ref: 'authentication.allowed.domain.addedInput' }),
)

export type AuthenticationAllowedDomainAddedInput = v.InferOutput<
  typeof AuthenticationAllowedDomainAddedInputSchema
>

export const AuthenticationAllowedDomainAddedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('authentication.allowed.domain.added'),
    data: v.strictObject({ domain: v.string() }),
  }),
  v.metadata({ ref: 'authentication.allowed.domain.added' }),
)

export type AuthenticationAllowedDomainAdded = v.InferOutput<
  typeof AuthenticationAllowedDomainAddedSchema
>

export const AuthenticationAllowedDomainRemovedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('authentication.allowed.domain.removed'),
    data: v.object({ domain: v.string() }),
  }),
  v.metadata({ ref: 'authentication.allowed.domain.removedInput' }),
)

export type AuthenticationAllowedDomainRemovedInput = v.InferOutput<
  typeof AuthenticationAllowedDomainRemovedInputSchema
>

export const AuthenticationAllowedDomainRemovedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('authentication.allowed.domain.removed'),
    data: v.strictObject({ domain: v.string() }),
  }),
  v.metadata({ ref: 'authentication.allowed.domain.removed' }),
)

export type AuthenticationAllowedDomainRemoved = v.InferOutput<
  typeof AuthenticationAllowedDomainRemovedSchema
>

export const AuthenticationAllowedDomainEnforcementEnabledInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('authentication.allowed.domain.enforcement.enabled'),
    data: v.partial(v.object({})),
  }),
  v.metadata({ ref: 'authentication.allowed.domain.enforcement.enabledInput' }),
)

export type AuthenticationAllowedDomainEnforcementEnabledInput = v.InferOutput<
  typeof AuthenticationAllowedDomainEnforcementEnabledInputSchema
>

export const AuthenticationAllowedDomainEnforcementEnabledSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('authentication.allowed.domain.enforcement.enabled'),
    data: v.partial(v.strictObject({})),
  }),
  v.metadata({ ref: 'authentication.allowed.domain.enforcement.enabled' }),
)

export type AuthenticationAllowedDomainEnforcementEnabled = v.InferOutput<
  typeof AuthenticationAllowedDomainEnforcementEnabledSchema
>

export const AuthenticationAllowedDomainEnforcementDisabledInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('authentication.allowed.domain.enforcement.disabled'),
    data: v.partial(v.object({})),
  }),
  v.metadata({ ref: 'authentication.allowed.domain.enforcement.disabledInput' }),
)

export type AuthenticationAllowedDomainEnforcementDisabledInput = v.InferOutput<
  typeof AuthenticationAllowedDomainEnforcementDisabledInputSchema
>

export const AuthenticationAllowedDomainEnforcementDisabledSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('authentication.allowed.domain.enforcement.disabled'),
    data: v.partial(v.strictObject({})),
  }),
  v.metadata({ ref: 'authentication.allowed.domain.enforcement.disabled' }),
)

export type AuthenticationAllowedDomainEnforcementDisabled = v.InferOutput<
  typeof AuthenticationAllowedDomainEnforcementDisabledSchema
>

export const SsoDomainAddedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('sso.domain.added'),
    data: v.object({ domain: v.string() }),
  }),
  v.metadata({ ref: 'sso.domain.addedInput' }),
)

export type SsoDomainAddedInput = v.InferOutput<typeof SsoDomainAddedInputSchema>

export const SsoDomainAddedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('sso.domain.added'),
    data: v.strictObject({ domain: v.string() }),
  }),
  v.metadata({ ref: 'sso.domain.added' }),
)

export type SsoDomainAdded = v.InferOutput<typeof SsoDomainAddedSchema>

export const SsoDomainVerifiedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('sso.domain.verified'),
    data: v.object({ domain: v.string() }),
  }),
  v.metadata({ ref: 'sso.domain.verifiedInput' }),
)

export type SsoDomainVerifiedInput = v.InferOutput<typeof SsoDomainVerifiedInputSchema>

export const SsoDomainVerifiedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('sso.domain.verified'),
    data: v.strictObject({ domain: v.string() }),
  }),
  v.metadata({ ref: 'sso.domain.verified' }),
)

export type SsoDomainVerified = v.InferOutput<typeof SsoDomainVerifiedSchema>

export const SsoDomainVerificationCancelledInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('sso.domain.verification.cancelled'),
    data: v.object({ domain: v.string() }),
  }),
  v.metadata({ ref: 'sso.domain.verification.cancelledInput' }),
)

export type SsoDomainVerificationCancelledInput = v.InferOutput<
  typeof SsoDomainVerificationCancelledInputSchema
>

export const SsoDomainVerificationCancelledSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('sso.domain.verification.cancelled'),
    data: v.strictObject({ domain: v.string() }),
  }),
  v.metadata({ ref: 'sso.domain.verification.cancelled' }),
)

export type SsoDomainVerificationCancelled = v.InferOutput<
  typeof SsoDomainVerificationCancelledSchema
>

export const SsoDomainRemovedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('sso.domain.removed'),
    data: v.object({ domain: v.string() }),
  }),
  v.metadata({ ref: 'sso.domain.removedInput' }),
)

export type SsoDomainRemovedInput = v.InferOutput<typeof SsoDomainRemovedInputSchema>

export const SsoDomainRemovedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('sso.domain.removed'),
    data: v.strictObject({ domain: v.string() }),
  }),
  v.metadata({ ref: 'sso.domain.removed' }),
)

export type SsoDomainRemoved = v.InferOutput<typeof SsoDomainRemovedSchema>

export const SsoDomainExpiredInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('sso.domain.expired'),
    data: v.object({ domain: v.string() }),
  }),
  v.metadata({ ref: 'sso.domain.expiredInput' }),
)

export type SsoDomainExpiredInput = v.InferOutput<typeof SsoDomainExpiredInputSchema>

export const SsoDomainExpiredSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('sso.domain.expired'),
    data: v.strictObject({ domain: v.string() }),
  }),
  v.metadata({ ref: 'sso.domain.expired' }),
)

export type SsoDomainExpired = v.InferOutput<typeof SsoDomainExpiredSchema>

export const SsoSamlConnectedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('sso.saml.connected'),
    data: v.partial(v.object({})),
  }),
  v.metadata({ ref: 'sso.saml.connectedInput' }),
)

export type SsoSamlConnectedInput = v.InferOutput<typeof SsoSamlConnectedInputSchema>

export const SsoSamlConnectedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('sso.saml.connected'),
    data: v.partial(v.strictObject({})),
  }),
  v.metadata({ ref: 'sso.saml.connected' }),
)

export type SsoSamlConnected = v.InferOutput<typeof SsoSamlConnectedSchema>

export const SsoSamlReplacedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('sso.saml.replaced'),
    data: v.partial(v.object({})),
  }),
  v.metadata({ ref: 'sso.saml.replacedInput' }),
)

export type SsoSamlReplacedInput = v.InferOutput<typeof SsoSamlReplacedInputSchema>

export const SsoSamlReplacedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('sso.saml.replaced'),
    data: v.partial(v.strictObject({})),
  }),
  v.metadata({ ref: 'sso.saml.replaced' }),
)

export type SsoSamlReplaced = v.InferOutput<typeof SsoSamlReplacedSchema>

export const SsoSamlDisabledInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('sso.saml.disabled'),
    data: v.partial(v.object({})),
  }),
  v.metadata({ ref: 'sso.saml.disabledInput' }),
)

export type SsoSamlDisabledInput = v.InferOutput<typeof SsoSamlDisabledInputSchema>

export const SsoSamlDisabledSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('sso.saml.disabled'),
    data: v.partial(v.strictObject({})),
  }),
  v.metadata({ ref: 'sso.saml.disabled' }),
)

export type SsoSamlDisabled = v.InferOutput<typeof SsoSamlDisabledSchema>

export const SsoSamlEnabledSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('sso.saml.enabled'),
    data: v.partial(v.strictObject({})),
  }),
  v.metadata({ ref: 'sso.saml.enabled' }),
)

export type SsoSamlEnabled = v.InferOutput<typeof SsoSamlEnabledSchema>

export const SsoSamlRemovedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('sso.saml.removed'),
    data: v.partial(v.strictObject({})),
  }),
  v.metadata({ ref: 'sso.saml.removed' }),
)

export type SsoSamlRemoved = v.InferOutput<typeof SsoSamlRemovedSchema>

export const AgentActionExecutedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('agent.action.executed'),
    data: v.strictObject({
      source: v.picklist(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER']),
      conversation: v.optional(
        v.strictObject({
          id: v.string(),
          source: v.picklist(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER']),
        }),
      ),
      agent: v.optional(v.strictObject({ id: v.string(), displayName: v.optional(v.string()) })),
      flow: v.optional(v.strictObject({ id: v.string(), runId: v.string() })),
      action: v.union([
        v.strictObject({
          kind: v.literal('PIECE'),
          pieceName: v.string(),
          pieceDisplayName: v.string(),
          actionName: v.string(),
          displayName: v.string(),
        }),
        v.strictObject({ kind: v.literal('FLOW'), flowId: v.string(), displayName: v.string() }),
      ]),
      outcome: v.optional(v.picklist(['SUCCEEDED', 'FAILED'])),
      connection: v.optional(
        v.strictObject({ externalId: v.string(), label: v.optional(v.string()) }),
      ),
    }),
  }),
  v.metadata({ ref: 'agent.action.executed' }),
)

export type AgentActionExecuted = v.InferOutput<typeof AgentActionExecutedSchema>

export const FlowApprovalRequestedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.approval.requested'),
    data: v.object({
      approvalRequestId: v.string(),
      flowId: v.string(),
      flowVersionId: v.string(),
      flowDisplayName: v.optional(v.string()),
      rejectionReason: v.optional(v.union([v.string(), v.null()])),
    }),
  }),
  v.metadata({ ref: 'flow.approval.requestedInput' }),
)

export type FlowApprovalRequestedInput = v.InferOutput<typeof FlowApprovalRequestedInputSchema>

export const FlowApprovalRequestedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.approval.requested'),
    data: v.strictObject({
      approvalRequestId: v.string(),
      flowId: v.string(),
      flowVersionId: v.string(),
      flowDisplayName: v.optional(v.string()),
      rejectionReason: v.optional(v.union([v.string(), v.null()])),
    }),
  }),
  v.metadata({ ref: 'flow.approval.requested' }),
)

export type FlowApprovalRequested = v.InferOutput<typeof FlowApprovalRequestedSchema>

export const FlowApprovalGrantedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.approval.granted'),
    data: v.object({
      approvalRequestId: v.string(),
      flowId: v.string(),
      flowVersionId: v.string(),
      flowDisplayName: v.optional(v.string()),
      rejectionReason: v.optional(v.union([v.string(), v.null()])),
    }),
  }),
  v.metadata({ ref: 'flow.approval.grantedInput' }),
)

export type FlowApprovalGrantedInput = v.InferOutput<typeof FlowApprovalGrantedInputSchema>

export const FlowApprovalGrantedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.approval.granted'),
    data: v.strictObject({
      approvalRequestId: v.string(),
      flowId: v.string(),
      flowVersionId: v.string(),
      flowDisplayName: v.optional(v.string()),
      rejectionReason: v.optional(v.union([v.string(), v.null()])),
    }),
  }),
  v.metadata({ ref: 'flow.approval.granted' }),
)

export type FlowApprovalGranted = v.InferOutput<typeof FlowApprovalGrantedSchema>

export const FlowApprovalRejectedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.approval.rejected'),
    data: v.object({
      approvalRequestId: v.string(),
      flowId: v.string(),
      flowVersionId: v.string(),
      flowDisplayName: v.optional(v.string()),
      rejectionReason: v.optional(v.union([v.string(), v.null()])),
    }),
  }),
  v.metadata({ ref: 'flow.approval.rejectedInput' }),
)

export type FlowApprovalRejectedInput = v.InferOutput<typeof FlowApprovalRejectedInputSchema>

export const FlowApprovalRejectedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.approval.rejected'),
    data: v.strictObject({
      approvalRequestId: v.string(),
      flowId: v.string(),
      flowVersionId: v.string(),
      flowDisplayName: v.optional(v.string()),
      rejectionReason: v.optional(v.union([v.string(), v.null()])),
    }),
  }),
  v.metadata({ ref: 'flow.approval.rejected' }),
)

export type FlowApprovalRejected = v.InferOutput<typeof FlowApprovalRejectedSchema>

export const FlowApprovalWithdrawnInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.approval.withdrawn'),
    data: v.object({
      approvalRequestId: v.string(),
      flowId: v.string(),
      flowVersionId: v.string(),
      flowDisplayName: v.optional(v.string()),
      rejectionReason: v.optional(v.union([v.string(), v.null()])),
    }),
  }),
  v.metadata({ ref: 'flow.approval.withdrawnInput' }),
)

export type FlowApprovalWithdrawnInput = v.InferOutput<typeof FlowApprovalWithdrawnInputSchema>

export const FlowApprovalWithdrawnSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.approval.withdrawn'),
    data: v.strictObject({
      approvalRequestId: v.string(),
      flowId: v.string(),
      flowVersionId: v.string(),
      flowDisplayName: v.optional(v.string()),
      rejectionReason: v.optional(v.union([v.string(), v.null()])),
    }),
  }),
  v.metadata({ ref: 'flow.approval.withdrawn' }),
)

export type FlowApprovalWithdrawn = v.InferOutput<typeof FlowApprovalWithdrawnSchema>

export const FlowPiecesUpgradedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.pieces.upgraded'),
    data: v.object({
      flowId: v.string(),
      flowVersionId: v.string(),
      steps: v.array(
        v.object({
          stepName: v.string(),
          actionOrTriggerName: v.string(),
          decision: v.picklist(['UPGRADED', 'KEPT']),
          prevVersion: v.string(),
          newVersion: v.optional(v.union([v.string(), v.null()])),
        }),
      ),
    }),
  }),
  v.metadata({ ref: 'flow.pieces.upgradedInput' }),
)

export type FlowPiecesUpgradedInput = v.InferOutput<typeof FlowPiecesUpgradedInputSchema>

export const FlowPiecesUpgradedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.pieces.upgraded'),
    data: v.strictObject({
      flowId: v.string(),
      flowVersionId: v.string(),
      steps: v.array(
        v.strictObject({
          stepName: v.string(),
          actionOrTriggerName: v.string(),
          decision: v.picklist(['UPGRADED', 'KEPT']),
          prevVersion: v.string(),
          newVersion: v.optional(v.union([v.string(), v.null()])),
        }),
      ),
    }),
  }),
  v.metadata({ ref: 'flow.pieces.upgraded' }),
)

export type FlowPiecesUpgraded = v.InferOutput<typeof FlowPiecesUpgradedSchema>

export const FlowPiecesRevertedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.pieces.reverted'),
    data: v.object({
      flowId: v.string(),
      flowVersionId: v.string(),
      steps: v.array(
        v.object({
          stepName: v.string(),
          actionOrTriggerName: v.string(),
          prevVersion: v.string(),
          newVersion: v.string(),
        }),
      ),
    }),
  }),
  v.metadata({ ref: 'flow.pieces.revertedInput' }),
)

export type FlowPiecesRevertedInput = v.InferOutput<typeof FlowPiecesRevertedInputSchema>

export const FlowPiecesRevertedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.pieces.reverted'),
    data: v.strictObject({
      flowId: v.string(),
      flowVersionId: v.string(),
      steps: v.array(
        v.strictObject({
          stepName: v.string(),
          actionOrTriggerName: v.string(),
          prevVersion: v.string(),
          newVersion: v.string(),
        }),
      ),
    }),
  }),
  v.metadata({ ref: 'flow.pieces.reverted' }),
)

export type FlowPiecesReverted = v.InferOutput<typeof FlowPiecesRevertedSchema>

export const FlowRunResumedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.run.resumed'),
    data: v.object({
      flowRun: v.object({
        id: v.string(),
        startTime: v.optional(v.union([v.string(), v.null()])),
        finishTime: v.optional(v.union([v.string(), v.null()])),
        duration: v.optional(v.number()),
        triggeredBy: v.optional(v.string()),
        environment: v.string(),
        flowId: v.string(),
        flowVersionId: v.string(),
        stepNameToTest: v.optional(v.union([v.string(), v.null()])),
        flowDisplayName: v.optional(v.string()),
        status: v.string(),
      }),
      project: v.optional(v.object({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'flow.run.resumedInput' }),
)

export type FlowRunResumedInput = v.InferOutput<typeof FlowRunResumedInputSchema>

export const FlowRunResumedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('flow.run.resumed'),
    data: v.strictObject({
      flowRun: v.strictObject({
        id: v.string(),
        startTime: v.optional(v.union([v.string(), v.null()])),
        finishTime: v.optional(v.union([v.string(), v.null()])),
        duration: v.optional(v.number()),
        triggeredBy: v.optional(v.string()),
        environment: v.string(),
        flowId: v.string(),
        flowVersionId: v.string(),
        stepNameToTest: v.optional(v.union([v.string(), v.null()])),
        flowDisplayName: v.optional(v.string()),
        status: v.string(),
      }),
      project: v.optional(v.strictObject({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'flow.run.resumed' }),
)

export type FlowRunResumed = v.InferOutput<typeof FlowRunResumedSchema>

export const AgentCreatedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('agent.created'),
    data: v.object({
      agent: v.object({
        id: v.string(),
        displayName: v.string(),
        publishedDigest: v.optional(v.string()),
        publishedToolNames: v.optional(v.array(v.string())),
      }),
    }),
  }),
  v.metadata({ ref: 'agent.createdInput' }),
)

export type AgentCreatedInput = v.InferOutput<typeof AgentCreatedInputSchema>

export const AgentCreatedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('agent.created'),
    data: v.strictObject({
      agent: v.strictObject({
        id: v.string(),
        displayName: v.string(),
        publishedDigest: v.optional(v.string()),
        publishedToolNames: v.optional(v.array(v.string())),
      }),
    }),
  }),
  v.metadata({ ref: 'agent.created' }),
)

export type AgentCreated = v.InferOutput<typeof AgentCreatedSchema>

export const AgentUpdatedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('agent.updated'),
    data: v.object({
      agent: v.object({
        id: v.string(),
        displayName: v.string(),
        publishedDigest: v.optional(v.string()),
        publishedToolNames: v.optional(v.array(v.string())),
      }),
    }),
  }),
  v.metadata({ ref: 'agent.updatedInput' }),
)

export type AgentUpdatedInput = v.InferOutput<typeof AgentUpdatedInputSchema>

export const AgentUpdatedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('agent.updated'),
    data: v.strictObject({
      agent: v.strictObject({
        id: v.string(),
        displayName: v.string(),
        publishedDigest: v.optional(v.string()),
        publishedToolNames: v.optional(v.array(v.string())),
      }),
    }),
  }),
  v.metadata({ ref: 'agent.updated' }),
)

export type AgentUpdated = v.InferOutput<typeof AgentUpdatedSchema>

export const AgentDeletedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('agent.deleted'),
    data: v.object({
      agent: v.object({
        id: v.string(),
        displayName: v.string(),
        publishedDigest: v.optional(v.string()),
        publishedToolNames: v.optional(v.array(v.string())),
      }),
    }),
  }),
  v.metadata({ ref: 'agent.deletedInput' }),
)

export type AgentDeletedInput = v.InferOutput<typeof AgentDeletedInputSchema>

export const AgentDeletedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('agent.deleted'),
    data: v.strictObject({
      agent: v.strictObject({
        id: v.string(),
        displayName: v.string(),
        publishedDigest: v.optional(v.string()),
        publishedToolNames: v.optional(v.array(v.string())),
      }),
    }),
  }),
  v.metadata({ ref: 'agent.deleted' }),
)

export type AgentDeleted = v.InferOutput<typeof AgentDeletedSchema>

export const AgentPublishedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('agent.published'),
    data: v.object({
      agent: v.object({
        id: v.string(),
        displayName: v.string(),
        publishedDigest: v.optional(v.string()),
        publishedToolNames: v.optional(v.array(v.string())),
      }),
    }),
  }),
  v.metadata({ ref: 'agent.publishedInput' }),
)

export type AgentPublishedInput = v.InferOutput<typeof AgentPublishedInputSchema>

export const AgentPublishedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('agent.published'),
    data: v.strictObject({
      agent: v.strictObject({
        id: v.string(),
        displayName: v.string(),
        publishedDigest: v.optional(v.string()),
        publishedToolNames: v.optional(v.array(v.string())),
      }),
    }),
  }),
  v.metadata({ ref: 'agent.published' }),
)

export type AgentPublished = v.InferOutput<typeof AgentPublishedSchema>

export const AgentUnpublishedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('agent.unpublished'),
    data: v.object({
      agent: v.object({
        id: v.string(),
        displayName: v.string(),
        publishedDigest: v.optional(v.string()),
        publishedToolNames: v.optional(v.array(v.string())),
      }),
    }),
  }),
  v.metadata({ ref: 'agent.unpublishedInput' }),
)

export type AgentUnpublishedInput = v.InferOutput<typeof AgentUnpublishedInputSchema>

export const AgentUnpublishedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('agent.unpublished'),
    data: v.strictObject({
      agent: v.strictObject({
        id: v.string(),
        displayName: v.string(),
        publishedDigest: v.optional(v.string()),
        publishedToolNames: v.optional(v.array(v.string())),
      }),
    }),
  }),
  v.metadata({ ref: 'agent.unpublished' }),
)

export type AgentUnpublished = v.InferOutput<typeof AgentUnpublishedSchema>

export const VariableUpsertedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('variable.upserted'),
    data: v.object({
      variable: v.object({
        id: v.string(),
        name: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(v.object({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'variable.upsertedInput' }),
)

export type VariableUpsertedInput = v.InferOutput<typeof VariableUpsertedInputSchema>

export const VariableUpsertedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('variable.upserted'),
    data: v.strictObject({
      variable: v.strictObject({
        id: v.string(),
        name: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(v.strictObject({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'variable.upserted' }),
)

export type VariableUpserted = v.InferOutput<typeof VariableUpsertedSchema>

export const VariableDeletedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('variable.deleted'),
    data: v.object({
      variable: v.object({
        id: v.string(),
        name: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(v.object({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'variable.deletedInput' }),
)

export type VariableDeletedInput = v.InferOutput<typeof VariableDeletedInputSchema>

export const VariableDeletedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('variable.deleted'),
    data: v.strictObject({
      variable: v.strictObject({
        id: v.string(),
        name: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(v.strictObject({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'variable.deleted' }),
)

export type VariableDeleted = v.InferOutput<typeof VariableDeletedSchema>

export const VariableValueRevealedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('variable.value.revealed'),
    data: v.object({
      variable: v.object({
        id: v.string(),
        name: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(v.object({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'variable.value.revealedInput' }),
)

export type VariableValueRevealedInput = v.InferOutput<typeof VariableValueRevealedInputSchema>

export const VariableValueRevealedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('variable.value.revealed'),
    data: v.strictObject({
      variable: v.strictObject({
        id: v.string(),
        name: v.string(),
        created: v.string(),
        updated: v.string(),
      }),
      project: v.optional(v.strictObject({ displayName: v.string() })),
    }),
  }),
  v.metadata({ ref: 'variable.value.revealed' }),
)

export type VariableValueRevealed = v.InferOutput<typeof VariableValueRevealedSchema>

export const ProjectRoleUpdatedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('project.role.updated'),
    data: v.object({
      projectRole: v.object({
        id: v.string(),
        created: v.string(),
        updated: v.string(),
        name: v.string(),
        permissions: v.array(v.string()),
        platformId: v.optional(v.union([v.string(), v.null()])),
      }),
    }),
  }),
  v.metadata({ ref: 'project.role.updatedInput' }),
)

export type ProjectRoleUpdatedInput = v.InferOutput<typeof ProjectRoleUpdatedInputSchema>

export const ProjectRoleUpdatedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('project.role.updated'),
    data: v.strictObject({
      projectRole: v.strictObject({
        id: v.string(),
        created: v.string(),
        updated: v.string(),
        name: v.string(),
        permissions: v.array(v.string()),
        platformId: v.optional(v.union([v.string(), v.null()])),
      }),
    }),
  }),
  v.metadata({ ref: 'project.role.updated' }),
)

export type ProjectRoleUpdated = v.InferOutput<typeof ProjectRoleUpdatedSchema>

export const ProjectRoleDeletedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('project.role.deleted'),
    data: v.object({
      projectRole: v.object({
        id: v.string(),
        created: v.string(),
        updated: v.string(),
        name: v.string(),
        permissions: v.array(v.string()),
        platformId: v.optional(v.union([v.string(), v.null()])),
      }),
    }),
  }),
  v.metadata({ ref: 'project.role.deletedInput' }),
)

export type ProjectRoleDeletedInput = v.InferOutput<typeof ProjectRoleDeletedInputSchema>

export const ProjectRoleDeletedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('project.role.deleted'),
    data: v.strictObject({
      projectRole: v.strictObject({
        id: v.string(),
        created: v.string(),
        updated: v.string(),
        name: v.string(),
        permissions: v.array(v.string()),
        platformId: v.optional(v.union([v.string(), v.null()])),
      }),
    }),
  }),
  v.metadata({ ref: 'project.role.deleted' }),
)

export type ProjectRoleDeleted = v.InferOutput<typeof ProjectRoleDeletedSchema>

export const ProjectReplacedInputSchema = v.pipe(
  v.object({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('project.replaced'),
    data: v.object({
      sourceActivepiecesVersion: v.string(),
      applied: v.object({
        flowsCreated: v.number(),
        flowsUpdated: v.number(),
        flowsDeleted: v.number(),
        flowsUnchanged: v.number(),
        tablesCreated: v.number(),
        tablesUpdated: v.number(),
        tablesDeleted: v.number(),
        tablesUnchanged: v.number(),
        foldersCreated: v.number(),
        foldersUpdated: v.number(),
        foldersDeleted: v.number(),
        foldersUnchanged: v.number(),
        connectionsCreated: v.number(),
        connectionsUpdated: v.number(),
        connectionsUnchanged: v.number(),
      }),
      failedCount: v.number(),
      outcome: v.picklist(['SUCCESS', 'PARTIAL_FAILURE']),
      durationMs: v.number(),
    }),
  }),
  v.metadata({ ref: 'project.replacedInput' }),
)

export type ProjectReplacedInput = v.InferOutput<typeof ProjectReplacedInputSchema>

export const ProjectReplacedSchema = v.pipe(
  v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    projectId: v.optional(v.string()),
    projectDisplayName: v.optional(v.string()),
    userId: v.optional(v.string()),
    userEmail: v.optional(v.string()),
    ip: v.optional(v.string()),
    action: v.literal('project.replaced'),
    data: v.strictObject({
      sourceActivepiecesVersion: v.string(),
      applied: v.strictObject({
        flowsCreated: v.number(),
        flowsUpdated: v.number(),
        flowsDeleted: v.number(),
        flowsUnchanged: v.number(),
        tablesCreated: v.number(),
        tablesUpdated: v.number(),
        tablesDeleted: v.number(),
        tablesUnchanged: v.number(),
        foldersCreated: v.number(),
        foldersUpdated: v.number(),
        foldersDeleted: v.number(),
        foldersUnchanged: v.number(),
        connectionsCreated: v.number(),
        connectionsUpdated: v.number(),
        connectionsUnchanged: v.number(),
      }),
      failedCount: v.number(),
      outcome: v.picklist(['SUCCESS', 'PARTIAL_FAILURE']),
      durationMs: v.number(),
    }),
  }),
  v.metadata({ ref: 'project.replaced' }),
)

export type ProjectReplaced = v.InferOutput<typeof ProjectReplacedSchema>

export const ApiKeySecurityScheme = {
  type: 'http',
  description: 'Use your api key generated from the admin console',
  scheme: 'bearer',
}
