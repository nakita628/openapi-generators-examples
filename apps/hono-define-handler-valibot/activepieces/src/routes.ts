import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const UserSchema = v.strictObject({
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
})

export type User = v.InferOutput<typeof UserSchema>

export const AppConnectionSchema = v.strictObject({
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
})

export type AppConnection = v.InferOutput<typeof AppConnectionSchema>

export const GlobalConnectionSchema = AppConnectionSchema

export type GlobalConnection = v.InferOutput<typeof GlobalConnectionSchema>

export const FlowCreatedInputSchema = v.object({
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
})

export type FlowCreatedInput = v.InferOutput<typeof FlowCreatedInputSchema>

export const FlowUpdatedInputSchema = v.object({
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
        v.object({ type: v.literal('USE_AS_DRAFT'), request: v.object({ versionId: v.string() }) }),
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
})

export type FlowUpdatedInput = v.InferOutput<typeof FlowUpdatedInputSchema>

export const FlowDeletedInputSchema = v.object({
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
})

export type FlowDeletedInput = v.InferOutput<typeof FlowDeletedInputSchema>

export const FlowPublishedInputSchema = v.object({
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
})

export type FlowPublishedInput = v.InferOutput<typeof FlowPublishedInputSchema>

export const FlowActivatedInputSchema = v.object({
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
})

export type FlowActivatedInput = v.InferOutput<typeof FlowActivatedInputSchema>

export const FlowDeactivatedInputSchema = v.object({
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
})

export type FlowDeactivatedInput = v.InferOutput<typeof FlowDeactivatedInputSchema>

export const ConnectionUpsertedInputSchema = v.object({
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
})

export type ConnectionUpsertedInput = v.InferOutput<typeof ConnectionUpsertedInputSchema>

export const ConnectionDeletedInputSchema = v.object({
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
})

export type ConnectionDeletedInput = v.InferOutput<typeof ConnectionDeletedInputSchema>

export const FolderCreatedInputSchema = v.object({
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
})

export type FolderCreatedInput = v.InferOutput<typeof FolderCreatedInputSchema>

export const FolderUpdatedInputSchema = v.object({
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
})

export type FolderUpdatedInput = v.InferOutput<typeof FolderUpdatedInputSchema>

export const FolderDeletedInputSchema = v.object({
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
})

export type FolderDeletedInput = v.InferOutput<typeof FolderDeletedInputSchema>

export const FlowRunStartedInputSchema = v.object({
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
})

export type FlowRunStartedInput = v.InferOutput<typeof FlowRunStartedInputSchema>

export const FlowRunFinishedInputSchema = v.object({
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
})

export type FlowRunFinishedInput = v.InferOutput<typeof FlowRunFinishedInputSchema>

export const FlowRunRetriedInputSchema = v.object({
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
})

export type FlowRunRetriedInput = v.InferOutput<typeof FlowRunRetriedInputSchema>

export const AgentActionExecutedInputSchema = v.object({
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
})

export type AgentActionExecutedInput = v.InferOutput<typeof AgentActionExecutedInputSchema>

export const UserSignedUpInputSchema = v.object({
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
})

export type UserSignedUpInput = v.InferOutput<typeof UserSignedUpInputSchema>

export const UserSignedInInputSchema = v.object({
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
})

export type UserSignedInInput = v.InferOutput<typeof UserSignedInInputSchema>

export const UserPasswordResetInputSchema = v.object({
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
})

export type UserPasswordResetInput = v.InferOutput<typeof UserPasswordResetInputSchema>

export const UserInvitationSentInputSchema = v.object({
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
})

export type UserInvitationSentInput = v.InferOutput<typeof UserInvitationSentInputSchema>

export const UserInvitationAcceptedInputSchema = v.object({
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
})

export type UserInvitationAcceptedInput = v.InferOutput<typeof UserInvitationAcceptedInputSchema>

export const UserInvitationDeletedInputSchema = v.object({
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
})

export type UserInvitationDeletedInput = v.InferOutput<typeof UserInvitationDeletedInputSchema>

export const UserEmailVerifiedInputSchema = v.object({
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
})

export type UserEmailVerifiedInput = v.InferOutput<typeof UserEmailVerifiedInputSchema>

export const SigningKeyCreatedInputSchema = v.object({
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
})

export type SigningKeyCreatedInput = v.InferOutput<typeof SigningKeyCreatedInputSchema>

export const ProjectRoleCreatedInputSchema = v.object({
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
})

export type ProjectRoleCreatedInput = v.InferOutput<typeof ProjectRoleCreatedInputSchema>

export const ProjectReleaseCreatedInputSchema = v.object({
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
})

export type ProjectReleaseCreatedInput = v.InferOutput<typeof ProjectReleaseCreatedInputSchema>

export const TemplateInputSchema = v.object({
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
                v.object({ type: v.picklist(['MANUAL', 'DYNAMIC']), schema: v.optional(v.any()) }),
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
              v.union([v.object({ options: v.array(v.object({ value: v.string() })) }), v.null()]),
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
})

export type TemplateInput = v.InferOutput<typeof TemplateInputSchema>

export const FolderInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  projectId: v.string(),
  displayName: v.string(),
  displayOrder: v.number(),
})

export type FolderInput = v.InferOutput<typeof FolderInputSchema>

export const UserInputSchema = v.object({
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
})

export type UserInput = v.InferOutput<typeof UserInputSchema>

export const UserInvitationInputSchema = v.object({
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
})

export type UserInvitationInput = v.InferOutput<typeof UserInvitationInputSchema>

export const ProjectMemberInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
  userId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
  projectId: v.string(),
  projectRoleId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
})

export type ProjectMemberInput = v.InferOutput<typeof ProjectMemberInputSchema>

export const ProjectInputSchema = v.object({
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
})

export type ProjectInput = v.InferOutput<typeof ProjectInputSchema>

export const FlowInputSchema = v.object({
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
})

export type FlowInput = v.InferOutput<typeof FlowInputSchema>

export const FlowRunInputSchema = v.object({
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
})

export type FlowRunInput = v.InferOutput<typeof FlowRunInputSchema>

export const AppConnectionInputSchema = v.object({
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
})

export type AppConnectionInput = v.InferOutput<typeof AppConnectionInputSchema>

export const PieceInputSchema = v.object({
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
        ]),
      ),
      requireAuth: v.boolean(),
      errorHandlingOptions: v.optional(
        v.object({
          retryOnFailure: v.partial(v.object({ defaultValue: v.boolean(), hide: v.boolean() })),
          continueOnFailure: v.partial(v.object({ defaultValue: v.boolean(), hide: v.boolean() })),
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
        ]),
      ),
      errorHandlingOptions: v.optional(
        v.object({
          retryOnFailure: v.partial(v.object({ defaultValue: v.boolean(), hide: v.boolean() })),
          continueOnFailure: v.partial(v.object({ defaultValue: v.boolean(), hide: v.boolean() })),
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
})

export type PieceInput = v.InferOutput<typeof PieceInputSchema>

export const GitRepoInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  remoteUrl: v.string(),
  branch: v.string(),
  branchType: v.picklist(['PRODUCTION', 'DEVELOPMENT']),
  projectId: v.string(),
  slug: v.string(),
})

export type GitRepoInput = v.InferOutput<typeof GitRepoInputSchema>

export const ProjectReleaseInputSchema = v.object({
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
})

export type ProjectReleaseInput = v.InferOutput<typeof ProjectReleaseInputSchema>

export const EmbeddingInputSchema = v.object({
  allowedEmbedOrigins: v.pipe(
    v.array(v.pipe(v.string(), v.url(), v.maxCodePoints(300))),
    v.minLength(1),
    v.maxLength(50),
  ),
})

export type EmbeddingInput = v.InferOutput<typeof EmbeddingInputSchema>

export const FlowCreatedSchema = v.strictObject({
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
})

export type FlowCreated = v.InferOutput<typeof FlowCreatedSchema>

export const FlowUpdatedSchema = v.strictObject({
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
                      v.strictObject({ branchType: v.literal('FALLBACK'), branchName: v.string() }),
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
          request: v.partial(v.strictObject({ timeSavedPerRun: v.union([v.number(), v.null()]) })),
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
})

export type FlowUpdated = v.InferOutput<typeof FlowUpdatedSchema>

export const FlowDeletedSchema = v.strictObject({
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
})

export type FlowDeleted = v.InferOutput<typeof FlowDeletedSchema>

export const FlowPublishedSchema = v.strictObject({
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
})

export type FlowPublished = v.InferOutput<typeof FlowPublishedSchema>

export const FlowActivatedSchema = v.strictObject({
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
})

export type FlowActivated = v.InferOutput<typeof FlowActivatedSchema>

export const FlowDeactivatedSchema = v.strictObject({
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
})

export type FlowDeactivated = v.InferOutput<typeof FlowDeactivatedSchema>

export const ConnectionUpsertedSchema = v.strictObject({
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
})

export type ConnectionUpserted = v.InferOutput<typeof ConnectionUpsertedSchema>

export const ConnectionDeletedSchema = v.strictObject({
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
})

export type ConnectionDeleted = v.InferOutput<typeof ConnectionDeletedSchema>

export const FolderCreatedSchema = v.strictObject({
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
})

export type FolderCreated = v.InferOutput<typeof FolderCreatedSchema>

export const FolderUpdatedSchema = v.strictObject({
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
})

export type FolderUpdated = v.InferOutput<typeof FolderUpdatedSchema>

export const FolderDeletedSchema = v.strictObject({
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
})

export type FolderDeleted = v.InferOutput<typeof FolderDeletedSchema>

export const FlowRunStartedSchema = v.strictObject({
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
})

export type FlowRunStarted = v.InferOutput<typeof FlowRunStartedSchema>

export const FlowRunFinishedSchema = v.strictObject({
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
})

export type FlowRunFinished = v.InferOutput<typeof FlowRunFinishedSchema>

export const FlowRunRetriedSchema = v.strictObject({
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
})

export type FlowRunRetried = v.InferOutput<typeof FlowRunRetriedSchema>

export const UserSignedUpSchema = v.strictObject({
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
})

export type UserSignedUp = v.InferOutput<typeof UserSignedUpSchema>

export const UserSignedInSchema = v.strictObject({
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
})

export type UserSignedIn = v.InferOutput<typeof UserSignedInSchema>

export const UserPasswordResetSchema = v.strictObject({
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
})

export type UserPasswordReset = v.InferOutput<typeof UserPasswordResetSchema>

export const UserInvitationSentSchema = v.strictObject({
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
})

export type UserInvitationSent = v.InferOutput<typeof UserInvitationSentSchema>

export const UserInvitationAcceptedSchema = v.strictObject({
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
})

export type UserInvitationAccepted = v.InferOutput<typeof UserInvitationAcceptedSchema>

export const UserInvitationDeletedSchema = v.strictObject({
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
})

export type UserInvitationDeleted = v.InferOutput<typeof UserInvitationDeletedSchema>

export const UserEmailVerifiedSchema = v.strictObject({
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
})

export type UserEmailVerified = v.InferOutput<typeof UserEmailVerifiedSchema>

export const SigningKeyCreatedSchema = v.strictObject({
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
})

export type SigningKeyCreated = v.InferOutput<typeof SigningKeyCreatedSchema>

export const ProjectRoleCreatedSchema = v.strictObject({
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
})

export type ProjectRoleCreated = v.InferOutput<typeof ProjectRoleCreatedSchema>

export const ProjectReleaseCreatedSchema = v.strictObject({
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
})

export type ProjectReleaseCreated = v.InferOutput<typeof ProjectReleaseCreatedSchema>

export const TemplateSchema = v.strictObject({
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
})

export type Template = v.InferOutput<typeof TemplateSchema>

export const FolderSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  projectId: v.string(),
  displayName: v.string(),
  displayOrder: v.number(),
})

export type Folder = v.InferOutput<typeof FolderSchema>

export const UserInvitationSchema = v.strictObject({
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
})

export type UserInvitation = v.InferOutput<typeof UserInvitationSchema>

export const ProjectMemberSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
  userId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
  projectId: v.string(),
  projectRoleId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
})

export type ProjectMember = v.InferOutput<typeof ProjectMemberSchema>

export const ProjectSchema = v.strictObject({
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
})

export type Project = v.InferOutput<typeof ProjectSchema>

export const FlowSchema = v.strictObject({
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
})

export type Flow = v.InferOutput<typeof FlowSchema>

export const FlowRunSchema = v.strictObject({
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
})

export type FlowRun = v.InferOutput<typeof FlowRunSchema>

export const PieceSchema = v.strictObject({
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
})

export type Piece = v.InferOutput<typeof PieceSchema>

export const GitRepoSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  remoteUrl: v.string(),
  branch: v.string(),
  branchType: v.picklist(['PRODUCTION', 'DEVELOPMENT']),
  projectId: v.string(),
  slug: v.string(),
})

export type GitRepo = v.InferOutput<typeof GitRepoSchema>

export const ProjectReleaseSchema = v.strictObject({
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
})

export type ProjectRelease = v.InferOutput<typeof ProjectReleaseSchema>

export const EmbeddingSchema = v.strictObject({
  allowedEmbedOrigins: v.pipe(
    v.array(v.pipe(v.string(), v.url(), v.maxCodePoints(300))),
    v.minLength(1),
    v.maxLength(50),
  ),
})

export type Embedding = v.InferOutput<typeof EmbeddingSchema>

export const VariableInputSchema = v.object({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  name: v.string(),
  projectId: v.string(),
  platformId: v.string(),
  ownerId: v.optional(v.union([v.string(), v.null()])),
  owner: v.optional(v.union([UserInputSchema, v.null()])),
  metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
})

export type VariableInput = v.InferOutput<typeof VariableInputSchema>

export const VariableSchema = v.strictObject({
  id: v.string(),
  created: v.string(),
  updated: v.string(),
  name: v.string(),
  projectId: v.string(),
  platformId: v.string(),
  ownerId: v.optional(v.union([v.string(), v.null()])),
  owner: v.optional(v.union([UserSchema, v.null()])),
  metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
})

export type Variable = v.InferOutput<typeof VariableSchema>

export const AuditLogRetentionUpdatedInputSchema = v.object({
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
})

export type AuditLogRetentionUpdatedInput = v.InferOutput<
  typeof AuditLogRetentionUpdatedInputSchema
>

export const AuditLogRetentionUpdatedSchema = v.strictObject({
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
})

export type AuditLogRetentionUpdated = v.InferOutput<typeof AuditLogRetentionUpdatedSchema>

export const AuthenticationEmailEnabledInputSchema = v.object({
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
})

export type AuthenticationEmailEnabledInput = v.InferOutput<
  typeof AuthenticationEmailEnabledInputSchema
>

export const AuthenticationEmailEnabledSchema = v.strictObject({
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
})

export type AuthenticationEmailEnabled = v.InferOutput<typeof AuthenticationEmailEnabledSchema>

export const AuthenticationEmailDisabledInputSchema = v.object({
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
})

export type AuthenticationEmailDisabledInput = v.InferOutput<
  typeof AuthenticationEmailDisabledInputSchema
>

export const AuthenticationEmailDisabledSchema = v.strictObject({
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
})

export type AuthenticationEmailDisabled = v.InferOutput<typeof AuthenticationEmailDisabledSchema>

export const AuthenticationGoogleEnabledInputSchema = v.object({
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
})

export type AuthenticationGoogleEnabledInput = v.InferOutput<
  typeof AuthenticationGoogleEnabledInputSchema
>

export const AuthenticationGoogleEnabledSchema = v.strictObject({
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
})

export type AuthenticationGoogleEnabled = v.InferOutput<typeof AuthenticationGoogleEnabledSchema>

export const AuthenticationGoogleDisabledInputSchema = v.object({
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
})

export type AuthenticationGoogleDisabledInput = v.InferOutput<
  typeof AuthenticationGoogleDisabledInputSchema
>

export const AuthenticationGoogleDisabledSchema = v.strictObject({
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
})

export type AuthenticationGoogleDisabled = v.InferOutput<typeof AuthenticationGoogleDisabledSchema>

export const AuthenticationAllowedDomainAddedInputSchema = v.object({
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
})

export type AuthenticationAllowedDomainAddedInput = v.InferOutput<
  typeof AuthenticationAllowedDomainAddedInputSchema
>

export const AuthenticationAllowedDomainAddedSchema = v.strictObject({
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
})

export type AuthenticationAllowedDomainAdded = v.InferOutput<
  typeof AuthenticationAllowedDomainAddedSchema
>

export const AuthenticationAllowedDomainRemovedInputSchema = v.object({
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
})

export type AuthenticationAllowedDomainRemovedInput = v.InferOutput<
  typeof AuthenticationAllowedDomainRemovedInputSchema
>

export const AuthenticationAllowedDomainRemovedSchema = v.strictObject({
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
})

export type AuthenticationAllowedDomainRemoved = v.InferOutput<
  typeof AuthenticationAllowedDomainRemovedSchema
>

export const AuthenticationAllowedDomainEnforcementEnabledInputSchema = v.object({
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
})

export type AuthenticationAllowedDomainEnforcementEnabledInput = v.InferOutput<
  typeof AuthenticationAllowedDomainEnforcementEnabledInputSchema
>

export const AuthenticationAllowedDomainEnforcementEnabledSchema = v.strictObject({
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
})

export type AuthenticationAllowedDomainEnforcementEnabled = v.InferOutput<
  typeof AuthenticationAllowedDomainEnforcementEnabledSchema
>

export const AuthenticationAllowedDomainEnforcementDisabledInputSchema = v.object({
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
})

export type AuthenticationAllowedDomainEnforcementDisabledInput = v.InferOutput<
  typeof AuthenticationAllowedDomainEnforcementDisabledInputSchema
>

export const AuthenticationAllowedDomainEnforcementDisabledSchema = v.strictObject({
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
})

export type AuthenticationAllowedDomainEnforcementDisabled = v.InferOutput<
  typeof AuthenticationAllowedDomainEnforcementDisabledSchema
>

export const SsoDomainAddedInputSchema = v.object({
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
})

export type SsoDomainAddedInput = v.InferOutput<typeof SsoDomainAddedInputSchema>

export const SsoDomainAddedSchema = v.strictObject({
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
})

export type SsoDomainAdded = v.InferOutput<typeof SsoDomainAddedSchema>

export const SsoDomainVerifiedInputSchema = v.object({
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
})

export type SsoDomainVerifiedInput = v.InferOutput<typeof SsoDomainVerifiedInputSchema>

export const SsoDomainVerifiedSchema = v.strictObject({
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
})

export type SsoDomainVerified = v.InferOutput<typeof SsoDomainVerifiedSchema>

export const SsoDomainVerificationCancelledInputSchema = v.object({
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
})

export type SsoDomainVerificationCancelledInput = v.InferOutput<
  typeof SsoDomainVerificationCancelledInputSchema
>

export const SsoDomainVerificationCancelledSchema = v.strictObject({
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
})

export type SsoDomainVerificationCancelled = v.InferOutput<
  typeof SsoDomainVerificationCancelledSchema
>

export const SsoDomainRemovedInputSchema = v.object({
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
})

export type SsoDomainRemovedInput = v.InferOutput<typeof SsoDomainRemovedInputSchema>

export const SsoDomainRemovedSchema = v.strictObject({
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
})

export type SsoDomainRemoved = v.InferOutput<typeof SsoDomainRemovedSchema>

export const SsoDomainExpiredInputSchema = v.object({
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
})

export type SsoDomainExpiredInput = v.InferOutput<typeof SsoDomainExpiredInputSchema>

export const SsoDomainExpiredSchema = v.strictObject({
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
})

export type SsoDomainExpired = v.InferOutput<typeof SsoDomainExpiredSchema>

export const SsoSamlConnectedInputSchema = v.object({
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
})

export type SsoSamlConnectedInput = v.InferOutput<typeof SsoSamlConnectedInputSchema>

export const SsoSamlConnectedSchema = v.strictObject({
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
})

export type SsoSamlConnected = v.InferOutput<typeof SsoSamlConnectedSchema>

export const SsoSamlReplacedInputSchema = v.object({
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
})

export type SsoSamlReplacedInput = v.InferOutput<typeof SsoSamlReplacedInputSchema>

export const SsoSamlReplacedSchema = v.strictObject({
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
})

export type SsoSamlReplaced = v.InferOutput<typeof SsoSamlReplacedSchema>

export const SsoSamlDisabledInputSchema = v.object({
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
})

export type SsoSamlDisabledInput = v.InferOutput<typeof SsoSamlDisabledInputSchema>

export const SsoSamlDisabledSchema = v.strictObject({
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
})

export type SsoSamlDisabled = v.InferOutput<typeof SsoSamlDisabledSchema>

export const SsoSamlEnabledSchema = v.strictObject({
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
})

export type SsoSamlEnabled = v.InferOutput<typeof SsoSamlEnabledSchema>

export const SsoSamlRemovedSchema = v.strictObject({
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
})

export type SsoSamlRemoved = v.InferOutput<typeof SsoSamlRemovedSchema>

export const AgentActionExecutedSchema = v.strictObject({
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
})

export type AgentActionExecuted = v.InferOutput<typeof AgentActionExecutedSchema>

export const FlowApprovalRequestedInputSchema = v.object({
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
})

export type FlowApprovalRequestedInput = v.InferOutput<typeof FlowApprovalRequestedInputSchema>

export const FlowApprovalRequestedSchema = v.strictObject({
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
})

export type FlowApprovalRequested = v.InferOutput<typeof FlowApprovalRequestedSchema>

export const FlowApprovalGrantedInputSchema = v.object({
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
})

export type FlowApprovalGrantedInput = v.InferOutput<typeof FlowApprovalGrantedInputSchema>

export const FlowApprovalGrantedSchema = v.strictObject({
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
})

export type FlowApprovalGranted = v.InferOutput<typeof FlowApprovalGrantedSchema>

export const FlowApprovalRejectedInputSchema = v.object({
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
})

export type FlowApprovalRejectedInput = v.InferOutput<typeof FlowApprovalRejectedInputSchema>

export const FlowApprovalRejectedSchema = v.strictObject({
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
})

export type FlowApprovalRejected = v.InferOutput<typeof FlowApprovalRejectedSchema>

export const FlowApprovalWithdrawnInputSchema = v.object({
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
})

export type FlowApprovalWithdrawnInput = v.InferOutput<typeof FlowApprovalWithdrawnInputSchema>

export const FlowApprovalWithdrawnSchema = v.strictObject({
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
})

export type FlowApprovalWithdrawn = v.InferOutput<typeof FlowApprovalWithdrawnSchema>

export const FlowPiecesUpgradedInputSchema = v.object({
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
})

export type FlowPiecesUpgradedInput = v.InferOutput<typeof FlowPiecesUpgradedInputSchema>

export const FlowPiecesUpgradedSchema = v.strictObject({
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
})

export type FlowPiecesUpgraded = v.InferOutput<typeof FlowPiecesUpgradedSchema>

export const FlowPiecesRevertedInputSchema = v.object({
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
})

export type FlowPiecesRevertedInput = v.InferOutput<typeof FlowPiecesRevertedInputSchema>

export const FlowPiecesRevertedSchema = v.strictObject({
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
})

export type FlowPiecesReverted = v.InferOutput<typeof FlowPiecesRevertedSchema>

export const FlowRunResumedInputSchema = v.object({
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
})

export type FlowRunResumedInput = v.InferOutput<typeof FlowRunResumedInputSchema>

export const FlowRunResumedSchema = v.strictObject({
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
})

export type FlowRunResumed = v.InferOutput<typeof FlowRunResumedSchema>

export const AgentCreatedInputSchema = v.object({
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
})

export type AgentCreatedInput = v.InferOutput<typeof AgentCreatedInputSchema>

export const AgentCreatedSchema = v.strictObject({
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
})

export type AgentCreated = v.InferOutput<typeof AgentCreatedSchema>

export const AgentUpdatedInputSchema = v.object({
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
})

export type AgentUpdatedInput = v.InferOutput<typeof AgentUpdatedInputSchema>

export const AgentUpdatedSchema = v.strictObject({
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
})

export type AgentUpdated = v.InferOutput<typeof AgentUpdatedSchema>

export const AgentDeletedInputSchema = v.object({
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
})

export type AgentDeletedInput = v.InferOutput<typeof AgentDeletedInputSchema>

export const AgentDeletedSchema = v.strictObject({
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
})

export type AgentDeleted = v.InferOutput<typeof AgentDeletedSchema>

export const AgentPublishedInputSchema = v.object({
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
})

export type AgentPublishedInput = v.InferOutput<typeof AgentPublishedInputSchema>

export const AgentPublishedSchema = v.strictObject({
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
})

export type AgentPublished = v.InferOutput<typeof AgentPublishedSchema>

export const AgentUnpublishedInputSchema = v.object({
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
})

export type AgentUnpublishedInput = v.InferOutput<typeof AgentUnpublishedInputSchema>

export const AgentUnpublishedSchema = v.strictObject({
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
})

export type AgentUnpublished = v.InferOutput<typeof AgentUnpublishedSchema>

export const VariableUpsertedInputSchema = v.object({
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
})

export type VariableUpsertedInput = v.InferOutput<typeof VariableUpsertedInputSchema>

export const VariableUpsertedSchema = v.strictObject({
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
})

export type VariableUpserted = v.InferOutput<typeof VariableUpsertedSchema>

export const VariableDeletedInputSchema = v.object({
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
})

export type VariableDeletedInput = v.InferOutput<typeof VariableDeletedInputSchema>

export const VariableDeletedSchema = v.strictObject({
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
})

export type VariableDeleted = v.InferOutput<typeof VariableDeletedSchema>

export const VariableValueRevealedInputSchema = v.object({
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
})

export type VariableValueRevealedInput = v.InferOutput<typeof VariableValueRevealedInputSchema>

export const VariableValueRevealedSchema = v.strictObject({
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
})

export type VariableValueRevealed = v.InferOutput<typeof VariableValueRevealedSchema>

export const ProjectRoleUpdatedInputSchema = v.object({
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
})

export type ProjectRoleUpdatedInput = v.InferOutput<typeof ProjectRoleUpdatedInputSchema>

export const ProjectRoleUpdatedSchema = v.strictObject({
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
})

export type ProjectRoleUpdated = v.InferOutput<typeof ProjectRoleUpdatedSchema>

export const ProjectRoleDeletedInputSchema = v.object({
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
})

export type ProjectRoleDeletedInput = v.InferOutput<typeof ProjectRoleDeletedInputSchema>

export const ProjectRoleDeletedSchema = v.strictObject({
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
})

export type ProjectRoleDeleted = v.InferOutput<typeof ProjectRoleDeletedSchema>

export const ProjectReplacedInputSchema = v.object({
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
})

export type ProjectReplacedInput = v.InferOutput<typeof ProjectReplacedInputSchema>

export const ProjectReplacedSchema = v.strictObject({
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
})

export type ProjectReplaced = v.InferOutput<typeof ProjectReplacedSchema>

export const ApiKeySecurityScheme = {
  type: 'http',
  description: 'Use your api key generated from the admin console',
  scheme: 'bearer',
}

export const getV1FoldersHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    cursor: v.optional(v.string()),
    projectId: v.string(),
  }),
})

export const postV1FoldersHandler = defineHandler({
  json: v.object({ displayName: v.string(), projectId: v.string() }),
})

export const getV1FoldersIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const postV1FoldersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({ displayName: v.string() }),
})

export const deleteV1FoldersIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getV1FlowsHandler = defineHandler({
  query: v.object({
    folderId: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    cursor: v.optional(v.string()),
    status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['ENABLED', 'DISABLED'])),
      ),
    ),
    projectId: v.string(),
    name: v.optional(v.string()),
    agentExternalIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    versionState: v.optional(v.picklist(['LOCKED', 'DRAFT'])),
    connectionExternalIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    externalIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
  }),
  response: v.strictObject({
    data: v.array(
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
        version: v.strictObject({
          id: v.string(),
          created: v.string(),
          updated: v.string(),
          flowId: v.string(),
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
          updatedBy: v.optional(v.union([v.string(), v.null()])),
          valid: v.boolean(),
          schemaVersion: v.optional(v.union([v.string(), v.null()])),
          agentIds: v.array(v.string()),
          state: v.picklist(['LOCKED', 'DRAFT']),
          connectionIds: v.array(v.string()),
          backupFiles: v.optional(v.union([v.record(v.string(), v.string()), v.null()])),
          notes: v.array(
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
        }),
        triggerSource: v.optional(
          v.partial(
            v.strictObject({
              schedule: v.union([
                v.strictObject({
                  type: v.literal('CRON_EXPRESSION'),
                  cronExpression: v.string(),
                  timezone: v.string(),
                }),
                v.null(),
              ]),
            }),
          ),
        ),
      }),
    ),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
})

export const postV1FlowsHandler = defineHandler({
  json: v.object({
    displayName: v.string(),
    folderId: v.optional(v.string()),
    folderName: v.optional(v.string()),
    projectId: v.string(),
    templateId: v.optional(v.string()),
    metadata: v.optional(v.record(v.string(), v.any())),
  }),
  response: v.strictObject({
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
    version: v.strictObject({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      flowId: v.string(),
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
      updatedBy: v.optional(v.union([v.string(), v.null()])),
      valid: v.boolean(),
      schemaVersion: v.optional(v.union([v.string(), v.null()])),
      agentIds: v.array(v.string()),
      state: v.picklist(['LOCKED', 'DRAFT']),
      connectionIds: v.array(v.string()),
      backupFiles: v.optional(v.union([v.record(v.string(), v.string()), v.null()])),
      notes: v.array(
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
    }),
    triggerSource: v.optional(
      v.partial(
        v.strictObject({
          schedule: v.union([
            v.strictObject({
              type: v.literal('CRON_EXPRESSION'),
              cronExpression: v.string(),
              timezone: v.string(),
            }),
            v.null(),
          ]),
        }),
      ),
    ),
  }),
})

export const getV1FlowsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  query: v.partial(v.object({ versionId: v.string() })),
  response: v.strictObject({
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
    version: v.strictObject({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      flowId: v.string(),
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
      updatedBy: v.optional(v.union([v.string(), v.null()])),
      valid: v.boolean(),
      schemaVersion: v.optional(v.union([v.string(), v.null()])),
      agentIds: v.array(v.string()),
      state: v.picklist(['LOCKED', 'DRAFT']),
      connectionIds: v.array(v.string()),
      backupFiles: v.optional(v.union([v.record(v.string(), v.string()), v.null()])),
      notes: v.array(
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
    }),
    triggerSource: v.optional(
      v.partial(
        v.strictObject({
          schedule: v.union([
            v.strictObject({
              type: v.literal('CRON_EXPRESSION'),
              cronExpression: v.string(),
              timezone: v.string(),
            }),
            v.null(),
          ]),
        }),
      ),
    ),
  }),
})

export const postV1FlowsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  json: v.union([
    v.pipe(
      v.object({
        type: v.literal('MOVE_ACTION'),
        request: v.object({
          name: v.string(),
          newParentStep: v.string(),
          stepLocationRelativeToNewParent: v.optional(
            v.picklist(['AFTER', 'INSIDE_LOOP', 'INSIDE_BRANCH']),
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
      v.object({ type: v.literal('USE_AS_DRAFT'), request: v.object({ versionId: v.string() }) }),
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
      v.object({ type: v.literal('CHANGE_NAME'), request: v.object({ displayName: v.string() }) }),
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
            v.picklist(['AFTER', 'INSIDE_LOOP', 'INSIDE_BRANCH']),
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
})

export const deleteV1FlowsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  response: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
})

export const getV1FlowsIdTemplateHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  query: v.partial(v.object({ versionId: v.string() })),
  response: v.strictObject({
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
})

export const postV1SampleDataTestStepHandler = defineHandler({
  json: v.object({ projectId: v.string(), flowVersionId: v.string(), stepName: v.string() }),
})

export const getV1SampleDataHandler = defineHandler({
  query: v.object({
    flowId: v.string(),
    flowVersionId: v.string(),
    stepName: v.string(),
    projectId: v.string(),
    type: v.picklist(['INPUT', 'OUTPUT']),
  }),
})

export const getV1FlowRunsHandler = defineHandler({
  query: v.object({
    flowId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/))),
      ),
    ),
    tags: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    cursor: v.optional(v.string()),
    createdAfter: v.optional(v.string()),
    createdBefore: v.optional(v.string()),
    projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
    failedStepName: v.optional(v.string()),
    flowRunIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/))),
      ),
    ),
    includeArchived: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
  response: v.strictObject({
    data: v.array(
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
        failedStep: v.optional(v.strictObject({ name: v.string(), displayName: v.string() })),
        stepNameToTest: v.optional(v.string()),
        archivedAt: v.optional(v.union([v.string(), v.null()])),
        stepsCount: v.optional(v.number()),
      }),
    ),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
})

export const getV1FlowRunsCountByStatusHandler = defineHandler({
  query: v.object({
    projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
    createdAfter: v.optional(v.string()),
    createdBefore: v.optional(v.string()),
  }),
  response: v.strictObject({
    data: v.array(
      v.strictObject({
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
        count: v.number(),
      }),
    ),
  }),
})

export const getV1FlowRunsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  response: FlowRunSchema,
})

export const postV1FlowRunsCancelHandler = defineHandler({
  json: v.object({
    projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
    flowRunIds: v.optional(v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)))),
    excludeFlowRunIds: v.optional(v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)))),
    status: v.optional(v.array(v.union([v.literal('PAUSED'), v.literal('QUEUED')]))),
    flowId: v.optional(v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)))),
    createdAfter: v.optional(v.string()),
    createdBefore: v.optional(v.string()),
  }),
})

export const getV1AppConnectionsHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.string()),
    projectId: v.string(),
    scope: v.optional(v.picklist(['PROJECT', 'PLATFORM'])),
    pieceName: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    displayName: v.optional(v.string()),
    status: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['ACTIVE', 'MISSING', 'ERROR'])),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
  }),
  response: v.strictObject({
    data: v.array(AppConnectionSchema),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
})

export const postV1AppConnectionsHandler = defineHandler({
  json: v.union([
    v.pipe(
      v.object({
        externalId: v.string(),
        displayName: v.string(),
        pieceName: v.string(),
        projectId: v.string(),
        metadata: v.optional(v.record(v.string(), v.any())),
        pieceVersion: v.optional(v.string()),
        type: v.literal('SECRET_TEXT'),
        value: v.object({
          type: v.literal('SECRET_TEXT'),
          secret_text: v.pipe(v.string(), v.minCodePoints(1)),
        }),
      }),
      v.description('Secret Text'),
    ),
    v.pipe(
      v.object({
        externalId: v.string(),
        displayName: v.string(),
        pieceName: v.string(),
        projectId: v.string(),
        metadata: v.optional(v.record(v.string(), v.any())),
        pieceVersion: v.optional(v.string()),
        type: v.literal('OAUTH2'),
        value: v.object({
          client_id: v.pipe(v.string(), v.minCodePoints(1)),
          code: v.pipe(v.string(), v.minCodePoints(1)),
          code_challenge: v.optional(v.string()),
          scope: v.string(),
          authorization_method: v.optional(v.picklist(['HEADER', 'BODY'])),
          client_secret: v.pipe(v.string(), v.minCodePoints(1)),
          grant_type: v.optional(v.picklist(['authorization_code', 'client_credentials'])),
          props: v.optional(v.record(v.string(), v.any())),
          redirect_url: v.pipe(v.string(), v.minCodePoints(1)),
          type: v.literal('OAUTH2'),
        }),
      }),
      v.description('OAuth2'),
    ),
    v.pipe(
      v.object({
        externalId: v.string(),
        displayName: v.string(),
        pieceName: v.string(),
        projectId: v.string(),
        metadata: v.optional(v.record(v.string(), v.any())),
        pieceVersion: v.optional(v.string()),
        type: v.literal('CLOUD_OAUTH2'),
        value: v.object({
          client_id: v.pipe(v.string(), v.minCodePoints(1)),
          code: v.pipe(v.string(), v.minCodePoints(1)),
          code_challenge: v.optional(v.string()),
          scope: v.string(),
          authorization_method: v.optional(v.picklist(['HEADER', 'BODY'])),
          props: v.optional(v.record(v.string(), v.any())),
          type: v.literal('CLOUD_OAUTH2'),
        }),
      }),
      v.description('Cloud OAuth2'),
    ),
    v.pipe(
      v.object({
        externalId: v.string(),
        displayName: v.string(),
        pieceName: v.string(),
        projectId: v.string(),
        metadata: v.optional(v.record(v.string(), v.any())),
        pieceVersion: v.optional(v.string()),
        type: v.literal('PLATFORM_OAUTH2'),
        value: v.object({
          client_id: v.pipe(v.string(), v.minCodePoints(1)),
          code: v.pipe(v.string(), v.minCodePoints(1)),
          code_challenge: v.optional(v.string()),
          scope: v.string(),
          authorization_method: v.optional(v.picklist(['HEADER', 'BODY'])),
          props: v.optional(v.record(v.string(), v.any())),
          type: v.literal('PLATFORM_OAUTH2'),
          redirect_url: v.pipe(v.string(), v.minCodePoints(1)),
        }),
      }),
      v.description('Platform OAuth2'),
    ),
    v.pipe(
      v.object({
        externalId: v.string(),
        displayName: v.string(),
        pieceName: v.string(),
        projectId: v.string(),
        metadata: v.optional(v.record(v.string(), v.any())),
        pieceVersion: v.optional(v.string()),
        type: v.literal('BASIC_AUTH'),
        value: v.object({
          username: v.pipe(v.string(), v.minCodePoints(1)),
          password: v.pipe(v.string(), v.minCodePoints(1)),
          type: v.literal('BASIC_AUTH'),
        }),
      }),
      v.description('Basic Auth'),
    ),
    v.pipe(
      v.object({
        externalId: v.string(),
        displayName: v.string(),
        pieceName: v.string(),
        projectId: v.string(),
        metadata: v.optional(v.record(v.string(), v.any())),
        pieceVersion: v.optional(v.string()),
        type: v.literal('CUSTOM_AUTH'),
        value: v.object({ type: v.literal('CUSTOM_AUTH'), props: v.record(v.string(), v.any()) }),
      }),
      v.description('Custom Auth'),
    ),
    v.pipe(
      v.object({
        externalId: v.string(),
        displayName: v.string(),
        pieceName: v.string(),
        projectId: v.string(),
        metadata: v.optional(v.record(v.string(), v.any())),
        pieceVersion: v.optional(v.string()),
        type: v.literal('NO_AUTH'),
        value: v.object({ type: v.literal('NO_AUTH') }),
      }),
      v.description('No Auth'),
    ),
    v.pipe(
      v.object({
        externalId: v.string(),
        displayName: v.string(),
        pieceName: v.string(),
        projectId: v.string(),
        metadata: v.optional(v.record(v.string(), v.any())),
        pieceVersion: v.optional(v.string()),
        type: v.literal('PLACEHOLDER'),
      }),
      v.description('Placeholder'),
    ),
  ]),
})

export const getV1AppConnectionsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  response: AppConnectionSchema,
})

export const postV1AppConnectionsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  json: v.object({
    displayName: v.pipe(v.string(), v.minCodePoints(1)),
    metadata: v.optional(v.record(v.string(), v.any())),
  }),
})

export const deleteV1AppConnectionsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  response: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
})

export const getV1AppConnectionsOwnersHandler = defineHandler({
  query: v.object({ projectId: v.string() }),
  response: v.strictObject({
    data: v.array(
      v.strictObject({ firstName: v.string(), lastName: v.string(), email: v.string() }),
    ),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
})

export const postV1AppConnectionsReplaceHandler = defineHandler({
  json: v.object({
    sourceAppConnectionId: v.string(),
    targetAppConnectionId: v.string(),
    projectId: v.string(),
  }),
  response: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
})

export const postV1AppConnectionsOauth2AuthorizationUrlHandler = defineHandler({
  json: v.object({
    pieceName: v.string(),
    pieceVersion: v.optional(v.string()),
    projectId: v.optional(v.string()),
    clientId: v.string(),
    redirectUrl: v.string(),
    props: v.optional(v.record(v.string(), v.any())),
  }),
  response: v.strictObject({ authorizationUrl: v.string(), codeVerifier: v.optional(v.string()) }),
})

export const getV1VariablesHandler = defineHandler({
  query: v.object({
    projectId: v.string(),
    cursor: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    name: v.optional(v.string()),
  }),
  response: v.strictObject({
    data: v.array(VariableSchema),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
})

export const postV1VariablesHandler = defineHandler({
  json: v.object({
    projectId: v.string(),
    name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_]+$/), v.minCodePoints(1)),
    value: v.pipe(v.string(), v.minCodePoints(1)),
    metadata: v.optional(v.record(v.string(), v.any())),
  }),
  response: VariableSchema,
})

export const postV1VariablesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  json: v.partial(
    v.object({
      value: v.pipe(v.string(), v.minCodePoints(1)),
      metadata: v.record(v.string(), v.any()),
    }),
  ),
  response: VariableSchema,
})

export const deleteV1VariablesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  response: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
})

export const getV1PlatformsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  response: v.strictObject({
    federatedAuthProviders: v.optional(
      v.union([
        v.partial(v.strictObject({ saml: v.union([v.partial(v.strictObject({})), v.null()]) })),
        v.null(),
      ]),
    ),
    plan: v.strictObject({
      plan: v.optional(v.union([v.string(), v.null()])),
      includedAiCredits: v.number(),
      lastFreeAiCreditsRenewalDate: v.optional(v.union([v.string(), v.null()])),
      tablesEnabled: v.boolean(),
      eventStreamingEnabled: v.boolean(),
      aiCreditsAutoTopUpState: v.picklist(['enabled', 'disabled']),
      aiCreditsAutoTopUpThreshold: v.optional(v.union([v.number(), v.null()])),
      aiCreditsAutoTopUpCreditsToAdd: v.optional(v.union([v.number(), v.null()])),
      maxAutoTopUpCreditsMonthly: v.optional(v.union([v.number(), v.null()])),
      environmentsEnabled: v.boolean(),
      analyticsEnabled: v.boolean(),
      showPoweredBy: v.boolean(),
      auditLogEnabled: v.boolean(),
      embeddingEnabled: v.boolean(),
      agentsEnabled: v.boolean(),
      aiProvidersEnabled: v.boolean(),
      chatEnabled: v.boolean(),
      managePiecesEnabled: v.boolean(),
      manageTemplatesEnabled: v.boolean(),
      customAppearanceEnabled: v.boolean(),
      teamProjectsLimit: v.picklist(['NONE', 'ONE', 'UNLIMITED']),
      projectRolesEnabled: v.boolean(),
      globalConnectionsEnabled: v.boolean(),
      customRolesEnabled: v.boolean(),
      apiKeysEnabled: v.boolean(),
      ssoEnabled: v.boolean(),
      secretManagersEnabled: v.boolean(),
      scimEnabled: v.boolean(),
      licenseKey: v.optional(v.union([v.string(), v.null()])),
      licenseExpiresAt: v.optional(v.union([v.string(), v.null()])),
      stripeCustomerId: v.optional(v.union([v.string(), v.null()])),
      stripeSubscriptionId: v.optional(v.union([v.string(), v.null()])),
      stripeSubscriptionStatus: v.optional(v.union([v.string(), v.null()])),
      stripeSubscriptionStartDate: v.optional(v.union([v.number(), v.null()])),
      stripeSubscriptionEndDate: v.optional(v.union([v.number(), v.null()])),
      stripeSubscriptionCancelDate: v.optional(v.union([v.number(), v.null()])),
      projectsLimit: v.optional(v.union([v.number(), v.null()])),
      activeFlowsLimit: v.optional(v.union([v.number(), v.null()])),
      dedicatedWorkers: v.optional(
        v.union([v.strictObject({ trustedEnvironment: v.boolean() }), v.null()]),
      ),
      canary: v.boolean(),
      customDomainsEnabled: v.boolean(),
      workerGroupId: v.optional(v.union([v.string(), v.null()])),
    }),
    usage: v.optional(
      v.strictObject({
        totalAiCreditsUsed: v.number(),
        totalAiCreditsUsedThisMonth: v.number(),
        aiCreditsRemaining: v.number(),
        aiCreditsLimit: v.number(),
        activeFlows: v.number(),
      }),
    ),
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    ownerId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
    name: v.string(),
    primaryColor: v.string(),
    logoIconUrl: v.string(),
    fullLogoUrl: v.string(),
    favIconUrl: v.string(),
    filteredPieceNames: v.array(v.string()),
    filteredPieceBehavior: v.picklist(['ALLOWED', 'BLOCKED']),
    cloudAuthEnabled: v.boolean(),
    googleAuthEnabled: v.boolean(),
    enforceAllowedAuthDomains: v.boolean(),
    allowedAuthDomains: v.array(v.string()),
    allowedEmbedOrigins: v.array(v.string()),
    ssoDomain: v.optional(v.union([v.string(), v.null()])),
    ssoDomainVerification: v.optional(
      v.union([
        v.strictObject({
          status: v.picklist(['PENDING_VERIFICATION', 'VERIFIED']),
          record: v.strictObject({ type: v.literal('TXT'), name: v.string(), value: v.string() }),
          createdAt: v.string(),
        }),
        v.null(),
      ]),
    ),
    emailAuthEnabled: v.boolean(),
    pinnedPieces: v.array(v.string()),
  }),
})

export const getV1ProjectsProjectIdMcpServerHandler = defineHandler({
  param: v.object({ projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
})

export const postV1ProjectsProjectIdMcpServerHandler = defineHandler({
  param: v.object({ projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  json: v.partial(v.object({ disabledTools: v.array(v.string()) })),
})

export const postV1ProjectsProjectIdMcpServerRotateHandler = defineHandler({
  param: v.object({ projectId: v.string() }),
})

export const getV1McpServerHandler = defineHandler({})

export const postV1McpServerHandler = defineHandler({
  json: v.partial(v.object({ disabledTools: v.array(v.string()) })),
})

export const postV1McpServerRotateHandler = defineHandler({})

export const postV1McpOauthApproveHandler = defineHandler({
  json: v.object({ authRequestId: v.string(), projectId: v.optional(v.string()) }),
})

export const postV1ProjectsProjectIdAgentToolsMcpValidateHandler = defineHandler({
  param: v.object({ projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  json: v.object({
    type: v.literal('MCP'),
    toolName: v.pipe(v.string(), v.minCodePoints(1)),
    serverUrl: v.pipe(v.string(), v.url()),
    protocol: v.picklist(['sse', 'streamable-http', 'http']),
    auth: v.union([
      v.object({ type: v.literal('none') }),
      v.object({ type: v.literal('access_token'), accessToken: v.string() }),
      v.object({ type: v.literal('api_key'), apiKey: v.string(), apiKeyHeader: v.string() }),
      v.object({ type: v.literal('headers'), headers: v.record(v.string(), v.string()) }),
    ]),
  }),
})

export const getV1UsersHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      externalId: v.string(),
    }),
  ),
  response: v.strictObject({
    data: v.array(UserSchema),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
})

export const getV1UsersIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  response: v.strictObject({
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
    badges: v.array(v.strictObject({ name: v.string(), created: v.string() })),
  }),
})

export const postV1UsersIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  json: v.partial(
    v.object({
      status: v.picklist(['ACTIVE', 'INACTIVE']),
      platformRole: v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']),
      externalId: v.string(),
    }),
  ),
  response: UserSchema,
})

export const deleteV1UsersIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  response: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
})

export const getV1UserInvitationsHandler = defineHandler({
  query: v.object({
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    cursor: v.optional(v.string()),
    type: v.picklist(['PLATFORM', 'PROJECT']),
    projectId: v.optional(
      v.union([
        v.string(),
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.null(),
        ),
      ]),
    ),
    status: v.optional(v.picklist(['PENDING', 'ACCEPTED'])),
  }),
  response: v.strictObject({
    data: v.array(UserInvitationSchema),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
})

export const postV1UserInvitationsHandler = defineHandler({
  json: v.union([
    v.object({
      type: v.literal('PROJECT'),
      email: v.string(),
      projectId: v.string(),
      projectRole: v.string(),
    }),
    v.object({
      type: v.literal('PLATFORM'),
      email: v.string(),
      platformRole: v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']),
    }),
  ]),
  response: v.strictObject({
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
    link: v.optional(v.string()),
  }),
})

export const deleteV1UserInvitationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
})

export const getV1WorkerMachinesQueueMetricsHandler = defineHandler({
  response: v.strictObject({
    queues: v.array(v.strictObject({ name: v.string(), waiting: v.number(), active: v.number() })),
  }),
})

export const getV1TablesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  response: v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    name: v.string(),
    folderId: v.optional(v.union([v.string(), v.null()])),
    projectId: v.string(),
    externalId: v.string(),
    status: v.optional(v.union([v.picklist(['ENABLED', 'DISABLED']), v.null()])),
    trigger: v.optional(v.union([v.picklist(['ON_NEW_RECORD', 'ON_UPDATE_RECORD']), v.null()])),
  }),
})

export const postV1TablesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
    v.object({
      name: v.string(),
      trigger: v.picklist(['ON_NEW_RECORD', 'ON_UPDATE_RECORD']),
      status: v.picklist(['ENABLED', 'DISABLED']),
      folderId: v.union([v.string(), v.null()]),
    }),
  ),
})

export const deleteV1TablesIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  response: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
})

export const getV1TablesHandler = defineHandler({
  query: v.object({
    projectId: v.string(),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    cursor: v.optional(v.string()),
    name: v.optional(v.string()),
    externalIds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    folderId: v.optional(v.string()),
  }),
  response: v.strictObject({
    data: v.array(
      v.strictObject({
        id: v.string(),
        created: v.string(),
        updated: v.string(),
        name: v.string(),
        folderId: v.optional(v.union([v.string(), v.null()])),
        projectId: v.string(),
        externalId: v.string(),
        status: v.optional(v.union([v.picklist(['ENABLED', 'DISABLED']), v.null()])),
        trigger: v.optional(v.union([v.picklist(['ON_NEW_RECORD', 'ON_UPDATE_RECORD']), v.null()])),
      }),
    ),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
})

export const getV1TablesIdTemplateHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  response: v.strictObject({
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
})

export const getV1TablesCountHandler = defineHandler({
  query: v.object({ projectId: v.string(), folderId: v.optional(v.string()) }),
  response: v.number(),
})

export const getV1TablesIdExportHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.strictObject({
    fields: v.array(v.strictObject({ id: v.string(), name: v.string() })),
    rows: v.array(v.record(v.string(), v.string())),
    name: v.string(),
  }),
})

export const postV1TablesIdWebhooksHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({
    events: v.array(v.picklist(['RECORD_CREATED', 'RECORD_UPDATED', 'RECORD_DELETED'])),
    webhookUrl: v.string(),
    flowId: v.string(),
  }),
})

export const deleteV1TablesIdWebhooksWebhookIdHandler = defineHandler({
  param: v.object({ id: v.string(), webhookId: v.string() }),
})

export const postV1TablesIdClearHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  response: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
})

export const postV1RecordsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({
    cells: v.optional(
      v.array(v.object({ fieldId: v.string(), value: v.union([v.string(), v.null()]) })),
    ),
    tableId: v.string(),
    agentUpdate: v.optional(v.boolean()),
  }),
  response: v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    tableId: v.string(),
    projectId: v.string(),
    cells: v.record(
      v.string(),
      v.strictObject({
        updated: v.string(),
        created: v.string(),
        value: v.any(),
        fieldName: v.string(),
      }),
    ),
  }),
})

export const getV1RecordsHandler = defineHandler({
  query: v.object({
    tableId: v.string(),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
    cursor: v.optional(v.string()),
    filters: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.union([
            v.object({ fieldId: v.string(), operator: v.literal('eq'), value: v.string() }),
            v.object({ fieldId: v.string(), operator: v.literal('neq'), value: v.string() }),
            v.object({ fieldId: v.string(), operator: v.literal('gt'), value: v.string() }),
            v.object({ fieldId: v.string(), operator: v.literal('gte'), value: v.string() }),
            v.object({ fieldId: v.string(), operator: v.literal('lt'), value: v.string() }),
            v.object({ fieldId: v.string(), operator: v.literal('lte'), value: v.string() }),
            v.object({ fieldId: v.string(), operator: v.literal('co'), value: v.string() }),
            v.object({ fieldId: v.string(), operator: v.literal('exists') }),
            v.object({ fieldId: v.string(), operator: v.literal('not_exists') }),
          ]),
        ),
      ),
    ),
  }),
  response: v.strictObject({
    data: v.array(
      v.strictObject({
        id: v.string(),
        created: v.string(),
        updated: v.string(),
        tableId: v.string(),
        projectId: v.string(),
        cells: v.record(
          v.string(),
          v.strictObject({
            updated: v.string(),
            created: v.string(),
            value: v.any(),
            fieldName: v.string(),
          }),
        ),
      }),
    ),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
})

export const deleteV1RecordsHandler = defineHandler({
  json: v.object({ tableId: v.string(), ids: v.array(v.string()) }),
  response: v.array(
    v.strictObject({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      tableId: v.string(),
      projectId: v.string(),
      cells: v.record(
        v.string(),
        v.strictObject({
          updated: v.string(),
          created: v.string(),
          value: v.any(),
          fieldName: v.string(),
        }),
      ),
    }),
  ),
})

export const getV1KnowledgeBaseFilesHandler = defineHandler({
  query: v.object({ projectId: v.string() }),
})

export const postV1KnowledgeBaseFilesHandler = defineHandler({
  json: v.object({ fileId: v.string(), displayName: v.string() }),
  response: v.strictObject({ id: v.string() }),
})

export const postV1KnowledgeBaseFilesUploadHandler = defineHandler({
  query: v.object({ projectId: v.string() }),
  form: v.object({
    file: v.object({
      filename: v.string(),
      data: v.any(),
      type: v.literal('file'),
      mimetype: v.optional(v.string()),
    }),
    displayName: v.string(),
  }),
})

export const deleteV1KnowledgeBaseFilesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ projectId: v.string() }),
})

export const getV1KnowledgeBaseFilesIdChunksCountHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postV1KnowledgeBaseFilesIdExtractChunksHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postV1KnowledgeBaseFilesIdStoreChunksHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({
    chunks: v.array(
      v.partial(
        v.object({
          id: v.string(),
          content: v.string(),
          embedding: v.pipe(v.array(v.number()), v.length(768)),
          chunkIndex: v.number(),
          metadata: v.record(v.string(), v.any()),
        }),
      ),
    ),
  }),
})

export const getV1KnowledgeBaseFilesIdChunksHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ embedded: v.picklist(['true', 'false']) })),
})

export const postV1KnowledgeBaseFilesSearchHandler = defineHandler({
  json: v.object({
    knowledgeBaseFileIds: v.array(v.string()),
    queryEmbedding: v.pipe(v.array(v.number()), v.length(768)),
    limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 5),
    similarityThreshold: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
  }),
})

export const getV1TemplatesIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const postV1TemplatesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
    v.object({
      name: v.string(),
      summary: v.string(),
      description: v.string(),
      tags: v.array(
        v.object({
          title: v.string(),
          color: v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/)),
          icon: v.optional(v.string()),
        }),
      ),
      blogUrl: v.string(),
      metadata: v.union([v.record(v.string(), v.any()), v.null()]),
      status: v.picklist(['PUBLISHED', 'ARCHIVED']),
      categories: v.array(v.string()),
      flows: v.array(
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
    }),
  ),
})

export const deleteV1TemplatesIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getV1TemplatesCategoriesHandler = defineHandler({})

export const getV1TemplatesHandler = defineHandler({
  query: v.partial(
    v.object({
      type: v.picklist(['OFFICIAL', 'SHARED', 'CUSTOM']),
      pieces: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      tags: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      search: v.string(),
      category: v.string(),
    }),
  ),
})

export const postV1TemplatesHandler = defineHandler({
  json: v.object({
    name: v.string(),
    summary: v.string(),
    description: v.string(),
    tags: v.optional(
      v.array(
        v.object({
          title: v.string(),
          color: v.pipe(v.string(), v.regex(/^#[0-9A-Fa-f]{6}$/)),
          icon: v.optional(v.string()),
        }),
      ),
    ),
    blogUrl: v.optional(v.string()),
    metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    author: v.string(),
    categories: v.array(v.string()),
    type: v.picklist(['OFFICIAL', 'SHARED', 'CUSTOM']),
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
  }),
})

export const getV1ProjectsHandler = defineHandler({
  query: v.partial(
    v.object({
      externalId: v.string(),
      externalUserId: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      cursor: v.string(),
      displayName: v.string(),
      types: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['TEAM', 'PERSONAL'])),
      ),
    }),
  ),
  response: v.strictObject({
    data: v.array(ProjectSchema),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
})

export const postV1ProjectsHandler = defineHandler({
  json: v.object({
    displayName: v.pipe(v.string(), v.regex(/^[^.\/]+$/)),
    externalId: v.optional(v.union([v.string(), v.null()])),
    metadata: v.optional(v.union([v.record(v.string(), v.any()), v.null()])),
    maxConcurrentJobs: v.optional(v.union([v.number(), v.null()])),
    globalConnectionExternalIds: v.optional(v.array(v.string())),
    alertReceiverEmail: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.email(),
          v.regex(
            /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
          ),
        ),
        v.null(),
      ]),
    ),
  }),
  response: ProjectSchema,
})

export const postV1ProjectsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
    v.object({
      releasesEnabled: v.boolean(),
      displayName: v.pipe(v.string(), v.regex(/^[^.\/]+$/)),
      externalId: v.string(),
      metadata: v.record(v.string(), v.any()),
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
      plan: v.partial(
        v.object({
          pieces: v.array(v.string()),
          piecesFilterType: v.picklist(['NONE', 'ALLOWED']),
        }),
      ),
      globalConnectionExternalIds: v.array(v.string()),
      maxConcurrentJobs: v.union([
        v.pipe(v.number(), v.integer(), v.gtValue(0), v.maxValue(9007199254740991)),
        v.null(),
      ]),
    }),
  ),
  response: ProjectSchema,
})

export const deleteV1ProjectsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getV1ProjectMembersHandler = defineHandler({
  query: v.object({
    projectId: v.string(),
    projectRoleId: v.optional(v.string()),
    cursor: v.optional(v.string()),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    ),
  }),
  response: v.strictObject({
    data: v.array(
      v.strictObject({
        id: v.string(),
        created: v.string(),
        updated: v.string(),
        platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
        userId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
        projectId: v.string(),
        projectRoleId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
        user: UserSchema,
        projectRole: v.strictObject({
          id: v.string(),
          created: v.string(),
          updated: v.string(),
          name: v.string(),
          permissions: v.array(v.string()),
          platformId: v.optional(v.union([v.string(), v.null()])),
          type: v.string(),
          userCount: v.optional(v.number()),
        }),
        project: v.strictObject({ id: v.string(), displayName: v.string() }),
      }),
    ),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
})

export const deleteV1ProjectMembersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
})

export const postV1PiecesHandler = defineHandler({
  json: v.union([
    v.pipe(
      v.object({
        packageType: v.literal('ARCHIVE'),
        scope: v.literal('PLATFORM'),
        pieceName: v.pipe(v.string(), v.minCodePoints(1)),
        pieceVersion: v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)),
        pieceArchive: v.object({
          filename: v.string(),
          data: v.any(),
          type: v.literal('file'),
          mimetype: v.optional(v.string()),
        }),
      }),
      v.description('Private Piece'),
    ),
    v.pipe(
      v.object({
        packageType: v.literal('REGISTRY'),
        scope: v.literal('PLATFORM'),
        pieceName: v.pipe(v.string(), v.minCodePoints(1)),
        pieceVersion: v.pipe(v.string(), v.regex(/^[0-9]+\.[0-9]+\.[0-9]+$/)),
      }),
      v.description('NPM Piece'),
    ),
  ]),
  response: v.partial(v.strictObject({})),
})

export const postV1GitReposHandler = defineHandler({
  json: v.object({
    projectId: v.pipe(v.string(), v.minCodePoints(1)),
    remoteUrl: v.pipe(v.string(), v.regex(/^git@[A-Za-z0-9.-]+:[A-Za-z0-9._\/-]+(\.git)?$/)),
    branch: v.pipe(v.string(), v.regex(/^(?!-)[A-Za-z0-9._\/-]{1,255}$/)),
    branchType: v.picklist(['PRODUCTION', 'DEVELOPMENT']),
    sshPrivateKey: v.pipe(v.string(), v.minCodePoints(1)),
    slug: v.pipe(v.string(), v.regex(/^(?!\.{1,2}$)[A-Za-z0-9._-]{1,128}$/)),
  }),
  response: GitRepoSchema,
})

export const getV1EventDestinationsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  response: v.strictObject({
    data: v.array(
      v.union([
        v.strictObject({
          id: v.string(),
          created: v.string(),
          updated: v.string(),
          platformId: v.string(),
          events: v.array(
            v.picklist([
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
          url: v.pipe(v.string(), v.url()),
          scope: v.literal('PLATFORM'),
        }),
        v.strictObject({
          id: v.string(),
          created: v.string(),
          updated: v.string(),
          platformId: v.string(),
          events: v.array(
            v.picklist([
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
          url: v.pipe(v.string(), v.url()),
          scope: v.literal('PROJECT'),
          projectId: v.string(),
        }),
      ]),
    ),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
})

export const getV1ProjectRolesIdProjectMembersHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  query: v.partial(
    v.object({
      cursor: v.string(),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  response: v.strictObject({
    data: v.array(
      v.strictObject({
        id: v.string(),
        created: v.string(),
        updated: v.string(),
        platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
        userId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
        projectId: v.string(),
        projectRoleId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
        user: UserSchema,
        projectRole: v.strictObject({
          id: v.string(),
          created: v.string(),
          updated: v.string(),
          name: v.string(),
          permissions: v.array(v.string()),
          platformId: v.optional(v.union([v.string(), v.null()])),
          type: v.string(),
          userCount: v.optional(v.number()),
        }),
        project: v.strictObject({ id: v.string(), displayName: v.string() }),
      }),
    ),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
})

export const postV1ProjectReleasesHandler = defineHandler({
  json: v.union([
    v.object({
      type: v.literal('ROLLBACK'),
      name: v.string(),
      description: v.optional(v.union([v.string(), v.null()])),
      selectedFlowsIds: v.optional(v.union([v.array(v.string()), v.null()])),
      projectId: v.string(),
      projectReleaseId: v.string(),
    }),
    v.object({
      type: v.literal('PROJECT'),
      name: v.string(),
      description: v.optional(v.union([v.string(), v.null()])),
      selectedFlowsIds: v.optional(v.union([v.array(v.string()), v.null()])),
      projectId: v.string(),
      targetProjectId: v.string(),
    }),
    v.object({
      type: v.literal('GIT'),
      name: v.string(),
      description: v.optional(v.union([v.string(), v.null()])),
      selectedFlowsIds: v.optional(v.union([v.array(v.string()), v.null()])),
      projectId: v.string(),
    }),
  ]),
  response: ProjectReleaseSchema,
})

export const getV1GlobalConnectionsHandler = defineHandler({
  query: v.partial(
    v.object({
      cursor: v.string(),
      scope: v.picklist(['PROJECT', 'PLATFORM']),
      pieceName: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      displayName: v.string(),
      status: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['ACTIVE', 'MISSING', 'ERROR'])),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  response: v.strictObject({
    data: v.array(AppConnectionSchema),
    next: v.optional(v.union([v.string(), v.null()])),
    previous: v.optional(v.union([v.string(), v.null()])),
  }),
})

export const postV1GlobalConnectionsHandler = defineHandler({
  json: v.union([
    v.object({
      displayName: v.string(),
      pieceName: v.string(),
      metadata: v.optional(v.record(v.string(), v.any())),
      pieceVersion: v.optional(v.string()),
      type: v.literal('SECRET_TEXT'),
      value: v.object({
        type: v.literal('SECRET_TEXT'),
        secret_text: v.pipe(v.string(), v.minCodePoints(1)),
      }),
      scope: v.literal('PLATFORM'),
      projectIds: v.array(v.string()),
      externalId: v.optional(v.string()),
      preSelectForNewProjects: v.optional(v.boolean()),
    }),
    v.object({
      displayName: v.string(),
      pieceName: v.string(),
      metadata: v.optional(v.record(v.string(), v.any())),
      pieceVersion: v.optional(v.string()),
      type: v.literal('OAUTH2'),
      value: v.object({
        client_id: v.pipe(v.string(), v.minCodePoints(1)),
        code: v.pipe(v.string(), v.minCodePoints(1)),
        code_challenge: v.optional(v.string()),
        scope: v.string(),
        authorization_method: v.optional(v.picklist(['HEADER', 'BODY'])),
        client_secret: v.pipe(v.string(), v.minCodePoints(1)),
        grant_type: v.optional(v.picklist(['authorization_code', 'client_credentials'])),
        props: v.optional(v.record(v.string(), v.any())),
        redirect_url: v.pipe(v.string(), v.minCodePoints(1)),
        type: v.literal('OAUTH2'),
      }),
      scope: v.literal('PLATFORM'),
      projectIds: v.array(v.string()),
      externalId: v.optional(v.string()),
      preSelectForNewProjects: v.optional(v.boolean()),
    }),
    v.object({
      displayName: v.string(),
      pieceName: v.string(),
      metadata: v.optional(v.record(v.string(), v.any())),
      pieceVersion: v.optional(v.string()),
      type: v.literal('CLOUD_OAUTH2'),
      value: v.object({
        client_id: v.pipe(v.string(), v.minCodePoints(1)),
        code: v.pipe(v.string(), v.minCodePoints(1)),
        code_challenge: v.optional(v.string()),
        scope: v.string(),
        authorization_method: v.optional(v.picklist(['HEADER', 'BODY'])),
        props: v.optional(v.record(v.string(), v.any())),
        type: v.literal('CLOUD_OAUTH2'),
      }),
      scope: v.literal('PLATFORM'),
      projectIds: v.array(v.string()),
      externalId: v.optional(v.string()),
      preSelectForNewProjects: v.optional(v.boolean()),
    }),
    v.object({
      displayName: v.string(),
      pieceName: v.string(),
      metadata: v.optional(v.record(v.string(), v.any())),
      pieceVersion: v.optional(v.string()),
      type: v.literal('PLATFORM_OAUTH2'),
      value: v.object({
        client_id: v.pipe(v.string(), v.minCodePoints(1)),
        code: v.pipe(v.string(), v.minCodePoints(1)),
        code_challenge: v.optional(v.string()),
        scope: v.string(),
        authorization_method: v.optional(v.picklist(['HEADER', 'BODY'])),
        props: v.optional(v.record(v.string(), v.any())),
        type: v.literal('PLATFORM_OAUTH2'),
        redirect_url: v.pipe(v.string(), v.minCodePoints(1)),
      }),
      scope: v.literal('PLATFORM'),
      projectIds: v.array(v.string()),
      externalId: v.optional(v.string()),
      preSelectForNewProjects: v.optional(v.boolean()),
    }),
    v.object({
      displayName: v.string(),
      pieceName: v.string(),
      metadata: v.optional(v.record(v.string(), v.any())),
      pieceVersion: v.optional(v.string()),
      type: v.literal('BASIC_AUTH'),
      value: v.object({
        username: v.pipe(v.string(), v.minCodePoints(1)),
        password: v.pipe(v.string(), v.minCodePoints(1)),
        type: v.literal('BASIC_AUTH'),
      }),
      scope: v.literal('PLATFORM'),
      projectIds: v.array(v.string()),
      externalId: v.optional(v.string()),
      preSelectForNewProjects: v.optional(v.boolean()),
    }),
    v.object({
      displayName: v.string(),
      pieceName: v.string(),
      metadata: v.optional(v.record(v.string(), v.any())),
      pieceVersion: v.optional(v.string()),
      type: v.literal('CUSTOM_AUTH'),
      value: v.object({ type: v.literal('CUSTOM_AUTH'), props: v.record(v.string(), v.any()) }),
      scope: v.literal('PLATFORM'),
      projectIds: v.array(v.string()),
      externalId: v.optional(v.string()),
      preSelectForNewProjects: v.optional(v.boolean()),
    }),
    v.object({
      displayName: v.string(),
      pieceName: v.string(),
      metadata: v.optional(v.record(v.string(), v.any())),
      pieceVersion: v.optional(v.string()),
      type: v.literal('NO_AUTH'),
      value: v.object({ type: v.literal('NO_AUTH') }),
      scope: v.literal('PLATFORM'),
      projectIds: v.array(v.string()),
      externalId: v.optional(v.string()),
      preSelectForNewProjects: v.optional(v.boolean()),
    }),
  ]),
  response: AppConnectionSchema,
})

export const postV1GlobalConnectionsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  json: v.object({
    displayName: v.pipe(v.string(), v.minCodePoints(1)),
    projectIds: v.optional(v.array(v.string())),
    metadata: v.optional(v.record(v.string(), v.any())),
    preSelectForNewProjects: v.optional(v.boolean()),
  }),
})

export const deleteV1GlobalConnectionsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  response: v.custom<unknown>((input) => !v.safeParse(v.any(), input).success),
})

export const postV1EmbedSubdomainAllowedEmbedOriginsHandler = defineHandler({
  json: EmbeddingInputSchema,
  response: v.strictObject({ allowedEmbedOrigins: v.array(v.string()) }),
})

export const getV1AgentsConversationsHandler = defineHandler({
  query: v.object({
    cursor: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '20',
      ),
      v.metadata({ default: 20 }),
    ),
  }),
})

export const postV1AgentsConversationsHandler = defineHandler({
  json: v.partial(
    v.object({
      title: v.union([v.string(), v.null()]),
      modelName: v.union([v.string(), v.null()]),
    }),
  ),
})

export const getV1AgentsConversationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postV1AgentsConversationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
    v.object({
      title: v.union([v.string(), v.null()]),
      modelName: v.union([v.string(), v.null()]),
    }),
  ),
})

export const deleteV1AgentsConversationsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getV1AgentsConversationsIdMessagesHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const postV1AgentsConversationsIdMessagesHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({
    content: v.pipe(v.string(), v.maxCodePoints(51200)),
    files: v.optional(
      v.pipe(
        v.array(
          v.object({
            name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255)),
            mimeType: v.picklist([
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
            data: v.pipe(v.string(), v.maxCodePoints(13981014)),
          }),
        ),
        v.maxLength(10),
      ),
    ),
  }),
})

export const postV1AgentsToolApprovalsGateIdHandler = defineHandler({
  param: v.object({ gateId: v.string() }),
  json: v.object({ approved: v.boolean() }),
})

export const postV1PlatformConfigurationsHandler = defineHandler({
  json: v.partial(
    v.object({
      isProductTelemetryEnabled: v.boolean(),
      isInfraSetupTelemetryEnabled: v.boolean(),
      maxBarrierSignals: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
      aiSpecificModelsVisible: v.boolean(),
      defaultChatModel: v.union([
        v.union([
          v.object({ type: v.literal('tier'), tierId: v.string() }),
          v.object({
            type: v.literal('model'),
            provider: v.picklist([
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
            providerConfigId: v.string(),
            modelId: v.string(),
          }),
        ]),
        v.null(),
      ]),
    }),
  ),
  response: v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.string(),
    isProductTelemetryEnabled: v.boolean(),
    isInfraSetupTelemetryEnabled: v.boolean(),
    maxBarrierSignals: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
    aiSpecificModelsVisible: v.boolean(),
    defaultChatModel: v.optional(
      v.union([
        v.union([
          v.strictObject({ type: v.literal('tier'), tierId: v.string() }),
          v.strictObject({
            type: v.literal('model'),
            provider: v.picklist([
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
            providerConfigId: v.string(),
            modelId: v.string(),
          }),
        ]),
        v.null(),
      ]),
    ),
  }),
})

export const getV1AiProvidersConfigsHandler = defineHandler({
  response: v.array(
    v.object({
      id: v.string(),
      name: v.string(),
      provider: v.picklist([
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
      config: v.union([
        v.object({
          apiKeyHeader: v.string(),
          baseUrl: v.string(),
          models: v.array(
            v.object({
              modelId: v.string(),
              modelName: v.string(),
              modelType: v.picklist(['image', 'text']),
            }),
          ),
          defaultHeaders: v.optional(v.record(v.string(), v.string())),
          apiStyle: v.optional(v.picklist(['chat', 'responses'])),
        }),
        v.object({
          accountId: v.string(),
          gatewayId: v.string(),
          models: v.array(
            v.object({
              modelId: v.string(),
              modelName: v.string(),
              modelType: v.picklist(['image', 'text']),
            }),
          ),
          vertexProject: v.optional(v.string()),
          vertexRegion: v.optional(v.string()),
        }),
        v.object({ resourceName: v.string(), apiVersion: v.optional(v.string()) }),
        v.object({
          project: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{0,62}$/)),
          region: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{0,62}$/)),
          models: v.array(
            v.object({
              modelId: v.string(),
              modelName: v.string(),
              modelType: v.picklist(['image', 'text']),
            }),
          ),
        }),
        v.object({ region: v.pipe(v.string(), v.minCodePoints(1)) }),
        v.partial(v.object({})),
        v.partial(v.object({})),
        v.partial(v.object({})),
        v.partial(v.object({})),
        v.partial(v.object({})),
        v.partial(v.object({})),
        v.partial(v.object({})),
      ]),
      enabledForChat: v.boolean(),
      modelScope: v.picklist(['all', 'selected']),
      modelIds: v.array(v.string()),
      projectScope: v.picklist(['all', 'selected', 'except']),
      projectIds: v.array(v.string()),
      status: v.picklist(['active', 'out_of_credits', 'rejected', 'unreachable']),
      statusReason: v.union([v.string(), v.null()]),
      statusUpdated: v.union([v.string(), v.null()]),
    }),
  ),
})

export const getV1AiProvidersConfigsIdModelsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(
    v.strictObject({
      id: v.string(),
      name: v.string(),
      type: v.picklist(['image', 'text']),
      metadata: v.optional(
        v.partial(
          v.strictObject({
            contextTokens: v.number(),
            maxOutputTokens: v.number(),
            releaseDate: v.string(),
            inputCostPerMillionTokens: v.number(),
            outputCostPerMillionTokens: v.number(),
            cacheReadCostPerMillionTokens: v.number(),
            cacheWriteCostPerMillionTokens: v.number(),
            supportsToolCalling: v.boolean(),
            supportsReasoning: v.boolean(),
            supportsVision: v.boolean(),
          }),
        ),
      ),
    }),
  ),
})

export const getV1AiProvidersConfigsIdSuggestedModelsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.array(v.string()),
})

export const getV1AiProvidersModelOptionsPlatformHandler = defineHandler({
  query: v.object({ surface: v.picklist(['flow', 'agent', 'chat']) }),
  response: v.strictObject({
    tiers: v.array(
      v.strictObject({
        id: v.string(),
        name: v.string(),
        emoji: v.string(),
        description: v.optional(v.union([v.string(), v.null()])),
        isDefault: v.boolean(),
        isFast: v.boolean(),
        main: v.strictObject({
          provider: v.picklist([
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
          modelId: v.string(),
          name: v.string(),
          keyName: v.string(),
          metadata: v.optional(
            v.partial(
              v.strictObject({
                contextTokens: v.number(),
                maxOutputTokens: v.number(),
                releaseDate: v.string(),
                inputCostPerMillionTokens: v.number(),
                outputCostPerMillionTokens: v.number(),
                cacheReadCostPerMillionTokens: v.number(),
                cacheWriteCostPerMillionTokens: v.number(),
                supportsToolCalling: v.boolean(),
                supportsReasoning: v.boolean(),
                supportsVision: v.boolean(),
              }),
            ),
          ),
        }),
        fallbacks: v.array(
          v.strictObject({
            provider: v.picklist([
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
            modelId: v.string(),
            name: v.string(),
            keyName: v.string(),
            metadata: v.optional(
              v.partial(
                v.strictObject({
                  contextTokens: v.number(),
                  maxOutputTokens: v.number(),
                  releaseDate: v.string(),
                  inputCostPerMillionTokens: v.number(),
                  outputCostPerMillionTokens: v.number(),
                  cacheReadCostPerMillionTokens: v.number(),
                  cacheWriteCostPerMillionTokens: v.number(),
                  supportsToolCalling: v.boolean(),
                  supportsReasoning: v.boolean(),
                  supportsVision: v.boolean(),
                }),
              ),
            ),
          }),
        ),
      }),
    ),
    credits: v.optional(
      v.union([
        v.strictObject({
          providerConfigId: v.string(),
          defaultTierId: v.string(),
          tiers: v.array(
            v.strictObject({
              id: v.string(),
              label: v.string(),
              model: v.strictObject({
                provider: v.picklist([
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
                modelId: v.string(),
                name: v.string(),
                keyName: v.string(),
                metadata: v.optional(
                  v.partial(
                    v.strictObject({
                      contextTokens: v.number(),
                      maxOutputTokens: v.number(),
                      releaseDate: v.string(),
                      inputCostPerMillionTokens: v.number(),
                      outputCostPerMillionTokens: v.number(),
                      cacheReadCostPerMillionTokens: v.number(),
                      cacheWriteCostPerMillionTokens: v.number(),
                      supportsToolCalling: v.boolean(),
                      supportsReasoning: v.boolean(),
                      supportsVision: v.boolean(),
                    }),
                  ),
                ),
              }),
            }),
          ),
        }),
        v.null(),
      ]),
    ),
    keys: v.array(
      v.strictObject({
        providerConfigId: v.string(),
        provider: v.picklist([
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
        name: v.string(),
        models: v.array(
          v.strictObject({
            id: v.string(),
            name: v.string(),
            type: v.picklist(['image', 'text']),
            metadata: v.optional(
              v.partial(
                v.strictObject({
                  contextTokens: v.number(),
                  maxOutputTokens: v.number(),
                  releaseDate: v.string(),
                  inputCostPerMillionTokens: v.number(),
                  outputCostPerMillionTokens: v.number(),
                  cacheReadCostPerMillionTokens: v.number(),
                  cacheWriteCostPerMillionTokens: v.number(),
                  supportsToolCalling: v.boolean(),
                  supportsReasoning: v.boolean(),
                  supportsVision: v.boolean(),
                }),
              ),
            ),
          }),
        ),
      }),
    ),
    defaultChoice: v.optional(
      v.union([
        v.union([
          v.strictObject({ type: v.literal('tier'), tierId: v.string() }),
          v.strictObject({
            type: v.literal('model'),
            provider: v.picklist([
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
            providerConfigId: v.string(),
            modelId: v.string(),
          }),
        ]),
        v.null(),
      ]),
    ),
    movedTiers: v.record(v.string(), v.string()),
    specificModelsHidden: v.boolean(),
  }),
})

export const postV1AiProvidersHandler = defineHandler({
  json: v.union([
    v.object({
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      provider: v.literal('openai'),
      config: v.partial(v.object({})),
      auth: v.strictObject({ apiKey: v.string() }),
    }),
    v.object({
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      provider: v.literal('openrouter'),
      config: v.partial(v.object({})),
      auth: v.strictObject({ apiKey: v.string() }),
    }),
    v.object({
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      provider: v.literal('anthropic'),
      config: v.partial(v.object({})),
      auth: v.strictObject({ apiKey: v.string() }),
    }),
    v.object({
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      provider: v.literal('azure'),
      config: v.object({ resourceName: v.string(), apiVersion: v.optional(v.string()) }),
      auth: v.strictObject({ apiKey: v.string() }),
    }),
    v.object({
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      provider: v.literal('google'),
      config: v.partial(v.object({})),
      auth: v.strictObject({ apiKey: v.string() }),
    }),
    v.object({
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      provider: v.literal('cloudflare-gateway'),
      config: v.object({
        accountId: v.string(),
        gatewayId: v.string(),
        models: v.array(
          v.object({
            modelId: v.string(),
            modelName: v.string(),
            modelType: v.picklist(['image', 'text']),
          }),
        ),
        vertexProject: v.optional(v.string()),
        vertexRegion: v.optional(v.string()),
      }),
      auth: v.strictObject({ apiKey: v.string() }),
    }),
    v.object({
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      provider: v.literal('custom'),
      config: v.object({
        apiKeyHeader: v.string(),
        baseUrl: v.string(),
        models: v.array(
          v.object({
            modelId: v.string(),
            modelName: v.string(),
            modelType: v.picklist(['image', 'text']),
          }),
        ),
        defaultHeaders: v.optional(v.record(v.string(), v.string())),
        apiStyle: v.optional(v.picklist(['chat', 'responses'])),
      }),
      auth: v.strictObject({ apiKey: v.string() }),
    }),
    v.object({
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      provider: v.literal('activepieces'),
      config: v.partial(v.object({})),
      auth: v.strictObject({ apiKey: v.string(), apiKeyHash: v.string() }),
    }),
    v.object({
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      provider: v.literal('bedrock'),
      config: v.object({ region: v.pipe(v.string(), v.minCodePoints(1)) }),
      auth: v.strictObject({
        accessKeyId: v.pipe(v.string(), v.minCodePoints(1)),
        secretAccessKey: v.pipe(v.string(), v.minCodePoints(1)),
        sessionToken: v.optional(v.string()),
      }),
    }),
    v.object({
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      provider: v.literal('vertex'),
      config: v.object({
        project: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{0,62}$/)),
        region: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{0,62}$/)),
        models: v.array(
          v.object({
            modelId: v.string(),
            modelName: v.string(),
            modelType: v.picklist(['image', 'text']),
          }),
        ),
      }),
      auth: v.strictObject({ serviceAccountJson: v.pipe(v.string(), v.minCodePoints(1)) }),
    }),
    v.object({
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      provider: v.literal('mistral'),
      config: v.partial(v.object({})),
      auth: v.strictObject({ apiKey: v.string() }),
    }),
    v.object({
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      provider: v.literal('xai'),
      config: v.partial(v.object({})),
      auth: v.strictObject({ apiKey: v.string() }),
    }),
    v.object({
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      provider: v.literal('deepseek'),
      config: v.partial(v.object({})),
      auth: v.strictObject({ apiKey: v.string() }),
    }),
    v.object({
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      provider: v.literal('zai'),
      config: v.partial(v.object({})),
      auth: v.strictObject({ apiKey: v.string() }),
    }),
    v.object({
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      provider: v.literal('qwen'),
      config: v.partial(v.object({})),
      auth: v.strictObject({ apiKey: v.string() }),
    }),
    v.object({
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      provider: v.literal('minimax'),
      config: v.partial(v.object({})),
      auth: v.strictObject({ apiKey: v.string() }),
    }),
    v.object({
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      provider: v.literal('moonshot'),
      config: v.partial(v.object({})),
      auth: v.strictObject({ apiKey: v.string() }),
    }),
    v.object({
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      provider: v.literal('meta'),
      config: v.partial(v.object({})),
      auth: v.strictObject({ apiKey: v.string() }),
    }),
    v.object({
      displayName: v.pipe(v.string(), v.minCodePoints(1)),
      provider: v.literal('nvidia'),
      config: v.partial(v.object({})),
      auth: v.strictObject({ apiKey: v.string() }),
    }),
  ]),
  response: v.object({
    id: v.string(),
    name: v.string(),
    provider: v.picklist([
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
    config: v.union([
      v.object({
        apiKeyHeader: v.string(),
        baseUrl: v.string(),
        models: v.array(
          v.object({
            modelId: v.string(),
            modelName: v.string(),
            modelType: v.picklist(['image', 'text']),
          }),
        ),
        defaultHeaders: v.optional(v.record(v.string(), v.string())),
        apiStyle: v.optional(v.picklist(['chat', 'responses'])),
      }),
      v.object({
        accountId: v.string(),
        gatewayId: v.string(),
        models: v.array(
          v.object({
            modelId: v.string(),
            modelName: v.string(),
            modelType: v.picklist(['image', 'text']),
          }),
        ),
        vertexProject: v.optional(v.string()),
        vertexRegion: v.optional(v.string()),
      }),
      v.object({ resourceName: v.string(), apiVersion: v.optional(v.string()) }),
      v.object({
        project: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{0,62}$/)),
        region: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{0,62}$/)),
        models: v.array(
          v.object({
            modelId: v.string(),
            modelName: v.string(),
            modelType: v.picklist(['image', 'text']),
          }),
        ),
      }),
      v.object({ region: v.pipe(v.string(), v.minCodePoints(1)) }),
      v.partial(v.object({})),
      v.partial(v.object({})),
      v.partial(v.object({})),
      v.partial(v.object({})),
      v.partial(v.object({})),
      v.partial(v.object({})),
      v.partial(v.object({})),
    ]),
    enabledForChat: v.boolean(),
    modelScope: v.picklist(['all', 'selected']),
    modelIds: v.array(v.string()),
    projectScope: v.picklist(['all', 'selected', 'except']),
    projectIds: v.array(v.string()),
    status: v.picklist(['active', 'out_of_credits', 'rejected', 'unreachable']),
    statusReason: v.union([v.string(), v.null()]),
    statusUpdated: v.union([v.string(), v.null()]),
  }),
})

export const postV1AiProvidersIdRecheckHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: v.strictObject({
    status: v.picklist(['active', 'out_of_credits', 'rejected', 'unreachable']),
  }),
})

export const postV1AiProvidersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.object({
    displayName: v.pipe(v.string(), v.minCodePoints(1)),
    config: v.optional(
      v.union([
        v.object({
          apiKeyHeader: v.string(),
          baseUrl: v.string(),
          models: v.array(
            v.object({
              modelId: v.string(),
              modelName: v.string(),
              modelType: v.picklist(['image', 'text']),
            }),
          ),
          defaultHeaders: v.optional(v.record(v.string(), v.string())),
          apiStyle: v.optional(v.picklist(['chat', 'responses'])),
        }),
        v.object({
          accountId: v.string(),
          gatewayId: v.string(),
          models: v.array(
            v.object({
              modelId: v.string(),
              modelName: v.string(),
              modelType: v.picklist(['image', 'text']),
            }),
          ),
          vertexProject: v.optional(v.string()),
          vertexRegion: v.optional(v.string()),
        }),
        v.object({ resourceName: v.string(), apiVersion: v.optional(v.string()) }),
        v.object({
          project: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{0,62}$/)),
          region: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{0,62}$/)),
          models: v.array(
            v.object({
              modelId: v.string(),
              modelName: v.string(),
              modelType: v.picklist(['image', 'text']),
            }),
          ),
        }),
        v.object({ region: v.pipe(v.string(), v.minCodePoints(1)) }),
        v.partial(v.object({})),
        v.partial(v.object({})),
        v.partial(v.object({})),
        v.partial(v.object({})),
        v.partial(v.object({})),
        v.partial(v.object({})),
        v.partial(v.object({})),
      ]),
    ),
    auth: v.optional(
      v.union([
        v.strictObject({ apiKey: v.string() }),
        v.strictObject({ apiKey: v.string() }),
        v.strictObject({ apiKey: v.string() }),
        v.strictObject({ apiKey: v.string() }),
        v.strictObject({ apiKey: v.string() }),
        v.strictObject({ apiKey: v.string() }),
        v.strictObject({ apiKey: v.string() }),
        v.strictObject({ apiKey: v.string(), apiKeyHash: v.string() }),
        v.strictObject({
          accessKeyId: v.pipe(v.string(), v.minCodePoints(1)),
          secretAccessKey: v.pipe(v.string(), v.minCodePoints(1)),
          sessionToken: v.optional(v.string()),
        }),
        v.strictObject({ serviceAccountJson: v.pipe(v.string(), v.minCodePoints(1)) }),
        v.strictObject({ apiKey: v.string() }),
      ]),
    ),
    enabledForChat: v.optional(v.boolean()),
    modelScope: v.optional(v.picklist(['all', 'selected'])),
    modelIds: v.optional(v.array(v.string())),
    projectScope: v.optional(v.picklist(['all', 'selected', 'except'])),
    projectIds: v.optional(v.array(v.string())),
  }),
  response: v.object({
    id: v.string(),
    name: v.string(),
    provider: v.picklist([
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
    config: v.union([
      v.object({
        apiKeyHeader: v.string(),
        baseUrl: v.string(),
        models: v.array(
          v.object({
            modelId: v.string(),
            modelName: v.string(),
            modelType: v.picklist(['image', 'text']),
          }),
        ),
        defaultHeaders: v.optional(v.record(v.string(), v.string())),
        apiStyle: v.optional(v.picklist(['chat', 'responses'])),
      }),
      v.object({
        accountId: v.string(),
        gatewayId: v.string(),
        models: v.array(
          v.object({
            modelId: v.string(),
            modelName: v.string(),
            modelType: v.picklist(['image', 'text']),
          }),
        ),
        vertexProject: v.optional(v.string()),
        vertexRegion: v.optional(v.string()),
      }),
      v.object({ resourceName: v.string(), apiVersion: v.optional(v.string()) }),
      v.object({
        project: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{0,62}$/)),
        region: v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9-]{0,62}$/)),
        models: v.array(
          v.object({
            modelId: v.string(),
            modelName: v.string(),
            modelType: v.picklist(['image', 'text']),
          }),
        ),
      }),
      v.object({ region: v.pipe(v.string(), v.minCodePoints(1)) }),
      v.partial(v.object({})),
      v.partial(v.object({})),
      v.partial(v.object({})),
      v.partial(v.object({})),
      v.partial(v.object({})),
      v.partial(v.object({})),
      v.partial(v.object({})),
    ]),
    enabledForChat: v.boolean(),
    modelScope: v.picklist(['all', 'selected']),
    modelIds: v.array(v.string()),
    projectScope: v.picklist(['all', 'selected', 'except']),
    projectIds: v.array(v.string()),
    status: v.picklist(['active', 'out_of_credits', 'rejected', 'unreachable']),
    statusReason: v.union([v.string(), v.null()]),
    statusUpdated: v.union([v.string(), v.null()]),
  }),
})

export const deleteV1AiProvidersIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getV1PlatformModelTiersAdminHandler = defineHandler({
  response: v.array(
    v.strictObject({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
      name: v.string(),
      emoji: v.string(),
      description: v.optional(v.union([v.string(), v.null()])),
      position: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-9007199254740991),
        v.maxValue(9007199254740991),
      ),
      entries: v.array(
        v.strictObject({
          configId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
          modelId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        }),
      ),
      isDefault: v.boolean(),
      isFast: v.boolean(),
      thinkingBudget: v.optional(
        v.union([
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-9007199254740991),
            v.maxValue(9007199254740991),
          ),
          v.null(),
        ]),
      ),
      deleted: v.optional(v.union([v.string(), v.null()])),
      replacedBy: v.optional(v.union([v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)), v.null()])),
    }),
  ),
})

export const postV1PlatformModelTiersHandler = defineHandler({
  json: v.object({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
    emoji: v.pipe(
      v.string(),
      v.regex(/^(\p{Extended_Pictographic}|\p{Regional_Indicator})/u),
      v.minCodePoints(1),
      v.maxCodePoints(16),
    ),
    description: v.optional(v.union([v.pipe(v.string(), v.maxCodePoints(120)), v.null()])),
    entries: v.pipe(
      v.array(
        v.object({
          configId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
          modelId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        }),
      ),
      v.minLength(1),
      v.maxLength(5),
    ),
    thinkingBudget: v.optional(
      v.union([
        v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(64000)),
        v.null(),
      ]),
    ),
  }),
  response: v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
    name: v.string(),
    emoji: v.string(),
    description: v.optional(v.union([v.string(), v.null()])),
    position: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-9007199254740991),
      v.maxValue(9007199254740991),
    ),
    entries: v.array(
      v.strictObject({
        configId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
        modelId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    ),
    isDefault: v.boolean(),
    isFast: v.boolean(),
    thinkingBudget: v.optional(
      v.union([
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-9007199254740991),
          v.maxValue(9007199254740991),
        ),
        v.null(),
      ]),
    ),
    deleted: v.optional(v.union([v.string(), v.null()])),
    replacedBy: v.optional(v.union([v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)), v.null()])),
  }),
})

export const postV1PlatformModelTiersReorderHandler = defineHandler({
  json: v.object({
    tierIds: v.pipe(v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/))), v.minLength(1)),
  }),
  response: v.array(
    v.strictObject({
      id: v.string(),
      created: v.string(),
      updated: v.string(),
      platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
      name: v.string(),
      emoji: v.string(),
      description: v.optional(v.union([v.string(), v.null()])),
      position: v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-9007199254740991),
        v.maxValue(9007199254740991),
      ),
      entries: v.array(
        v.strictObject({
          configId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
          modelId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        }),
      ),
      isDefault: v.boolean(),
      isFast: v.boolean(),
      thinkingBudget: v.optional(
        v.union([
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-9007199254740991),
            v.maxValue(9007199254740991),
          ),
          v.null(),
        ]),
      ),
      deleted: v.optional(v.union([v.string(), v.null()])),
      replacedBy: v.optional(v.union([v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)), v.null()])),
    }),
  ),
})

export const postV1PlatformModelTiersIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
      emoji: v.pipe(
        v.string(),
        v.regex(/^(\p{Extended_Pictographic}|\p{Regional_Indicator})/u),
        v.minCodePoints(1),
        v.maxCodePoints(16),
      ),
      description: v.union([v.pipe(v.string(), v.maxCodePoints(120)), v.null()]),
      entries: v.pipe(
        v.array(
          v.object({
            configId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
            modelId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          }),
        ),
        v.minLength(1),
        v.maxLength(5),
      ),
      thinkingBudget: v.union([
        v.pipe(v.number(), v.integer(), v.minValue(-9007199254740991), v.maxValue(64000)),
        v.null(),
      ]),
      isDefault: v.literal(true),
      isFast: v.literal(true),
    }),
  ),
  response: v.strictObject({
    id: v.string(),
    created: v.string(),
    updated: v.string(),
    platformId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
    name: v.string(),
    emoji: v.string(),
    description: v.optional(v.union([v.string(), v.null()])),
    position: v.pipe(
      v.number(),
      v.integer(),
      v.minValue(-9007199254740991),
      v.maxValue(9007199254740991),
    ),
    entries: v.array(
      v.strictObject({
        configId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
        modelId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      }),
    ),
    isDefault: v.boolean(),
    isFast: v.boolean(),
    thinkingBudget: v.optional(
      v.union([
        v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-9007199254740991),
          v.maxValue(9007199254740991),
        ),
        v.null(),
      ]),
    ),
    deleted: v.optional(v.union([v.string(), v.null()])),
    replacedBy: v.optional(v.union([v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)), v.null()])),
  }),
})

export const deleteV1PlatformModelTiersIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) }),
  query: v.partial(v.object({ replacedBy: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
})

export const getV1AiToolsHandler = defineHandler({
  response: v.array(
    v.strictObject({
      id: v.string(),
      capability: v.picklist(['WEB_SEARCH', 'WEB_SCRAPING', 'IMAGE_GENERATION', 'EMBEDDINGS']),
      provider: v.picklist(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']),
      config: v.union([v.record(v.string(), v.any()), v.null()]),
      enabled: v.boolean(),
      hasApiKey: v.boolean(),
    }),
  ),
})

export const postV1AiToolsHandler = defineHandler({
  json: v.object({
    capability: v.picklist(['WEB_SEARCH', 'WEB_SCRAPING', 'IMAGE_GENERATION', 'EMBEDDINGS']),
    provider: v.picklist(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']),
    auth: v.optional(v.object({ apiKey: v.pipe(v.string(), v.minCodePoints(1)) })),
    config: v.optional(v.record(v.string(), v.any())),
    enabled: v.optional(v.boolean()),
  }),
})

export const postV1AiToolsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  json: v.partial(
    v.object({
      provider: v.picklist(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']),
      auth: v.object({ apiKey: v.pipe(v.string(), v.minCodePoints(1)) }),
      config: v.record(v.string(), v.any()),
      enabled: v.boolean(),
    }),
  ),
})

export const deleteV1AiToolsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getV1AiUsageOverviewHandler = defineHandler({
  query: v.object({
    period: v.picklist(['1h', '6h', '12h', '24h', '7d', '30d', '90d', 'this-month', 'last-month']),
    scope: v.picklist(['all', 'production', 'testing']),
  }),
  response: v.strictObject({
    history: v.strictObject({
      trackingSince: v.union([v.string(), v.null()]),
      hasAnyUsage: v.boolean(),
      coveredDays: v.number(),
      periodDays: v.number(),
      currentCoverage: v.number(),
      comparable: v.boolean(),
    }),
    ranges: v.strictObject({
      current: v.strictObject({ start: v.string(), end: v.string() }),
      previous: v.strictObject({ start: v.string(), end: v.string() }),
    }),
    totals: v.strictObject({
      spendUsd: v.number(),
      previousSpendUsd: v.number(),
      calls: v.number(),
      previousCalls: v.number(),
      tokens: v.number(),
      previousTokens: v.number(),
      cacheShare: v.number(),
      managedCredits: v.number(),
    }),
    series: v.array(
      v.strictObject({
        label: v.string(),
        spendUsd: v.union([v.number(), v.null()]),
        calls: v.union([v.number(), v.null()]),
        tokens: v.union([v.number(), v.null()]),
        previousSpendUsd: v.union([v.number(), v.null()]),
        previousCalls: v.union([v.number(), v.null()]),
        previousTokens: v.union([v.number(), v.null()]),
      }),
    ),
    bySource: v.array(
      v.strictObject({
        source: v.picklist(['flow-steps', 'agent-steps', 'agents', 'chat', 'knowledge-base']),
        spendUsd: v.number(),
      }),
    ),
    top: v.pipe(
      v.record(
        v.string(),
        v.array(
          v.strictObject({
            dimension: v.picklist(['project', 'flow', 'agent', 'user', 'key', 'model']),
            id: v.string(),
            name: v.union([v.string(), v.null()]),
            parent: v.optional(v.string()),
            provider: v.optional(
              v.picklist([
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
            flowCount: v.optional(v.number()),
            agentCount: v.optional(v.number()),
            spendUsd: v.number(),
            previousSpendUsd: v.number(),
            calls: v.number(),
            tokens: v.number(),
            comparable: v.boolean(),
            sharedUsd: v.optional(v.number()),
            inputPrice: v.optional(v.number()),
            outputPrice: v.optional(v.number()),
          }),
        ),
      ),
      v.check((input) =>
        Object.keys(input).every((key) =>
          ['project', 'flow', 'agent', 'user', 'key', 'model'].includes(key),
        ),
      ),
    ),
  }),
})

export const getV1AiUsageItemsHandler = defineHandler({
  query: v.object({
    period: v.picklist(['1h', '6h', '12h', '24h', '7d', '30d', '90d', 'this-month', 'last-month']),
    scope: v.picklist(['all', 'production', 'testing']),
    dimension: v.picklist(['project', 'flow', 'agent', 'user', 'key', 'model']),
  }),
  response: v.strictObject({
    history: v.strictObject({
      trackingSince: v.union([v.string(), v.null()]),
      hasAnyUsage: v.boolean(),
      coveredDays: v.number(),
      periodDays: v.number(),
      currentCoverage: v.number(),
      comparable: v.boolean(),
    }),
    ranges: v.strictObject({
      current: v.strictObject({ start: v.string(), end: v.string() }),
      previous: v.strictObject({ start: v.string(), end: v.string() }),
    }),
    items: v.array(
      v.strictObject({
        dimension: v.picklist(['project', 'flow', 'agent', 'user', 'key', 'model']),
        id: v.string(),
        name: v.union([v.string(), v.null()]),
        parent: v.optional(v.string()),
        provider: v.optional(
          v.picklist([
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
        flowCount: v.optional(v.number()),
        agentCount: v.optional(v.number()),
        spendUsd: v.number(),
        previousSpendUsd: v.number(),
        calls: v.number(),
        tokens: v.number(),
        comparable: v.boolean(),
        sharedUsd: v.optional(v.number()),
        inputPrice: v.optional(v.number()),
        outputPrice: v.optional(v.number()),
      }),
    ),
    count: v.number(),
    itemsSpendUsd: v.number(),
    totalSpendUsd: v.number(),
    truncated: v.boolean(),
  }),
})

export const getV1AiUsageItemsDimensionIdHandler = defineHandler({
  param: v.object({
    dimension: v.picklist(['project', 'flow', 'agent', 'user', 'key', 'model']),
    id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
  }),
  query: v.object({
    period: v.picklist(['1h', '6h', '12h', '24h', '7d', '30d', '90d', 'this-month', 'last-month']),
    scope: v.picklist(['all', 'production', 'testing']),
  }),
  response: v.strictObject({
    history: v.strictObject({
      trackingSince: v.union([v.string(), v.null()]),
      hasAnyUsage: v.boolean(),
      coveredDays: v.number(),
      periodDays: v.number(),
      currentCoverage: v.number(),
      comparable: v.boolean(),
    }),
    ranges: v.strictObject({
      current: v.strictObject({ start: v.string(), end: v.string() }),
      previous: v.strictObject({ start: v.string(), end: v.string() }),
    }),
    item: v.strictObject({
      dimension: v.picklist(['project', 'flow', 'agent', 'user', 'key', 'model']),
      id: v.string(),
      name: v.union([v.string(), v.null()]),
      parent: v.optional(v.string()),
      provider: v.optional(
        v.picklist([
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
      flowCount: v.optional(v.number()),
      agentCount: v.optional(v.number()),
      spendUsd: v.number(),
      previousSpendUsd: v.number(),
      calls: v.number(),
      tokens: v.number(),
      comparable: v.boolean(),
      sharedUsd: v.optional(v.number()),
      inputPrice: v.optional(v.number()),
      outputPrice: v.optional(v.number()),
    }),
    series: v.array(
      v.strictObject({
        label: v.string(),
        spendUsd: v.union([v.number(), v.null()]),
        calls: v.union([v.number(), v.null()]),
        tokens: v.union([v.number(), v.null()]),
        previousSpendUsd: v.union([v.number(), v.null()]),
        previousCalls: v.union([v.number(), v.null()]),
        previousTokens: v.union([v.number(), v.null()]),
      }),
    ),
    related: v.pipe(
      v.record(
        v.string(),
        v.array(
          v.strictObject({
            dimension: v.picklist(['project', 'flow', 'agent', 'user', 'key', 'model']),
            id: v.string(),
            name: v.union([v.string(), v.null()]),
            parent: v.optional(v.string()),
            provider: v.optional(
              v.picklist([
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
            flowCount: v.optional(v.number()),
            agentCount: v.optional(v.number()),
            spendUsd: v.number(),
            previousSpendUsd: v.number(),
            calls: v.number(),
            tokens: v.number(),
            comparable: v.boolean(),
            sharedUsd: v.optional(v.number()),
            inputPrice: v.optional(v.number()),
            outputPrice: v.optional(v.number()),
          }),
        ),
      ),
      v.check((input) =>
        Object.keys(input).every((key) =>
          ['project', 'flow', 'agent', 'user', 'key', 'model'].includes(key),
        ),
      ),
    ),
    bySource: v.optional(
      v.array(
        v.strictObject({
          source: v.picklist(['flow-steps', 'agent-steps', 'agents', 'chat', 'knowledge-base']),
          spendUsd: v.number(),
        }),
      ),
    ),
    runs: v.optional(v.number()),
    reportedUsd: v.optional(v.number()),
    estimatedUsd: v.optional(v.number()),
  }),
})
