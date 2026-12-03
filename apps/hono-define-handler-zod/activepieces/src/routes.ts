import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const UserSchema = z.strictObject({
  id: z.string(),
  email: z.string(),
  firstName: z.string(),
  status: z.enum(['ACTIVE', 'INACTIVE']),
  externalId: z.union([z.string(), z.null()]).exactOptional(),
  platformId: z.union([z.string(), z.null()]).exactOptional(),
  platformRole: z.enum(['ADMIN', 'MEMBER', 'OPERATOR']),
  lastName: z.string(),
  created: z.string(),
  updated: z.string(),
  lastActiveDate: z.union([z.string(), z.null()]).exactOptional(),
  imageUrl: z.union([z.string(), z.null()]).exactOptional(),
})

export type User = z.infer<typeof UserSchema>

export const AppConnectionSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  externalId: z.string(),
  displayName: z.string(),
  type: z.enum([
    'OAUTH2',
    'PLATFORM_OAUTH2',
    'CLOUD_OAUTH2',
    'SECRET_TEXT',
    'BASIC_AUTH',
    'CUSTOM_AUTH',
    'NO_AUTH',
  ]),
  pieceName: z.string(),
  projectIds: z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)),
  platformId: z.union([z.string(), z.null()]).exactOptional(),
  scope: z.enum(['PROJECT', 'PLATFORM']),
  status: z.enum(['ACTIVE', 'MISSING', 'ERROR']),
  ownerId: z.union([z.string(), z.null()]).exactOptional(),
  owner: z.union([UserSchema, z.null()]).exactOptional(),
  metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
  flowIds: z.union([z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)), z.null()]).exactOptional(),
  pieceVersion: z.string(),
  preSelectForNewProjects: z.boolean(),
  usingSecretManager: z.boolean(),
})

export type AppConnection = z.infer<typeof AppConnectionSchema>

export const GlobalConnectionSchema = AppConnectionSchema

export type GlobalConnection = z.infer<typeof GlobalConnectionSchema>

export const FlowCreatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.created'),
  data: z.object({
    flow: z.object({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z
      .object({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowCreatedInput = z.infer<typeof FlowCreatedInputSchema>

export const FlowUpdatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.updated'),
  data: z.object({
    flow: z.object({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    flowVersion: z.object({
      id: z.string(),
      displayName: z.string(),
      flowId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    request: z.xor([
      z
        .object({
          type: z.literal('MOVE_ACTION'),
          request: z.object({
            name: z.string(),
            newParentStep: z.string(),
            stepLocationRelativeToNewParent: z
              .enum([
                'AFTER',
                'INSIDE_LOOP',
                'INSIDE_BATCH',
                'INSIDE_BRANCH',
                'INSIDE_ON_SUCCESS_BRANCH',
                'INSIDE_ON_FAILURE_BRANCH',
              ])
              .exactOptional(),
            branchIndex: z.number().exactOptional(),
          }),
        })
        .meta({ description: 'Move Action' }),
      z
        .object({
          type: z.literal('CHANGE_STATUS'),
          request: z.object({ status: z.enum(['ENABLED', 'DISABLED']) }),
        })
        .meta({ description: 'Change Status' }),
      z
        .object({
          type: z.literal('LOCK_AND_PUBLISH'),
          request: z.object({ status: z.enum(['ENABLED', 'DISABLED']).exactOptional() }),
        })
        .meta({ description: 'Lock and Publish' }),
      z
        .object({ type: z.literal('USE_AS_DRAFT'), request: z.object({ versionId: z.string() }) })
        .meta({ description: 'Copy as Draft' }),
      z
        .object({ type: z.literal('LOCK_FLOW'), request: z.object({}) })
        .meta({ description: 'Lock Flow' }),
      z
        .object({
          type: z.literal('IMPORT_FLOW'),
          request: z.object({
            displayName: z.string(),
            trigger: z.union([
              z.object({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                nextAction: z.any().exactOptional(),
                lastUpdatedDate: z.string(),
                type: z.literal('PIECE_TRIGGER'),
                settings: z.object({
                  sampleData: z
                    .object({
                      sampleDataFileId: z.string().exactOptional(),
                      sampleDataInputFileId: z.string().exactOptional(),
                      lastTestDate: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  propertySettings: z.record(
                    z.string(),
                    z.object({
                      type: z.enum(['MANUAL', 'DYNAMIC']),
                      schema: z.any().exactOptional(),
                    }),
                  ),
                  customLogoUrl: z.string().exactOptional(),
                  pieceName: z.string(),
                  pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                  triggerName: z.string().exactOptional(),
                  input: z.record(z.string(), z.any()),
                }),
              }),
              z.object({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                nextAction: z.any().exactOptional(),
                lastUpdatedDate: z.string(),
                type: z.literal('EMPTY'),
                settings: z.any(),
              }),
            ]),
            schemaVersion: z.union([z.string(), z.null()]).exactOptional(),
            notes: z
              .union([
                z.array(
                  z.object({
                    id: z.string(),
                    content: z.string(),
                    ownerId: z.union([z.string(), z.null()]).exactOptional(),
                    color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                    position: z.object({ x: z.number(), y: z.number() }),
                    size: z.object({ width: z.number(), height: z.number() }),
                    createdAt: z.string(),
                    updatedAt: z.string(),
                  }),
                ),
                z.null(),
              ])
              .exactOptional(),
          }),
        })
        .meta({ description: 'Import Flow' }),
      z
        .object({ type: z.literal('CHANGE_NAME'), request: z.object({ displayName: z.string() }) })
        .meta({ description: 'Change Name' }),
      z
        .object({
          type: z.literal('DELETE_ACTION'),
          request: z.object({ names: z.array(z.string()) }),
        })
        .meta({ description: 'Delete Action' }),
      z
        .object({
          type: z.literal('UPDATE_ACTION'),
          request: z.union([
            z.intersection(
              z.object({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('CODE'),
              }),
              z.object({
                settings: z.object({
                  customLogoUrl: z.string().exactOptional(),
                  sourceCode: z.object({ packageJson: z.string(), code: z.string() }),
                  input: z.record(z.string(), z.any()),
                  errorHandlingOptions: z
                    .object({
                      continueOnFailure: z
                        .object({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                      retryOnFailure: z
                        .object({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  useDeno: z.boolean().exactOptional(),
                }),
              }),
            ),
            z.intersection(
              z.object({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('LOOP_ON_ITEMS'),
              }),
              z.object({
                settings: z.object({
                  customLogoUrl: z.string().exactOptional(),
                  items: z.string(),
                }),
              }),
            ),
            z.intersection(
              z.object({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('PROCESS_IN_BATCHES'),
              }),
              z.object({
                settings: z.object({
                  customLogoUrl: z.string().exactOptional(),
                  items: z.string(),
                  batchSize: z.number().default(10).exactOptional(),
                  timeoutSeconds: z.number().exactOptional(),
                  errorHandlingOptions: z
                    .object({
                      continueOnFailure: z
                        .object({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                      retryOnFailure: z
                        .object({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              }),
            ),
            z.intersection(
              z.object({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('PIECE'),
              }),
              z.object({
                settings: z.object({
                  customLogoUrl: z.string().exactOptional(),
                  propertySettings: z.record(
                    z.string(),
                    z.object({
                      type: z.enum(['MANUAL', 'DYNAMIC']),
                      schema: z.any().exactOptional(),
                    }),
                  ),
                  pieceName: z.string(),
                  pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                  actionName: z.string().exactOptional(),
                  input: z.record(z.string(), z.any()),
                  errorHandlingOptions: z
                    .object({
                      continueOnFailure: z
                        .object({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                      retryOnFailure: z
                        .object({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              }),
            ),
            z.intersection(
              z.object({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('ROUTER'),
              }),
              z.object({
                settings: z.object({
                  customLogoUrl: z.string().exactOptional(),
                  branches: z.array(
                    z.union([
                      z.object({
                        conditions: z.array(
                          z.array(
                            z.union([
                              z.object({
                                firstValue: z.string(),
                                secondValue: z.string(),
                                caseSensitive: z.boolean().exactOptional(),
                                operator: z
                                  .union([
                                    z.literal('TEXT_CONTAINS'),
                                    z.literal('TEXT_DOES_NOT_CONTAIN'),
                                    z.literal('TEXT_EXACTLY_MATCHES'),
                                    z.literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                    z.literal('TEXT_START_WITH'),
                                    z.literal('TEXT_DOES_NOT_START_WITH'),
                                    z.literal('TEXT_ENDS_WITH'),
                                    z.literal('TEXT_DOES_NOT_END_WITH'),
                                    z.literal('LIST_CONTAINS'),
                                    z.literal('LIST_DOES_NOT_CONTAIN'),
                                  ])
                                  .exactOptional(),
                              }),
                              z.object({
                                firstValue: z.string(),
                                secondValue: z.string(),
                                operator: z
                                  .union([
                                    z.literal('NUMBER_IS_GREATER_THAN'),
                                    z.literal('NUMBER_IS_LESS_THAN'),
                                    z.literal('NUMBER_IS_EQUAL_TO'),
                                  ])
                                  .exactOptional(),
                              }),
                              z.object({
                                firstValue: z.string(),
                                secondValue: z.string(),
                                operator: z
                                  .union([
                                    z.literal('DATE_IS_BEFORE'),
                                    z.literal('DATE_IS_EQUAL'),
                                    z.literal('DATE_IS_AFTER'),
                                  ])
                                  .exactOptional(),
                              }),
                              z.object({
                                firstValue: z.string(),
                                operator: z
                                  .union([
                                    z.literal('EXISTS'),
                                    z.literal('DOES_NOT_EXIST'),
                                    z.literal('BOOLEAN_IS_TRUE'),
                                    z.literal('BOOLEAN_IS_FALSE'),
                                    z.literal('LIST_IS_EMPTY'),
                                    z.literal('LIST_IS_NOT_EMPTY'),
                                  ])
                                  .exactOptional(),
                              }),
                            ]),
                          ),
                        ),
                        branchType: z.literal('CONDITION'),
                        branchName: z.string(),
                      }),
                      z.object({ branchType: z.literal('FALLBACK'), branchName: z.string() }),
                    ]),
                  ),
                  executionType: z.enum(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
                }),
              }),
            ),
            z.intersection(
              z.object({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('AI_ROUTER'),
              }),
              z.object({
                settings: z.object({
                  customLogoUrl: z.string().exactOptional(),
                  text: z.string(),
                  question: z.string(),
                  branches: z.array(
                    z.union([
                      z.object({
                        branchType: z.literal('CONDITION'),
                        branchName: z.string(),
                        description: z.string().exactOptional(),
                      }),
                      z.object({
                        branchType: z.literal('FALLBACK'),
                        branchName: z.string(),
                        description: z.string().exactOptional(),
                      }),
                    ]),
                  ),
                  matchMode: z.enum(['BEST_MATCH', 'ALL_MATCHES']).exactOptional(),
                  minConfidence: z.number().min(0).max(1).exactOptional(),
                  model: z.string().exactOptional(),
                }),
              }),
            ),
          ]),
        })
        .meta({ description: 'Update Action' }),
      z
        .object({
          type: z.literal('ADD_ACTION'),
          request: z.object({
            parentStep: z.string(),
            stepLocationRelativeToParent: z
              .enum([
                'AFTER',
                'INSIDE_LOOP',
                'INSIDE_BATCH',
                'INSIDE_BRANCH',
                'INSIDE_ON_SUCCESS_BRANCH',
                'INSIDE_ON_FAILURE_BRANCH',
              ])
              .exactOptional(),
            branchIndex: z.number().exactOptional(),
            action: z.union([
              z.intersection(
                z.object({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  skip: z.boolean().exactOptional(),
                  type: z.literal('CODE'),
                }),
                z.object({
                  settings: z.object({
                    customLogoUrl: z.string().exactOptional(),
                    sourceCode: z.object({ packageJson: z.string(), code: z.string() }),
                    input: z.record(z.string(), z.any()),
                    errorHandlingOptions: z
                      .object({
                        continueOnFailure: z
                          .object({ value: z.boolean().exactOptional() })
                          .exactOptional(),
                        retryOnFailure: z
                          .object({ value: z.boolean().exactOptional() })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    useDeno: z.boolean().exactOptional(),
                  }),
                }),
              ),
              z.intersection(
                z.object({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  skip: z.boolean().exactOptional(),
                  type: z.literal('LOOP_ON_ITEMS'),
                }),
                z.object({
                  settings: z.object({
                    customLogoUrl: z.string().exactOptional(),
                    items: z.string(),
                  }),
                }),
              ),
              z.intersection(
                z.object({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  skip: z.boolean().exactOptional(),
                  type: z.literal('PROCESS_IN_BATCHES'),
                }),
                z.object({
                  settings: z.object({
                    customLogoUrl: z.string().exactOptional(),
                    items: z.string(),
                    batchSize: z.number().default(10).exactOptional(),
                    timeoutSeconds: z.number().exactOptional(),
                    errorHandlingOptions: z
                      .object({
                        continueOnFailure: z
                          .object({ value: z.boolean().exactOptional() })
                          .exactOptional(),
                        retryOnFailure: z
                          .object({ value: z.boolean().exactOptional() })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                }),
              ),
              z.intersection(
                z.object({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  skip: z.boolean().exactOptional(),
                  type: z.literal('PIECE'),
                }),
                z.object({
                  settings: z.object({
                    customLogoUrl: z.string().exactOptional(),
                    propertySettings: z.record(
                      z.string(),
                      z.object({
                        type: z.enum(['MANUAL', 'DYNAMIC']),
                        schema: z.any().exactOptional(),
                      }),
                    ),
                    pieceName: z.string(),
                    pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                    actionName: z.string().exactOptional(),
                    input: z.record(z.string(), z.any()),
                    errorHandlingOptions: z
                      .object({
                        continueOnFailure: z
                          .object({ value: z.boolean().exactOptional() })
                          .exactOptional(),
                        retryOnFailure: z
                          .object({ value: z.boolean().exactOptional() })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                }),
              ),
              z.intersection(
                z.object({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  skip: z.boolean().exactOptional(),
                  type: z.literal('ROUTER'),
                }),
                z.object({
                  settings: z.object({
                    customLogoUrl: z.string().exactOptional(),
                    branches: z.array(
                      z.union([
                        z.object({
                          conditions: z.array(
                            z.array(
                              z.union([
                                z.object({
                                  firstValue: z.string(),
                                  secondValue: z.string(),
                                  caseSensitive: z.boolean().exactOptional(),
                                  operator: z
                                    .union([
                                      z.literal('TEXT_CONTAINS'),
                                      z.literal('TEXT_DOES_NOT_CONTAIN'),
                                      z.literal('TEXT_EXACTLY_MATCHES'),
                                      z.literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                      z.literal('TEXT_START_WITH'),
                                      z.literal('TEXT_DOES_NOT_START_WITH'),
                                      z.literal('TEXT_ENDS_WITH'),
                                      z.literal('TEXT_DOES_NOT_END_WITH'),
                                      z.literal('LIST_CONTAINS'),
                                      z.literal('LIST_DOES_NOT_CONTAIN'),
                                    ])
                                    .exactOptional(),
                                }),
                                z.object({
                                  firstValue: z.string(),
                                  secondValue: z.string(),
                                  operator: z
                                    .union([
                                      z.literal('NUMBER_IS_GREATER_THAN'),
                                      z.literal('NUMBER_IS_LESS_THAN'),
                                      z.literal('NUMBER_IS_EQUAL_TO'),
                                    ])
                                    .exactOptional(),
                                }),
                                z.object({
                                  firstValue: z.string(),
                                  secondValue: z.string(),
                                  operator: z
                                    .union([
                                      z.literal('DATE_IS_BEFORE'),
                                      z.literal('DATE_IS_EQUAL'),
                                      z.literal('DATE_IS_AFTER'),
                                    ])
                                    .exactOptional(),
                                }),
                                z.object({
                                  firstValue: z.string(),
                                  operator: z
                                    .union([
                                      z.literal('EXISTS'),
                                      z.literal('DOES_NOT_EXIST'),
                                      z.literal('BOOLEAN_IS_TRUE'),
                                      z.literal('BOOLEAN_IS_FALSE'),
                                      z.literal('LIST_IS_EMPTY'),
                                      z.literal('LIST_IS_NOT_EMPTY'),
                                    ])
                                    .exactOptional(),
                                }),
                              ]),
                            ),
                          ),
                          branchType: z.literal('CONDITION'),
                          branchName: z.string(),
                        }),
                        z.object({ branchType: z.literal('FALLBACK'), branchName: z.string() }),
                      ]),
                    ),
                    executionType: z.enum(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
                  }),
                }),
              ),
              z.intersection(
                z.object({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  skip: z.boolean().exactOptional(),
                  type: z.literal('AI_ROUTER'),
                }),
                z.object({
                  settings: z.object({
                    customLogoUrl: z.string().exactOptional(),
                    text: z.string(),
                    question: z.string(),
                    branches: z.array(
                      z.union([
                        z.object({
                          branchType: z.literal('CONDITION'),
                          branchName: z.string(),
                          description: z.string().exactOptional(),
                        }),
                        z.object({
                          branchType: z.literal('FALLBACK'),
                          branchName: z.string(),
                          description: z.string().exactOptional(),
                        }),
                      ]),
                    ),
                    matchMode: z.enum(['BEST_MATCH', 'ALL_MATCHES']).exactOptional(),
                    minConfidence: z.number().min(0).max(1).exactOptional(),
                    model: z.string().exactOptional(),
                  }),
                }),
              ),
            ]),
          }),
        })
        .meta({ description: 'Add Action' }),
      z
        .object({
          type: z.literal('UPDATE_TRIGGER'),
          request: z.union([
            z.object({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              nextAction: z.any().exactOptional(),
              type: z.literal('EMPTY'),
              settings: z.any(),
            }),
            z.intersection(
              z.object({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                nextAction: z.any().exactOptional(),
                type: z.literal('PIECE_TRIGGER'),
              }),
              z.object({
                settings: z.object({
                  propertySettings: z.record(
                    z.string(),
                    z.object({
                      type: z.enum(['MANUAL', 'DYNAMIC']),
                      schema: z.any().exactOptional(),
                    }),
                  ),
                  customLogoUrl: z.string().exactOptional(),
                  pieceName: z.string(),
                  pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                  triggerName: z.string().exactOptional(),
                  input: z.record(z.string(), z.any()),
                }),
              }),
            ),
          ]),
        })
        .meta({ description: 'Update Trigger' }),
      z
        .object({
          type: z.literal('CHANGE_FOLDER'),
          request: z.object({ folderId: z.union([z.string(), z.null()]).exactOptional() }),
        })
        .meta({ description: 'Change Folder' }),
      z
        .object({
          type: z.literal('DUPLICATE_ACTION'),
          request: z.object({ stepName: z.string() }),
        })
        .meta({ description: 'Duplicate Action' }),
      z
        .object({
          type: z.literal('DELETE_BRANCH'),
          request: z.object({ branchIndex: z.number(), stepName: z.string() }),
        })
        .meta({ description: 'Delete Branch' }),
      z
        .object({
          type: z.literal('ADD_BRANCH'),
          request: z.object({
            branchIndex: z.number(),
            stepName: z.string(),
            conditions: z
              .array(
                z.array(
                  z.union([
                    z.object({
                      firstValue: z.string(),
                      secondValue: z.string(),
                      caseSensitive: z.boolean().exactOptional(),
                      operator: z
                        .union([
                          z.literal('TEXT_CONTAINS'),
                          z.literal('TEXT_DOES_NOT_CONTAIN'),
                          z.literal('TEXT_EXACTLY_MATCHES'),
                          z.literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                          z.literal('TEXT_START_WITH'),
                          z.literal('TEXT_DOES_NOT_START_WITH'),
                          z.literal('TEXT_ENDS_WITH'),
                          z.literal('TEXT_DOES_NOT_END_WITH'),
                          z.literal('LIST_CONTAINS'),
                          z.literal('LIST_DOES_NOT_CONTAIN'),
                        ])
                        .exactOptional(),
                    }),
                    z.object({
                      firstValue: z.string(),
                      secondValue: z.string(),
                      operator: z
                        .union([
                          z.literal('NUMBER_IS_GREATER_THAN'),
                          z.literal('NUMBER_IS_LESS_THAN'),
                          z.literal('NUMBER_IS_EQUAL_TO'),
                        ])
                        .exactOptional(),
                    }),
                    z.object({
                      firstValue: z.string(),
                      secondValue: z.string(),
                      operator: z
                        .union([
                          z.literal('DATE_IS_BEFORE'),
                          z.literal('DATE_IS_EQUAL'),
                          z.literal('DATE_IS_AFTER'),
                        ])
                        .exactOptional(),
                    }),
                    z.object({
                      firstValue: z.string(),
                      operator: z
                        .union([
                          z.literal('EXISTS'),
                          z.literal('DOES_NOT_EXIST'),
                          z.literal('BOOLEAN_IS_TRUE'),
                          z.literal('BOOLEAN_IS_FALSE'),
                          z.literal('LIST_IS_EMPTY'),
                          z.literal('LIST_IS_NOT_EMPTY'),
                        ])
                        .exactOptional(),
                    }),
                  ]),
                ),
              )
              .exactOptional(),
            description: z.string().exactOptional(),
            branchName: z.string(),
          }),
        })
        .meta({ description: 'Add Branch' }),
      z
        .object({
          type: z.literal('DUPLICATE_BRANCH'),
          request: z.object({ branchIndex: z.number(), stepName: z.string() }),
        })
        .meta({ description: 'Duplicate Branch' }),
      z
        .object({
          type: z.literal('SET_SKIP_ACTION'),
          request: z.object({ names: z.array(z.string()), skip: z.boolean() }),
        })
        .meta({ description: 'Skip Action' }),
      z
        .object({
          type: z.literal('UPDATE_METADATA'),
          request: z.object({
            metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
          }),
        })
        .meta({ description: 'Update Metadata' }),
      z.object({
        type: z.literal('MOVE_BRANCH'),
        request: z.object({
          sourceBranchIndex: z.number(),
          targetBranchIndex: z.number(),
          stepName: z.string(),
        }),
      }),
      z.object({
        type: z.literal('SAVE_SAMPLE_DATA'),
        request: z.object({
          stepName: z.string(),
          payload: z.any(),
          type: z.enum(['INPUT', 'OUTPUT']),
        }),
      }),
      z
        .object({
          type: z.literal('UPDATE_MINUTES_SAVED'),
          request: z.object({ timeSavedPerRun: z.union([z.number(), z.null()]).exactOptional() }),
        })
        .meta({ description: 'Update Minutes Saved' }),
      z
        .object({ type: z.literal('UPDATE_OWNER'), request: z.object({ ownerId: z.string() }) })
        .meta({ description: 'Update Owner' }),
      z
        .object({
          type: z.literal('UPDATE_NOTE'),
          request: z.object({
            id: z.string(),
            content: z.string(),
            ownerId: z.union([z.string(), z.null()]).exactOptional(),
            color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
            position: z.object({ x: z.number(), y: z.number() }),
            size: z.object({ width: z.number(), height: z.number() }),
          }),
        })
        .meta({ description: 'Update Note' }),
      z
        .object({ type: z.literal('DELETE_NOTE'), request: z.object({ id: z.string() }) })
        .meta({ description: 'Delete Note' }),
      z
        .object({
          type: z.literal('ADD_NOTE'),
          request: z.object({
            id: z.string(),
            content: z.string(),
            color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
            position: z.object({ x: z.number(), y: z.number() }),
            size: z.object({ width: z.number(), height: z.number() }),
          }),
        })
        .meta({ description: 'Add Note' }),
      z
        .object({
          type: z.literal('UPDATE_SAMPLE_DATA_INFO'),
          request: z.object({
            stepName: z.string(),
            sampleDataSettings: z
              .union([
                z.object({
                  sampleDataFileId: z.string().exactOptional(),
                  sampleDataInputFileId: z.string().exactOptional(),
                }),
                z.null(),
              ])
              .exactOptional(),
          }),
        })
        .meta({ description: 'Update Sample Data Info' }),
    ]),
    reason: z.string().exactOptional(),
    project: z
      .object({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowUpdatedInput = z.infer<typeof FlowUpdatedInputSchema>

export const FlowDeletedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.deleted'),
  data: z.object({
    flow: z.object({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    flowVersion: z.object({
      id: z.string(),
      displayName: z.string(),
      flowId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z
      .object({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowDeletedInput = z.infer<typeof FlowDeletedInputSchema>

export const FlowPublishedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.published'),
  data: z.object({
    flow: z.object({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    flowVersion: z.object({
      id: z.string(),
      displayName: z.string(),
      flowId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z
      .object({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowPublishedInput = z.infer<typeof FlowPublishedInputSchema>

export const FlowActivatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.activated'),
  data: z.object({
    flow: z.object({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    flowVersion: z.object({
      id: z.string(),
      displayName: z.string(),
      flowId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z
      .object({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowActivatedInput = z.infer<typeof FlowActivatedInputSchema>

export const FlowDeactivatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.deactivated'),
  data: z.object({
    flow: z.object({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    flowVersion: z.object({
      id: z.string(),
      displayName: z.string(),
      flowId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z
      .object({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowDeactivatedInput = z.infer<typeof FlowDeactivatedInputSchema>

export const ConnectionUpsertedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('connection.upserted'),
  data: z.object({
    connection: z.object({
      displayName: z.string(),
      externalId: z.string(),
      pieceName: z.string(),
      status: z.string(),
      type: z.string(),
      id: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type ConnectionUpsertedInput = z.infer<typeof ConnectionUpsertedInputSchema>

export const ConnectionDeletedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('connection.deleted'),
  data: z.object({
    connection: z.object({
      displayName: z.string(),
      externalId: z.string(),
      pieceName: z.string(),
      status: z.string(),
      type: z.string(),
      id: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type ConnectionDeletedInput = z.infer<typeof ConnectionDeletedInputSchema>

export const FolderCreatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('folder.created'),
  data: z.object({
    folder: z.object({
      id: z.string(),
      displayName: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type FolderCreatedInput = z.infer<typeof FolderCreatedInputSchema>

export const FolderUpdatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('folder.updated'),
  data: z.object({
    folder: z.object({
      id: z.string(),
      displayName: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type FolderUpdatedInput = z.infer<typeof FolderUpdatedInputSchema>

export const FolderDeletedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('folder.deleted'),
  data: z.object({
    folder: z.object({
      id: z.string(),
      displayName: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type FolderDeletedInput = z.infer<typeof FolderDeletedInputSchema>

export const FlowRunStartedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.run.started'),
  data: z.object({
    flowRun: z.object({
      id: z.string(),
      startTime: z.union([z.string(), z.null()]).exactOptional(),
      finishTime: z.union([z.string(), z.null()]).exactOptional(),
      duration: z.number().exactOptional(),
      triggeredBy: z.string().exactOptional(),
      environment: z.string(),
      flowId: z.string(),
      flowVersionId: z.string(),
      stepNameToTest: z.union([z.string(), z.null()]).exactOptional(),
      flowDisplayName: z.string().exactOptional(),
      status: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type FlowRunStartedInput = z.infer<typeof FlowRunStartedInputSchema>

export const FlowRunFinishedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.run.finished'),
  data: z.object({
    flowRun: z.object({
      id: z.string(),
      startTime: z.union([z.string(), z.null()]).exactOptional(),
      finishTime: z.union([z.string(), z.null()]).exactOptional(),
      duration: z.number().exactOptional(),
      triggeredBy: z.string().exactOptional(),
      environment: z.string(),
      flowId: z.string(),
      flowVersionId: z.string(),
      stepNameToTest: z.union([z.string(), z.null()]).exactOptional(),
      flowDisplayName: z.string().exactOptional(),
      status: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type FlowRunFinishedInput = z.infer<typeof FlowRunFinishedInputSchema>

export const FlowRunRetriedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.run.retried'),
  data: z.object({
    flowRun: z.object({
      id: z.string(),
      startTime: z.union([z.string(), z.null()]).exactOptional(),
      finishTime: z.union([z.string(), z.null()]).exactOptional(),
      duration: z.number().exactOptional(),
      triggeredBy: z.string().exactOptional(),
      environment: z.string(),
      flowId: z.string(),
      flowVersionId: z.string(),
      stepNameToTest: z.union([z.string(), z.null()]).exactOptional(),
      flowDisplayName: z.string().exactOptional(),
      status: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type FlowRunRetriedInput = z.infer<typeof FlowRunRetriedInputSchema>

export const AgentActionExecutedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.action.executed'),
  data: z.object({
    source: z.enum(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER']),
    conversation: z
      .object({ id: z.string(), source: z.enum(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER']) })
      .exactOptional(),
    agent: z.object({ id: z.string(), displayName: z.string().exactOptional() }).exactOptional(),
    flow: z.object({ id: z.string(), runId: z.string() }).exactOptional(),
    action: z.xor([
      z.object({
        kind: z.literal('PIECE'),
        pieceName: z.string(),
        pieceDisplayName: z.string(),
        actionName: z.string(),
        displayName: z.string(),
      }),
      z.object({ kind: z.literal('FLOW'), flowId: z.string(), displayName: z.string() }),
    ]),
    outcome: z.enum(['SUCCEEDED', 'FAILED']).exactOptional(),
    connection: z
      .object({ externalId: z.string(), label: z.string().exactOptional() })
      .exactOptional(),
  }),
})

export type AgentActionExecutedInput = z.infer<typeof AgentActionExecutedInputSchema>

export const UserSignedUpInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.signed.up'),
  data: z.object({
    source: z
      .union([z.literal('credentials'), z.literal('sso'), z.literal('managed')])
      .exactOptional(),
    method: z.enum(['EMAIL', 'GOOGLE', 'SAML', 'JWT']).exactOptional(),
    user: z
      .object({ email: z.string(), id: z.string(), firstName: z.string(), lastName: z.string() })
      .exactOptional(),
  }),
})

export type UserSignedUpInput = z.infer<typeof UserSignedUpInputSchema>

export const UserSignedInInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.signed.in'),
  data: z.object({
    user: z
      .object({ email: z.string(), id: z.string(), firstName: z.string(), lastName: z.string() })
      .exactOptional(),
    method: z.enum(['EMAIL', 'GOOGLE', 'SAML', 'JWT']).exactOptional(),
  }),
})

export type UserSignedInInput = z.infer<typeof UserSignedInInputSchema>

export const UserPasswordResetInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.password.reset'),
  data: z.object({
    user: z
      .object({ email: z.string(), id: z.string(), firstName: z.string(), lastName: z.string() })
      .exactOptional(),
  }),
})

export type UserPasswordResetInput = z.infer<typeof UserPasswordResetInputSchema>

export const UserInvitationSentInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.invitation.sent'),
  data: z.object({
    invitation: z.object({
      id: z.string(),
      email: z.string(),
      type: z.enum(['PLATFORM', 'PROJECT']),
      platformRole: z.union([z.enum(['ADMIN', 'MEMBER', 'OPERATOR']), z.null()]).exactOptional(),
      projectId: z.union([z.string(), z.null()]).exactOptional(),
    }),
    projectRole: z
      .union([z.object({ id: z.string(), name: z.string() }), z.null()])
      .exactOptional(),
  }),
})

export type UserInvitationSentInput = z.infer<typeof UserInvitationSentInputSchema>

export const UserInvitationAcceptedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.invitation.accepted'),
  data: z.object({
    invitation: z.object({
      id: z.string(),
      email: z.string(),
      type: z.enum(['PLATFORM', 'PROJECT']),
      platformRole: z.union([z.enum(['ADMIN', 'MEMBER', 'OPERATOR']), z.null()]).exactOptional(),
      projectId: z.union([z.string(), z.null()]).exactOptional(),
    }),
    projectRole: z
      .union([z.object({ id: z.string(), name: z.string() }), z.null()])
      .exactOptional(),
  }),
})

export type UserInvitationAcceptedInput = z.infer<typeof UserInvitationAcceptedInputSchema>

export const UserInvitationDeletedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.invitation.deleted'),
  data: z.object({
    invitation: z.object({
      id: z.string(),
      email: z.string(),
      type: z.enum(['PLATFORM', 'PROJECT']),
      platformRole: z.union([z.enum(['ADMIN', 'MEMBER', 'OPERATOR']), z.null()]).exactOptional(),
      projectId: z.union([z.string(), z.null()]).exactOptional(),
    }),
    projectRole: z
      .union([z.object({ id: z.string(), name: z.string() }), z.null()])
      .exactOptional(),
  }),
})

export type UserInvitationDeletedInput = z.infer<typeof UserInvitationDeletedInputSchema>

export const UserEmailVerifiedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.email.verified'),
  data: z.object({
    user: z
      .object({ email: z.string(), id: z.string(), firstName: z.string(), lastName: z.string() })
      .exactOptional(),
  }),
})

export type UserEmailVerifiedInput = z.infer<typeof UserEmailVerifiedInputSchema>

export const SigningKeyCreatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.union([z.literal('signing.key.created')]),
  data: z.object({
    signingKey: z.object({
      id: z.string(),
      created: z.string(),
      updated: z.string(),
      displayName: z.string(),
    }),
  }),
})

export type SigningKeyCreatedInput = z.infer<typeof SigningKeyCreatedInputSchema>

export const ProjectRoleCreatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.union([
    z.literal('project.role.created'),
    z.literal('project.role.updated'),
    z.literal('project.role.deleted'),
  ]),
  data: z.object({
    projectRole: z.object({
      id: z.string(),
      created: z.string(),
      updated: z.string(),
      name: z.string(),
      permissions: z.array(z.string()),
      platformId: z.union([z.string(), z.null()]).exactOptional(),
    }),
  }),
})

export type ProjectRoleCreatedInput = z.infer<typeof ProjectRoleCreatedInputSchema>

export const ProjectReleaseCreatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('project.release.created'),
  data: z.object({
    release: z.object({
      name: z.string(),
      description: z.union([z.string(), z.null()]).exactOptional(),
      type: z.string(),
      projectId: z.string(),
      importedByUser: z
        .object({
          id: z.string(),
          email: z.string(),
          firstName: z.string(),
          status: z.string(),
          externalId: z.union([z.string(), z.null()]).exactOptional(),
          platformId: z.union([z.string(), z.null()]).exactOptional(),
          platformRole: z.string(),
          lastName: z.string(),
          created: z.string(),
          updated: z.string(),
          lastActiveDate: z.union([z.string(), z.null()]).exactOptional(),
          imageUrl: z.union([z.string(), z.null()]).exactOptional(),
        })
        .exactOptional(),
    }),
  }),
})

export type ProjectReleaseCreatedInput = z.infer<typeof ProjectReleaseCreatedInputSchema>

export const TemplateInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  name: z.string(),
  type: z.enum(['OFFICIAL', 'SHARED', 'CUSTOM']),
  summary: z.string(),
  description: z.string(),
  tags: z.array(
    z.object({
      title: z.string(),
      color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
      icon: z.string().exactOptional(),
    }),
  ),
  blogUrl: z.union([z.string(), z.null()]).exactOptional(),
  metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
  author: z.string(),
  categories: z.array(z.string()),
  pieces: z.array(z.string()),
  platformId: z.union([z.string(), z.null()]).exactOptional(),
  flows: z
    .array(
      z.object({
        displayName: z.string(),
        trigger: z.union([
          z.object({
            name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
            valid: z.boolean(),
            displayName: z.string(),
            nextAction: z.any().exactOptional(),
            lastUpdatedDate: z.string(),
            type: z.literal('PIECE_TRIGGER'),
            settings: z.object({
              sampleData: z
                .object({
                  sampleDataFileId: z.string().exactOptional(),
                  sampleDataInputFileId: z.string().exactOptional(),
                  lastTestDate: z.string().exactOptional(),
                })
                .exactOptional(),
              propertySettings: z.record(
                z.string(),
                z.object({ type: z.enum(['MANUAL', 'DYNAMIC']), schema: z.any().exactOptional() }),
              ),
              customLogoUrl: z.string().exactOptional(),
              pieceName: z.string(),
              pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
              triggerName: z.string().exactOptional(),
              input: z.record(z.string(), z.any()),
            }),
          }),
          z.object({
            name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
            valid: z.boolean(),
            displayName: z.string(),
            nextAction: z.any().exactOptional(),
            lastUpdatedDate: z.string(),
            type: z.literal('EMPTY'),
            settings: z.any(),
          }),
        ]),
        valid: z.boolean(),
        schemaVersion: z.union([z.string(), z.null()]).exactOptional(),
        description: z.string().exactOptional(),
        notes: z
          .array(
            z.object({
              id: z.string(),
              content: z.string(),
              ownerId: z.union([z.string(), z.null()]).exactOptional(),
              color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
              position: z.object({ x: z.number(), y: z.number() }),
              size: z.object({ width: z.number(), height: z.number() }),
              createdAt: z.string(),
              updatedAt: z.string(),
            }),
          )
          .exactOptional(),
      }),
    )
    .exactOptional(),
  tables: z
    .array(
      z.object({
        name: z.string(),
        externalId: z.string(),
        fields: z.array(
          z.object({
            name: z.string(),
            type: z.string(),
            data: z
              .union([z.object({ options: z.array(z.object({ value: z.string() })) }), z.null()])
              .exactOptional(),
            externalId: z.string(),
          }),
        ),
        status: z.union([z.string(), z.null()]).exactOptional(),
        trigger: z.union([z.string(), z.null()]).exactOptional(),
        data: z
          .union([
            z.object({
              type: z.literal('CSV'),
              rows: z.array(z.array(z.object({ fieldId: z.string(), value: z.string() }))),
            }),
            z.null(),
          ])
          .exactOptional(),
      }),
    )
    .exactOptional(),
  status: z.enum(['PUBLISHED', 'ARCHIVED']),
})

export type TemplateInput = z.infer<typeof TemplateInputSchema>

export const FolderInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  projectId: z.string(),
  displayName: z.string(),
  displayOrder: z.number(),
})

export type FolderInput = z.infer<typeof FolderInputSchema>

export const UserInputSchema = z.object({
  id: z.string(),
  email: z.string(),
  firstName: z.string(),
  status: z.enum(['ACTIVE', 'INACTIVE']),
  externalId: z.union([z.string(), z.null()]).exactOptional(),
  platformId: z.union([z.string(), z.null()]).exactOptional(),
  platformRole: z.enum(['ADMIN', 'MEMBER', 'OPERATOR']),
  lastName: z.string(),
  created: z.string(),
  updated: z.string(),
  lastActiveDate: z.union([z.string(), z.null()]).exactOptional(),
  imageUrl: z.union([z.string(), z.null()]).exactOptional(),
})

export type UserInput = z.infer<typeof UserInputSchema>

export const UserInvitationInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  email: z.string(),
  status: z.enum(['PENDING', 'ACCEPTED']),
  type: z.enum(['PLATFORM', 'PROJECT']),
  platformId: z.string(),
  platformRole: z.union([z.enum(['ADMIN', 'MEMBER', 'OPERATOR']), z.null()]).exactOptional(),
  projectId: z.union([z.string(), z.null()]).exactOptional(),
  projectRoleId: z.union([z.string(), z.null()]).exactOptional(),
  projectRole: z
    .union([
      z.object({
        id: z.string(),
        created: z.string(),
        updated: z.string(),
        name: z.string(),
        permissions: z.array(z.string()),
        platformId: z.union([z.string(), z.null()]).exactOptional(),
        type: z.string(),
        userCount: z.number().exactOptional(),
      }),
      z.null(),
    ])
    .exactOptional(),
})

export type UserInvitationInput = z.infer<typeof UserInvitationInputSchema>

export const ProjectMemberInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
  userId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
  projectId: z.string(),
  projectRoleId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
})

export type ProjectMemberInput = z.infer<typeof ProjectMemberInputSchema>

export const ProjectInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  ownerId: z.string(),
  displayName: z.string(),
  platformId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
  maxConcurrentJobs: z.union([z.number(), z.null()]).exactOptional(),
  type: z.enum(['TEAM', 'PERSONAL']),
  icon: z.object({
    color: z.enum([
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
  externalId: z.union([z.string(), z.null()]).exactOptional(),
  releasesEnabled: z.boolean(),
  metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
  poolId: z.union([z.string().regex(/^[0-9a-zA-Z]{21}$/), z.null()]).exactOptional(),
  plan: z.object({
    id: z.string(),
    created: z.string(),
    updated: z.string(),
    projectId: z.string(),
    locked: z.boolean().default(false).exactOptional(),
    name: z.string(),
    piecesFilterType: z.enum(['NONE', 'ALLOWED']),
    pieces: z.array(z.string()),
  }),
  analytics: z.object({
    totalUsers: z.number(),
    activeUsers: z.number(),
    totalFlows: z.number(),
    activeFlows: z.number(),
  }),
})

export type ProjectInput = z.infer<typeof ProjectInputSchema>

export const FlowInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  projectId: z.string(),
  externalId: z.string(),
  ownerId: z.union([z.string(), z.null()]).exactOptional(),
  folderId: z.union([z.string(), z.null()]).exactOptional(),
  status: z.enum(['ENABLED', 'DISABLED']),
  publishedVersionId: z.union([z.string(), z.null()]).exactOptional(),
  metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
  operationStatus: z.enum(['NONE', 'DELETING', 'ENABLING', 'DISABLING']),
  timeSavedPerRun: z.union([z.number(), z.null()]).exactOptional(),
  templateId: z.union([z.string(), z.null()]).exactOptional(),
})

export type FlowInput = z.infer<typeof FlowInputSchema>

export const FlowRunInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  projectId: z.string(),
  flowId: z.string(),
  parentRunId: z.string().exactOptional(),
  failParentOnFailure: z.boolean(),
  triggeredBy: z.string().exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  flowVersionId: z.string(),
  flowVersion: z.object({ displayName: z.string().exactOptional() }).exactOptional(),
  logsFileId: z.union([z.string(), z.null()]).exactOptional(),
  status: z.enum([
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
  startTime: z.union([z.string(), z.null()]).exactOptional(),
  finishTime: z.union([z.string(), z.null()]).exactOptional(),
  environment: z.enum(['PRODUCTION', 'TESTING']),
  steps: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
  failedStep: z.object({ name: z.string(), displayName: z.string() }).exactOptional(),
  stepNameToTest: z.string().exactOptional(),
  archivedAt: z.union([z.string(), z.null()]).exactOptional(),
  stepsCount: z.number().exactOptional(),
})

export type FlowRunInput = z.infer<typeof FlowRunInputSchema>

export const AppConnectionInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  externalId: z.string(),
  displayName: z.string(),
  type: z.enum([
    'OAUTH2',
    'PLATFORM_OAUTH2',
    'CLOUD_OAUTH2',
    'SECRET_TEXT',
    'BASIC_AUTH',
    'CUSTOM_AUTH',
    'NO_AUTH',
  ]),
  pieceName: z.string(),
  projectIds: z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)),
  platformId: z.union([z.string(), z.null()]).exactOptional(),
  scope: z.enum(['PROJECT', 'PLATFORM']),
  status: z.enum(['ACTIVE', 'MISSING', 'ERROR']),
  ownerId: z.union([z.string(), z.null()]).exactOptional(),
  owner: z.union([UserInputSchema, z.null()]).exactOptional(),
  metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
  flowIds: z.union([z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)), z.null()]).exactOptional(),
  pieceVersion: z.string(),
  preSelectForNewProjects: z.boolean(),
  usingSecretManager: z.boolean(),
})

export type AppConnectionInput = z.infer<typeof AppConnectionInputSchema>

export const PieceInputSchema = z.object({
  id: z.string().exactOptional(),
  name: z.string(),
  displayName: z.string(),
  logoUrl: z.string(),
  description: z.string(),
  authors: z.array(z.string()),
  platformId: z.string().exactOptional(),
  directoryPath: z.string().exactOptional(),
  auth: z
    .union([
      z.union([
        z.object({
          displayName: z.string(),
          description: z.string().exactOptional(),
          username: z.object({ displayName: z.string(), description: z.string().exactOptional() }),
          password: z.object({ displayName: z.string(), description: z.string().exactOptional() }),
          type: z.literal('BASIC_AUTH'),
          required: z.boolean(),
          defaultValue: z.any().exactOptional(),
        }),
        z.object({
          displayName: z.string(),
          description: z.string().exactOptional(),
          props: z.record(
            z.string(),
            z.union([
              z.object({
                displayName: z.string(),
                description: z.string().exactOptional(),
                type: z.literal('SHORT_TEXT'),
                required: z.boolean(),
                defaultValue: z.any().exactOptional(),
              }),
              z.object({
                displayName: z.string(),
                description: z.string().exactOptional(),
                type: z.literal('LONG_TEXT'),
                required: z.boolean(),
                defaultValue: z.any().exactOptional(),
              }),
              z.object({
                displayName: z.string(),
                description: z.string().exactOptional(),
                type: z.literal('NUMBER'),
                required: z.boolean(),
                defaultValue: z.any().exactOptional(),
              }),
              z.object({
                displayName: z.string(),
                description: z.string().exactOptional(),
                type: z.literal('CHECKBOX'),
                required: z.boolean(),
                defaultValue: z.any().exactOptional(),
              }),
              z.object({
                displayName: z.string(),
                description: z.string().exactOptional(),
                options: z.object({
                  disabled: z.boolean().exactOptional(),
                  placeholder: z.string().exactOptional(),
                  options: z.array(z.object({ label: z.string(), value: z.any() })),
                }),
                type: z.literal('STATIC_DROPDOWN'),
                required: z.boolean(),
                defaultValue: z.any().exactOptional(),
              }),
            ]),
          ),
          type: z.literal('CUSTOM_AUTH'),
          required: z.boolean(),
          defaultValue: z.any().exactOptional(),
        }),
        z.object({
          displayName: z.string(),
          description: z.string().exactOptional(),
          props: z
            .record(
              z.string(),
              z.union([
                z.object({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('SHORT_TEXT'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.object({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('SECRET_TEXT'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.object({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  options: z.object({
                    disabled: z.boolean().exactOptional(),
                    placeholder: z.string().exactOptional(),
                    options: z.array(z.object({ label: z.string(), value: z.any() })),
                  }),
                  type: z.literal('STATIC_DROPDOWN'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
              ]),
            )
            .exactOptional(),
          authUrl: z.string(),
          tokenUrl: z.string(),
          scope: z.array(z.string()),
          prompt: z
            .union([z.literal('none'), z.literal('consent'), z.literal('login'), z.literal('omit')])
            .exactOptional(),
          pkce: z.boolean().exactOptional(),
          pkceMethod: z.union([z.literal('plain'), z.literal('S256')]).exactOptional(),
          authorizationMethod: z.enum(['HEADER', 'BODY']).exactOptional(),
          grantType: z
            .union([
              z.enum(['authorization_code', 'client_credentials']),
              z.literal('both_client_credentials_and_authorization_code'),
            ])
            .exactOptional(),
          extra: z.record(z.string(), z.string()).exactOptional(),
          type: z.literal('OAUTH2'),
          required: z.boolean(),
          defaultValue: z.any().exactOptional(),
        }),
        z.object({
          displayName: z.string(),
          description: z.string().exactOptional(),
          type: z.literal('SECRET_TEXT'),
          required: z.boolean(),
          defaultValue: z.any().exactOptional(),
        }),
      ]),
      z.array(
        z.union([
          z.object({
            displayName: z.string(),
            description: z.string().exactOptional(),
            username: z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
            }),
            password: z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
            }),
            type: z.literal('BASIC_AUTH'),
            required: z.boolean(),
            defaultValue: z.any().exactOptional(),
          }),
          z.object({
            displayName: z.string(),
            description: z.string().exactOptional(),
            props: z.record(
              z.string(),
              z.union([
                z.object({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('SHORT_TEXT'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.object({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('LONG_TEXT'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.object({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('NUMBER'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.object({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('CHECKBOX'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.object({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  options: z.object({
                    disabled: z.boolean().exactOptional(),
                    placeholder: z.string().exactOptional(),
                    options: z.array(z.object({ label: z.string(), value: z.any() })),
                  }),
                  type: z.literal('STATIC_DROPDOWN'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
              ]),
            ),
            type: z.literal('CUSTOM_AUTH'),
            required: z.boolean(),
            defaultValue: z.any().exactOptional(),
          }),
          z.object({
            displayName: z.string(),
            description: z.string().exactOptional(),
            props: z
              .record(
                z.string(),
                z.union([
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SHORT_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SECRET_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.object({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.object({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                ]),
              )
              .exactOptional(),
            authUrl: z.string(),
            tokenUrl: z.string(),
            scope: z.array(z.string()),
            prompt: z
              .union([
                z.literal('none'),
                z.literal('consent'),
                z.literal('login'),
                z.literal('omit'),
              ])
              .exactOptional(),
            pkce: z.boolean().exactOptional(),
            pkceMethod: z.union([z.literal('plain'), z.literal('S256')]).exactOptional(),
            authorizationMethod: z.enum(['HEADER', 'BODY']).exactOptional(),
            grantType: z
              .union([
                z.enum(['authorization_code', 'client_credentials']),
                z.literal('both_client_credentials_and_authorization_code'),
              ])
              .exactOptional(),
            extra: z.record(z.string(), z.string()).exactOptional(),
            type: z.literal('OAUTH2'),
            required: z.boolean(),
            defaultValue: z.any().exactOptional(),
          }),
          z.object({
            displayName: z.string(),
            description: z.string().exactOptional(),
            type: z.literal('SECRET_TEXT'),
            required: z.boolean(),
            defaultValue: z.any().exactOptional(),
          }),
        ]),
      ),
    ])
    .exactOptional(),
  version: z.string(),
  categories: z
    .array(
      z.enum([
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
    )
    .exactOptional(),
  minimumSupportedRelease: z.string().exactOptional(),
  maximumSupportedRelease: z.string().exactOptional(),
  i18n: z.record(z.string(), z.record(z.string(), z.string())).exactOptional(),
  actions: z.record(
    z.string(),
    z.object({
      name: z.string(),
      displayName: z.string(),
      description: z.string(),
      props: z.record(
        z.string(),
        z.union([
          z.union([
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('SHORT_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('LONG_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('MARKDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('CHECKBOX'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              options: z.object({
                disabled: z.boolean().exactOptional(),
                placeholder: z.string().exactOptional(),
                options: z.array(z.object({ label: z.string(), value: z.any() })),
              }),
              type: z.literal('STATIC_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              options: z.object({
                disabled: z.boolean().exactOptional(),
                placeholder: z.string().exactOptional(),
                options: z.array(z.object({ label: z.string(), value: z.any() })),
              }),
              type: z.literal('STATIC_MULTI_SELECT_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
              refreshers: z.array(z.string()),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('MULTI_SELECT_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
              refreshers: z.array(z.string()),
            }),
            z.object({
              refreshers: z.array(z.string()),
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DYNAMIC'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('NUMBER'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              properties: z.record(
                z.string(),
                z.union([
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SHORT_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('LONG_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.object({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.object({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('MULTI_SELECT_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                    refreshers: z.array(z.string()),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.object({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.object({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('CHECKBOX'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('NUMBER'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('FILE'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('DATE_TIME'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                ]),
              ),
              type: z.literal('ARRAY'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('OBJECT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('JSON'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DATE_TIME'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('FILE'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('COLOR'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
          ]),
          z.union([
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              username: z.object({
                displayName: z.string(),
                description: z.string().exactOptional(),
              }),
              password: z.object({
                displayName: z.string(),
                description: z.string().exactOptional(),
              }),
              type: z.literal('BASIC_AUTH'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              props: z.record(
                z.string(),
                z.union([
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SHORT_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('LONG_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('NUMBER'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('CHECKBOX'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.object({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.object({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                ]),
              ),
              type: z.literal('CUSTOM_AUTH'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              props: z
                .record(
                  z.string(),
                  z.union([
                    z.object({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      type: z.literal('SHORT_TEXT'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                    z.object({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      type: z.literal('SECRET_TEXT'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                    z.object({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      options: z.object({
                        disabled: z.boolean().exactOptional(),
                        placeholder: z.string().exactOptional(),
                        options: z.array(z.object({ label: z.string(), value: z.any() })),
                      }),
                      type: z.literal('STATIC_DROPDOWN'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                  ]),
                )
                .exactOptional(),
              authUrl: z.string(),
              tokenUrl: z.string(),
              scope: z.array(z.string()),
              prompt: z
                .union([
                  z.literal('none'),
                  z.literal('consent'),
                  z.literal('login'),
                  z.literal('omit'),
                ])
                .exactOptional(),
              pkce: z.boolean().exactOptional(),
              pkceMethod: z.union([z.literal('plain'), z.literal('S256')]).exactOptional(),
              authorizationMethod: z.enum(['HEADER', 'BODY']).exactOptional(),
              grantType: z
                .union([
                  z.enum(['authorization_code', 'client_credentials']),
                  z.literal('both_client_credentials_and_authorization_code'),
                ])
                .exactOptional(),
              extra: z.record(z.string(), z.string()).exactOptional(),
              type: z.literal('OAUTH2'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('SECRET_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
          ]),
        ]),
      ),
      requireAuth: z.boolean(),
      errorHandlingOptions: z
        .object({
          retryOnFailure: z.object({
            defaultValue: z.boolean().exactOptional(),
            hide: z.boolean().exactOptional(),
          }),
          continueOnFailure: z.object({
            defaultValue: z.boolean().exactOptional(),
            hide: z.boolean().exactOptional(),
          }),
        })
        .exactOptional(),
    }),
  ),
  triggers: z.record(
    z.string(),
    z.object({
      name: z.string(),
      displayName: z.string(),
      description: z.string(),
      props: z.record(
        z.string(),
        z.union([
          z.union([
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('SHORT_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('LONG_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('MARKDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('CHECKBOX'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              options: z.object({
                disabled: z.boolean().exactOptional(),
                placeholder: z.string().exactOptional(),
                options: z.array(z.object({ label: z.string(), value: z.any() })),
              }),
              type: z.literal('STATIC_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              options: z.object({
                disabled: z.boolean().exactOptional(),
                placeholder: z.string().exactOptional(),
                options: z.array(z.object({ label: z.string(), value: z.any() })),
              }),
              type: z.literal('STATIC_MULTI_SELECT_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
              refreshers: z.array(z.string()),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('MULTI_SELECT_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
              refreshers: z.array(z.string()),
            }),
            z.object({
              refreshers: z.array(z.string()),
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DYNAMIC'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('NUMBER'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              properties: z.record(
                z.string(),
                z.union([
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SHORT_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('LONG_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.object({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.object({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('MULTI_SELECT_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                    refreshers: z.array(z.string()),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.object({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.object({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('CHECKBOX'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('NUMBER'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('FILE'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('DATE_TIME'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                ]),
              ),
              type: z.literal('ARRAY'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('OBJECT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('JSON'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DATE_TIME'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('FILE'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('COLOR'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
          ]),
          z.union([
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              username: z.object({
                displayName: z.string(),
                description: z.string().exactOptional(),
              }),
              password: z.object({
                displayName: z.string(),
                description: z.string().exactOptional(),
              }),
              type: z.literal('BASIC_AUTH'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              props: z.record(
                z.string(),
                z.union([
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SHORT_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('LONG_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('NUMBER'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('CHECKBOX'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.object({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.object({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.object({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                ]),
              ),
              type: z.literal('CUSTOM_AUTH'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              props: z
                .record(
                  z.string(),
                  z.union([
                    z.object({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      type: z.literal('SHORT_TEXT'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                    z.object({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      type: z.literal('SECRET_TEXT'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                    z.object({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      options: z.object({
                        disabled: z.boolean().exactOptional(),
                        placeholder: z.string().exactOptional(),
                        options: z.array(z.object({ label: z.string(), value: z.any() })),
                      }),
                      type: z.literal('STATIC_DROPDOWN'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                  ]),
                )
                .exactOptional(),
              authUrl: z.string(),
              tokenUrl: z.string(),
              scope: z.array(z.string()),
              prompt: z
                .union([
                  z.literal('none'),
                  z.literal('consent'),
                  z.literal('login'),
                  z.literal('omit'),
                ])
                .exactOptional(),
              pkce: z.boolean().exactOptional(),
              pkceMethod: z.union([z.literal('plain'), z.literal('S256')]).exactOptional(),
              authorizationMethod: z.enum(['HEADER', 'BODY']).exactOptional(),
              grantType: z
                .union([
                  z.enum(['authorization_code', 'client_credentials']),
                  z.literal('both_client_credentials_and_authorization_code'),
                ])
                .exactOptional(),
              extra: z.record(z.string(), z.string()).exactOptional(),
              type: z.literal('OAUTH2'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.object({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('SECRET_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
          ]),
        ]),
      ),
      errorHandlingOptions: z
        .object({
          retryOnFailure: z.object({
            defaultValue: z.boolean().exactOptional(),
            hide: z.boolean().exactOptional(),
          }),
          continueOnFailure: z.object({
            defaultValue: z.boolean().exactOptional(),
            hide: z.boolean().exactOptional(),
          }),
        })
        .exactOptional(),
      type: z.enum(['POLLING', 'WEBHOOK', 'APP_WEBHOOK', 'MANUAL']),
      sampleData: z.any(),
      handshakeConfiguration: z.any().exactOptional(),
      renewConfiguration: z
        .union([
          z.object({ strategy: z.literal('CRON'), cronExpression: z.string() }),
          z.object({ strategy: z.literal('NONE') }),
        ])
        .exactOptional(),
      testStrategy: z.enum(['SIMULATION', 'TEST_FUNCTION']),
    }),
  ),
})

export type PieceInput = z.infer<typeof PieceInputSchema>

export const GitRepoInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  remoteUrl: z.string(),
  branch: z.string(),
  branchType: z.enum(['PRODUCTION', 'DEVELOPMENT']),
  projectId: z.string(),
  slug: z.string(),
})

export type GitRepoInput = z.infer<typeof GitRepoInputSchema>

export const ProjectReleaseInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  projectId: z.string(),
  name: z.string(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  importedBy: z.union([z.string(), z.null()]).exactOptional(),
  fileId: z.string(),
  type: z.enum(['GIT', 'PROJECT', 'ROLLBACK']),
  importedByUser: UserInputSchema.exactOptional(),
})

export type ProjectReleaseInput = z.infer<typeof ProjectReleaseInputSchema>

export const EmbeddingInputSchema = z.object({
  allowedEmbedOrigins: z.array(z.url().max(300)).min(1).max(50),
})

export type EmbeddingInput = z.infer<typeof EmbeddingInputSchema>

export const FlowCreatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.created'),
  data: z.strictObject({
    flow: z.strictObject({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z
      .strictObject({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowCreated = z.infer<typeof FlowCreatedSchema>

export const FlowUpdatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.updated'),
  data: z.strictObject({
    flow: z.strictObject({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    flowVersion: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      flowId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    request: z.xor([
      z
        .strictObject({
          type: z.literal('MOVE_ACTION'),
          request: z.strictObject({
            name: z.string(),
            newParentStep: z.string(),
            stepLocationRelativeToNewParent: z
              .enum([
                'AFTER',
                'INSIDE_LOOP',
                'INSIDE_BATCH',
                'INSIDE_BRANCH',
                'INSIDE_ON_SUCCESS_BRANCH',
                'INSIDE_ON_FAILURE_BRANCH',
              ])
              .exactOptional(),
            branchIndex: z.number().exactOptional(),
          }),
        })
        .meta({ description: 'Move Action' }),
      z
        .strictObject({
          type: z.literal('CHANGE_STATUS'),
          request: z.strictObject({ status: z.enum(['ENABLED', 'DISABLED']) }),
        })
        .meta({ description: 'Change Status' }),
      z
        .strictObject({
          type: z.literal('LOCK_AND_PUBLISH'),
          request: z.strictObject({ status: z.enum(['ENABLED', 'DISABLED']).exactOptional() }),
        })
        .meta({ description: 'Lock and Publish' }),
      z
        .strictObject({
          type: z.literal('USE_AS_DRAFT'),
          request: z.strictObject({ versionId: z.string() }),
        })
        .meta({ description: 'Copy as Draft' }),
      z
        .strictObject({ type: z.literal('LOCK_FLOW'), request: z.strictObject({}) })
        .meta({ description: 'Lock Flow' }),
      z
        .strictObject({
          type: z.literal('IMPORT_FLOW'),
          request: z.strictObject({
            displayName: z.string(),
            trigger: z.union([
              z.strictObject({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                nextAction: z.any().exactOptional(),
                lastUpdatedDate: z.string(),
                type: z.literal('PIECE_TRIGGER'),
                settings: z.strictObject({
                  sampleData: z
                    .strictObject({
                      sampleDataFileId: z.string().exactOptional(),
                      sampleDataInputFileId: z.string().exactOptional(),
                      lastTestDate: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  propertySettings: z.record(
                    z.string(),
                    z.strictObject({
                      type: z.enum(['MANUAL', 'DYNAMIC']),
                      schema: z.any().exactOptional(),
                    }),
                  ),
                  customLogoUrl: z.string().exactOptional(),
                  pieceName: z.string(),
                  pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                  triggerName: z.string().exactOptional(),
                  input: z.record(z.string(), z.any()),
                }),
              }),
              z.strictObject({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                nextAction: z.any().exactOptional(),
                lastUpdatedDate: z.string(),
                type: z.literal('EMPTY'),
                settings: z.any(),
              }),
            ]),
            schemaVersion: z.union([z.string(), z.null()]).exactOptional(),
            notes: z
              .union([
                z.array(
                  z.strictObject({
                    id: z.string(),
                    content: z.string(),
                    ownerId: z.union([z.string(), z.null()]).exactOptional(),
                    color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                    position: z.strictObject({ x: z.number(), y: z.number() }),
                    size: z.strictObject({ width: z.number(), height: z.number() }),
                    createdAt: z.string(),
                    updatedAt: z.string(),
                  }),
                ),
                z.null(),
              ])
              .exactOptional(),
          }),
        })
        .meta({ description: 'Import Flow' }),
      z
        .strictObject({
          type: z.literal('CHANGE_NAME'),
          request: z.strictObject({ displayName: z.string() }),
        })
        .meta({ description: 'Change Name' }),
      z
        .strictObject({
          type: z.literal('DELETE_ACTION'),
          request: z.strictObject({ names: z.array(z.string()) }),
        })
        .meta({ description: 'Delete Action' }),
      z
        .strictObject({
          type: z.literal('UPDATE_ACTION'),
          request: z.union([
            z.intersection(
              z.strictObject({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('CODE'),
              }),
              z.strictObject({
                settings: z.strictObject({
                  customLogoUrl: z.string().exactOptional(),
                  sourceCode: z.strictObject({ packageJson: z.string(), code: z.string() }),
                  input: z.record(z.string(), z.any()),
                  errorHandlingOptions: z
                    .strictObject({
                      continueOnFailure: z
                        .strictObject({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                      retryOnFailure: z
                        .strictObject({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  useDeno: z.boolean().exactOptional(),
                }),
              }),
            ),
            z.intersection(
              z.strictObject({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('LOOP_ON_ITEMS'),
              }),
              z.strictObject({
                settings: z.strictObject({
                  customLogoUrl: z.string().exactOptional(),
                  items: z.string(),
                }),
              }),
            ),
            z.intersection(
              z.strictObject({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('PROCESS_IN_BATCHES'),
              }),
              z.strictObject({
                settings: z.strictObject({
                  customLogoUrl: z.string().exactOptional(),
                  items: z.string(),
                  batchSize: z.number().default(10),
                  timeoutSeconds: z.number().exactOptional(),
                  errorHandlingOptions: z
                    .strictObject({
                      continueOnFailure: z
                        .strictObject({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                      retryOnFailure: z
                        .strictObject({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              }),
            ),
            z.intersection(
              z.strictObject({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('PIECE'),
              }),
              z.strictObject({
                settings: z.strictObject({
                  customLogoUrl: z.string().exactOptional(),
                  propertySettings: z.record(
                    z.string(),
                    z.strictObject({
                      type: z.enum(['MANUAL', 'DYNAMIC']),
                      schema: z.any().exactOptional(),
                    }),
                  ),
                  pieceName: z.string(),
                  pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                  actionName: z.string().exactOptional(),
                  input: z.record(z.string(), z.any()),
                  errorHandlingOptions: z
                    .strictObject({
                      continueOnFailure: z
                        .strictObject({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                      retryOnFailure: z
                        .strictObject({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              }),
            ),
            z.intersection(
              z.strictObject({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('ROUTER'),
              }),
              z.strictObject({
                settings: z.strictObject({
                  customLogoUrl: z.string().exactOptional(),
                  branches: z.array(
                    z.union([
                      z.strictObject({
                        conditions: z.array(
                          z.array(
                            z.union([
                              z.strictObject({
                                firstValue: z.string(),
                                secondValue: z.string(),
                                caseSensitive: z.boolean().exactOptional(),
                                operator: z
                                  .union([
                                    z.literal('TEXT_CONTAINS'),
                                    z.literal('TEXT_DOES_NOT_CONTAIN'),
                                    z.literal('TEXT_EXACTLY_MATCHES'),
                                    z.literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                    z.literal('TEXT_START_WITH'),
                                    z.literal('TEXT_DOES_NOT_START_WITH'),
                                    z.literal('TEXT_ENDS_WITH'),
                                    z.literal('TEXT_DOES_NOT_END_WITH'),
                                    z.literal('LIST_CONTAINS'),
                                    z.literal('LIST_DOES_NOT_CONTAIN'),
                                  ])
                                  .exactOptional(),
                              }),
                              z.strictObject({
                                firstValue: z.string(),
                                secondValue: z.string(),
                                operator: z
                                  .union([
                                    z.literal('NUMBER_IS_GREATER_THAN'),
                                    z.literal('NUMBER_IS_LESS_THAN'),
                                    z.literal('NUMBER_IS_EQUAL_TO'),
                                  ])
                                  .exactOptional(),
                              }),
                              z.strictObject({
                                firstValue: z.string(),
                                secondValue: z.string(),
                                operator: z
                                  .union([
                                    z.literal('DATE_IS_BEFORE'),
                                    z.literal('DATE_IS_EQUAL'),
                                    z.literal('DATE_IS_AFTER'),
                                  ])
                                  .exactOptional(),
                              }),
                              z.strictObject({
                                firstValue: z.string(),
                                operator: z
                                  .union([
                                    z.literal('EXISTS'),
                                    z.literal('DOES_NOT_EXIST'),
                                    z.literal('BOOLEAN_IS_TRUE'),
                                    z.literal('BOOLEAN_IS_FALSE'),
                                    z.literal('LIST_IS_EMPTY'),
                                    z.literal('LIST_IS_NOT_EMPTY'),
                                  ])
                                  .exactOptional(),
                              }),
                            ]),
                          ),
                        ),
                        branchType: z.literal('CONDITION'),
                        branchName: z.string(),
                      }),
                      z.strictObject({ branchType: z.literal('FALLBACK'), branchName: z.string() }),
                    ]),
                  ),
                  executionType: z.enum(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
                }),
              }),
            ),
            z.intersection(
              z.strictObject({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('AI_ROUTER'),
              }),
              z.strictObject({
                settings: z.strictObject({
                  customLogoUrl: z.string().exactOptional(),
                  text: z.string(),
                  question: z.string(),
                  branches: z.array(
                    z.union([
                      z.strictObject({
                        branchType: z.literal('CONDITION'),
                        branchName: z.string(),
                        description: z.string().exactOptional(),
                      }),
                      z.strictObject({
                        branchType: z.literal('FALLBACK'),
                        branchName: z.string(),
                        description: z.string().exactOptional(),
                      }),
                    ]),
                  ),
                  matchMode: z.enum(['BEST_MATCH', 'ALL_MATCHES']).exactOptional(),
                  minConfidence: z.number().min(0).max(1).exactOptional(),
                  model: z.string().exactOptional(),
                }),
              }),
            ),
          ]),
        })
        .meta({ description: 'Update Action' }),
      z
        .strictObject({
          type: z.literal('ADD_ACTION'),
          request: z.strictObject({
            parentStep: z.string(),
            stepLocationRelativeToParent: z
              .enum([
                'AFTER',
                'INSIDE_LOOP',
                'INSIDE_BATCH',
                'INSIDE_BRANCH',
                'INSIDE_ON_SUCCESS_BRANCH',
                'INSIDE_ON_FAILURE_BRANCH',
              ])
              .exactOptional(),
            branchIndex: z.number().exactOptional(),
            action: z.union([
              z.intersection(
                z.strictObject({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  skip: z.boolean().exactOptional(),
                  type: z.literal('CODE'),
                }),
                z.strictObject({
                  settings: z.strictObject({
                    customLogoUrl: z.string().exactOptional(),
                    sourceCode: z.strictObject({ packageJson: z.string(), code: z.string() }),
                    input: z.record(z.string(), z.any()),
                    errorHandlingOptions: z
                      .strictObject({
                        continueOnFailure: z
                          .strictObject({ value: z.boolean().exactOptional() })
                          .exactOptional(),
                        retryOnFailure: z
                          .strictObject({ value: z.boolean().exactOptional() })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    useDeno: z.boolean().exactOptional(),
                  }),
                }),
              ),
              z.intersection(
                z.strictObject({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  skip: z.boolean().exactOptional(),
                  type: z.literal('LOOP_ON_ITEMS'),
                }),
                z.strictObject({
                  settings: z.strictObject({
                    customLogoUrl: z.string().exactOptional(),
                    items: z.string(),
                  }),
                }),
              ),
              z.intersection(
                z.strictObject({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  skip: z.boolean().exactOptional(),
                  type: z.literal('PROCESS_IN_BATCHES'),
                }),
                z.strictObject({
                  settings: z.strictObject({
                    customLogoUrl: z.string().exactOptional(),
                    items: z.string(),
                    batchSize: z.number().default(10),
                    timeoutSeconds: z.number().exactOptional(),
                    errorHandlingOptions: z
                      .strictObject({
                        continueOnFailure: z
                          .strictObject({ value: z.boolean().exactOptional() })
                          .exactOptional(),
                        retryOnFailure: z
                          .strictObject({ value: z.boolean().exactOptional() })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                }),
              ),
              z.intersection(
                z.strictObject({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  skip: z.boolean().exactOptional(),
                  type: z.literal('PIECE'),
                }),
                z.strictObject({
                  settings: z.strictObject({
                    customLogoUrl: z.string().exactOptional(),
                    propertySettings: z.record(
                      z.string(),
                      z.strictObject({
                        type: z.enum(['MANUAL', 'DYNAMIC']),
                        schema: z.any().exactOptional(),
                      }),
                    ),
                    pieceName: z.string(),
                    pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                    actionName: z.string().exactOptional(),
                    input: z.record(z.string(), z.any()),
                    errorHandlingOptions: z
                      .strictObject({
                        continueOnFailure: z
                          .strictObject({ value: z.boolean().exactOptional() })
                          .exactOptional(),
                        retryOnFailure: z
                          .strictObject({ value: z.boolean().exactOptional() })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                }),
              ),
              z.intersection(
                z.strictObject({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  skip: z.boolean().exactOptional(),
                  type: z.literal('ROUTER'),
                }),
                z.strictObject({
                  settings: z.strictObject({
                    customLogoUrl: z.string().exactOptional(),
                    branches: z.array(
                      z.union([
                        z.strictObject({
                          conditions: z.array(
                            z.array(
                              z.union([
                                z.strictObject({
                                  firstValue: z.string(),
                                  secondValue: z.string(),
                                  caseSensitive: z.boolean().exactOptional(),
                                  operator: z
                                    .union([
                                      z.literal('TEXT_CONTAINS'),
                                      z.literal('TEXT_DOES_NOT_CONTAIN'),
                                      z.literal('TEXT_EXACTLY_MATCHES'),
                                      z.literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                      z.literal('TEXT_START_WITH'),
                                      z.literal('TEXT_DOES_NOT_START_WITH'),
                                      z.literal('TEXT_ENDS_WITH'),
                                      z.literal('TEXT_DOES_NOT_END_WITH'),
                                      z.literal('LIST_CONTAINS'),
                                      z.literal('LIST_DOES_NOT_CONTAIN'),
                                    ])
                                    .exactOptional(),
                                }),
                                z.strictObject({
                                  firstValue: z.string(),
                                  secondValue: z.string(),
                                  operator: z
                                    .union([
                                      z.literal('NUMBER_IS_GREATER_THAN'),
                                      z.literal('NUMBER_IS_LESS_THAN'),
                                      z.literal('NUMBER_IS_EQUAL_TO'),
                                    ])
                                    .exactOptional(),
                                }),
                                z.strictObject({
                                  firstValue: z.string(),
                                  secondValue: z.string(),
                                  operator: z
                                    .union([
                                      z.literal('DATE_IS_BEFORE'),
                                      z.literal('DATE_IS_EQUAL'),
                                      z.literal('DATE_IS_AFTER'),
                                    ])
                                    .exactOptional(),
                                }),
                                z.strictObject({
                                  firstValue: z.string(),
                                  operator: z
                                    .union([
                                      z.literal('EXISTS'),
                                      z.literal('DOES_NOT_EXIST'),
                                      z.literal('BOOLEAN_IS_TRUE'),
                                      z.literal('BOOLEAN_IS_FALSE'),
                                      z.literal('LIST_IS_EMPTY'),
                                      z.literal('LIST_IS_NOT_EMPTY'),
                                    ])
                                    .exactOptional(),
                                }),
                              ]),
                            ),
                          ),
                          branchType: z.literal('CONDITION'),
                          branchName: z.string(),
                        }),
                        z.strictObject({
                          branchType: z.literal('FALLBACK'),
                          branchName: z.string(),
                        }),
                      ]),
                    ),
                    executionType: z.enum(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
                  }),
                }),
              ),
              z.intersection(
                z.strictObject({
                  name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                  valid: z.boolean(),
                  displayName: z.string(),
                  skip: z.boolean().exactOptional(),
                  type: z.literal('AI_ROUTER'),
                }),
                z.strictObject({
                  settings: z.strictObject({
                    customLogoUrl: z.string().exactOptional(),
                    text: z.string(),
                    question: z.string(),
                    branches: z.array(
                      z.union([
                        z.strictObject({
                          branchType: z.literal('CONDITION'),
                          branchName: z.string(),
                          description: z.string().exactOptional(),
                        }),
                        z.strictObject({
                          branchType: z.literal('FALLBACK'),
                          branchName: z.string(),
                          description: z.string().exactOptional(),
                        }),
                      ]),
                    ),
                    matchMode: z.enum(['BEST_MATCH', 'ALL_MATCHES']).exactOptional(),
                    minConfidence: z.number().min(0).max(1).exactOptional(),
                    model: z.string().exactOptional(),
                  }),
                }),
              ),
            ]),
          }),
        })
        .meta({ description: 'Add Action' }),
      z
        .strictObject({
          type: z.literal('UPDATE_TRIGGER'),
          request: z.union([
            z.strictObject({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              nextAction: z.any().exactOptional(),
              type: z.literal('EMPTY'),
              settings: z.any(),
            }),
            z.intersection(
              z.strictObject({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                nextAction: z.any().exactOptional(),
                type: z.literal('PIECE_TRIGGER'),
              }),
              z.strictObject({
                settings: z.strictObject({
                  propertySettings: z.record(
                    z.string(),
                    z.strictObject({
                      type: z.enum(['MANUAL', 'DYNAMIC']),
                      schema: z.any().exactOptional(),
                    }),
                  ),
                  customLogoUrl: z.string().exactOptional(),
                  pieceName: z.string(),
                  pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                  triggerName: z.string().exactOptional(),
                  input: z.record(z.string(), z.any()),
                }),
              }),
            ),
          ]),
        })
        .meta({ description: 'Update Trigger' }),
      z
        .strictObject({
          type: z.literal('CHANGE_FOLDER'),
          request: z.strictObject({ folderId: z.union([z.string(), z.null()]).exactOptional() }),
        })
        .meta({ description: 'Change Folder' }),
      z
        .strictObject({
          type: z.literal('DUPLICATE_ACTION'),
          request: z.strictObject({ stepName: z.string() }),
        })
        .meta({ description: 'Duplicate Action' }),
      z
        .strictObject({
          type: z.literal('DELETE_BRANCH'),
          request: z.strictObject({ branchIndex: z.number(), stepName: z.string() }),
        })
        .meta({ description: 'Delete Branch' }),
      z
        .strictObject({
          type: z.literal('ADD_BRANCH'),
          request: z.strictObject({
            branchIndex: z.number(),
            stepName: z.string(),
            conditions: z
              .array(
                z.array(
                  z.union([
                    z.strictObject({
                      firstValue: z.string(),
                      secondValue: z.string(),
                      caseSensitive: z.boolean().exactOptional(),
                      operator: z
                        .union([
                          z.literal('TEXT_CONTAINS'),
                          z.literal('TEXT_DOES_NOT_CONTAIN'),
                          z.literal('TEXT_EXACTLY_MATCHES'),
                          z.literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                          z.literal('TEXT_START_WITH'),
                          z.literal('TEXT_DOES_NOT_START_WITH'),
                          z.literal('TEXT_ENDS_WITH'),
                          z.literal('TEXT_DOES_NOT_END_WITH'),
                          z.literal('LIST_CONTAINS'),
                          z.literal('LIST_DOES_NOT_CONTAIN'),
                        ])
                        .exactOptional(),
                    }),
                    z.strictObject({
                      firstValue: z.string(),
                      secondValue: z.string(),
                      operator: z
                        .union([
                          z.literal('NUMBER_IS_GREATER_THAN'),
                          z.literal('NUMBER_IS_LESS_THAN'),
                          z.literal('NUMBER_IS_EQUAL_TO'),
                        ])
                        .exactOptional(),
                    }),
                    z.strictObject({
                      firstValue: z.string(),
                      secondValue: z.string(),
                      operator: z
                        .union([
                          z.literal('DATE_IS_BEFORE'),
                          z.literal('DATE_IS_EQUAL'),
                          z.literal('DATE_IS_AFTER'),
                        ])
                        .exactOptional(),
                    }),
                    z.strictObject({
                      firstValue: z.string(),
                      operator: z
                        .union([
                          z.literal('EXISTS'),
                          z.literal('DOES_NOT_EXIST'),
                          z.literal('BOOLEAN_IS_TRUE'),
                          z.literal('BOOLEAN_IS_FALSE'),
                          z.literal('LIST_IS_EMPTY'),
                          z.literal('LIST_IS_NOT_EMPTY'),
                        ])
                        .exactOptional(),
                    }),
                  ]),
                ),
              )
              .exactOptional(),
            description: z.string().exactOptional(),
            branchName: z.string(),
          }),
        })
        .meta({ description: 'Add Branch' }),
      z
        .strictObject({
          type: z.literal('DUPLICATE_BRANCH'),
          request: z.strictObject({ branchIndex: z.number(), stepName: z.string() }),
        })
        .meta({ description: 'Duplicate Branch' }),
      z
        .strictObject({
          type: z.literal('SET_SKIP_ACTION'),
          request: z.strictObject({ names: z.array(z.string()), skip: z.boolean() }),
        })
        .meta({ description: 'Skip Action' }),
      z
        .strictObject({
          type: z.literal('UPDATE_METADATA'),
          request: z.strictObject({
            metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
          }),
        })
        .meta({ description: 'Update Metadata' }),
      z.strictObject({
        type: z.literal('MOVE_BRANCH'),
        request: z.strictObject({
          sourceBranchIndex: z.number(),
          targetBranchIndex: z.number(),
          stepName: z.string(),
        }),
      }),
      z.strictObject({
        type: z.literal('SAVE_SAMPLE_DATA'),
        request: z.strictObject({
          stepName: z.string(),
          payload: z.any(),
          type: z.enum(['INPUT', 'OUTPUT']),
        }),
      }),
      z
        .strictObject({
          type: z.literal('UPDATE_MINUTES_SAVED'),
          request: z.strictObject({
            timeSavedPerRun: z.union([z.number(), z.null()]).exactOptional(),
          }),
        })
        .meta({ description: 'Update Minutes Saved' }),
      z
        .strictObject({
          type: z.literal('UPDATE_OWNER'),
          request: z.strictObject({ ownerId: z.string() }),
        })
        .meta({ description: 'Update Owner' }),
      z
        .strictObject({
          type: z.literal('UPDATE_NOTE'),
          request: z.strictObject({
            id: z.string(),
            content: z.string(),
            ownerId: z.union([z.string(), z.null()]).exactOptional(),
            color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
            position: z.strictObject({ x: z.number(), y: z.number() }),
            size: z.strictObject({ width: z.number(), height: z.number() }),
          }),
        })
        .meta({ description: 'Update Note' }),
      z
        .strictObject({
          type: z.literal('DELETE_NOTE'),
          request: z.strictObject({ id: z.string() }),
        })
        .meta({ description: 'Delete Note' }),
      z
        .strictObject({
          type: z.literal('ADD_NOTE'),
          request: z.strictObject({
            id: z.string(),
            content: z.string(),
            color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
            position: z.strictObject({ x: z.number(), y: z.number() }),
            size: z.strictObject({ width: z.number(), height: z.number() }),
          }),
        })
        .meta({ description: 'Add Note' }),
      z
        .strictObject({
          type: z.literal('UPDATE_SAMPLE_DATA_INFO'),
          request: z.strictObject({
            stepName: z.string(),
            sampleDataSettings: z
              .union([
                z.strictObject({
                  sampleDataFileId: z.string().exactOptional(),
                  sampleDataInputFileId: z.string().exactOptional(),
                }),
                z.null(),
              ])
              .exactOptional(),
          }),
        })
        .meta({ description: 'Update Sample Data Info' }),
    ]),
    reason: z.string().exactOptional(),
    project: z
      .strictObject({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowUpdated = z.infer<typeof FlowUpdatedSchema>

export const FlowDeletedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.deleted'),
  data: z.strictObject({
    flow: z.strictObject({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    flowVersion: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      flowId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z
      .strictObject({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowDeleted = z.infer<typeof FlowDeletedSchema>

export const FlowPublishedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.published'),
  data: z.strictObject({
    flow: z.strictObject({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    flowVersion: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      flowId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z
      .strictObject({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowPublished = z.infer<typeof FlowPublishedSchema>

export const FlowActivatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.activated'),
  data: z.strictObject({
    flow: z.strictObject({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    flowVersion: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      flowId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z
      .strictObject({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowActivated = z.infer<typeof FlowActivatedSchema>

export const FlowDeactivatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.deactivated'),
  data: z.strictObject({
    flow: z.strictObject({
      id: z.string(),
      externalId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    flowVersion: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      flowId: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z
      .strictObject({
        displayName: z.string(),
        externalId: z.union([z.string(), z.null()]).exactOptional(),
      })
      .exactOptional(),
  }),
})

export type FlowDeactivated = z.infer<typeof FlowDeactivatedSchema>

export const ConnectionUpsertedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('connection.upserted'),
  data: z.strictObject({
    connection: z.strictObject({
      displayName: z.string(),
      externalId: z.string(),
      pieceName: z.string(),
      status: z.string(),
      type: z.string(),
      id: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type ConnectionUpserted = z.infer<typeof ConnectionUpsertedSchema>

export const ConnectionDeletedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('connection.deleted'),
  data: z.strictObject({
    connection: z.strictObject({
      displayName: z.string(),
      externalId: z.string(),
      pieceName: z.string(),
      status: z.string(),
      type: z.string(),
      id: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type ConnectionDeleted = z.infer<typeof ConnectionDeletedSchema>

export const FolderCreatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('folder.created'),
  data: z.strictObject({
    folder: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type FolderCreated = z.infer<typeof FolderCreatedSchema>

export const FolderUpdatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('folder.updated'),
  data: z.strictObject({
    folder: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type FolderUpdated = z.infer<typeof FolderUpdatedSchema>

export const FolderDeletedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('folder.deleted'),
  data: z.strictObject({
    folder: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type FolderDeleted = z.infer<typeof FolderDeletedSchema>

export const FlowRunStartedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.run.started'),
  data: z.strictObject({
    flowRun: z.strictObject({
      id: z.string(),
      startTime: z.union([z.string(), z.null()]).exactOptional(),
      finishTime: z.union([z.string(), z.null()]).exactOptional(),
      duration: z.number().exactOptional(),
      triggeredBy: z.string().exactOptional(),
      environment: z.string(),
      flowId: z.string(),
      flowVersionId: z.string(),
      stepNameToTest: z.union([z.string(), z.null()]).exactOptional(),
      flowDisplayName: z.string().exactOptional(),
      status: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type FlowRunStarted = z.infer<typeof FlowRunStartedSchema>

export const FlowRunFinishedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.run.finished'),
  data: z.strictObject({
    flowRun: z.strictObject({
      id: z.string(),
      startTime: z.union([z.string(), z.null()]).exactOptional(),
      finishTime: z.union([z.string(), z.null()]).exactOptional(),
      duration: z.number().exactOptional(),
      triggeredBy: z.string().exactOptional(),
      environment: z.string(),
      flowId: z.string(),
      flowVersionId: z.string(),
      stepNameToTest: z.union([z.string(), z.null()]).exactOptional(),
      flowDisplayName: z.string().exactOptional(),
      status: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type FlowRunFinished = z.infer<typeof FlowRunFinishedSchema>

export const FlowRunRetriedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.run.retried'),
  data: z.strictObject({
    flowRun: z.strictObject({
      id: z.string(),
      startTime: z.union([z.string(), z.null()]).exactOptional(),
      finishTime: z.union([z.string(), z.null()]).exactOptional(),
      duration: z.number().exactOptional(),
      triggeredBy: z.string().exactOptional(),
      environment: z.string(),
      flowId: z.string(),
      flowVersionId: z.string(),
      stepNameToTest: z.union([z.string(), z.null()]).exactOptional(),
      flowDisplayName: z.string().exactOptional(),
      status: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type FlowRunRetried = z.infer<typeof FlowRunRetriedSchema>

export const UserSignedUpSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.signed.up'),
  data: z.strictObject({
    source: z
      .union([z.literal('credentials'), z.literal('sso'), z.literal('managed')])
      .exactOptional(),
    method: z.enum(['EMAIL', 'GOOGLE', 'SAML', 'JWT']).exactOptional(),
    user: z
      .strictObject({
        email: z.string(),
        id: z.string(),
        firstName: z.string(),
        lastName: z.string(),
      })
      .exactOptional(),
  }),
})

export type UserSignedUp = z.infer<typeof UserSignedUpSchema>

export const UserSignedInSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.signed.in'),
  data: z.strictObject({
    user: z
      .strictObject({
        email: z.string(),
        id: z.string(),
        firstName: z.string(),
        lastName: z.string(),
      })
      .exactOptional(),
    method: z.enum(['EMAIL', 'GOOGLE', 'SAML', 'JWT']).exactOptional(),
  }),
})

export type UserSignedIn = z.infer<typeof UserSignedInSchema>

export const UserPasswordResetSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.password.reset'),
  data: z.strictObject({
    user: z
      .strictObject({
        email: z.string(),
        id: z.string(),
        firstName: z.string(),
        lastName: z.string(),
      })
      .exactOptional(),
  }),
})

export type UserPasswordReset = z.infer<typeof UserPasswordResetSchema>

export const UserInvitationSentSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.invitation.sent'),
  data: z.strictObject({
    invitation: z.strictObject({
      id: z.string(),
      email: z.string(),
      type: z.enum(['PLATFORM', 'PROJECT']),
      platformRole: z.union([z.enum(['ADMIN', 'MEMBER', 'OPERATOR']), z.null()]).exactOptional(),
      projectId: z.union([z.string(), z.null()]).exactOptional(),
    }),
    projectRole: z
      .union([z.strictObject({ id: z.string(), name: z.string() }), z.null()])
      .exactOptional(),
  }),
})

export type UserInvitationSent = z.infer<typeof UserInvitationSentSchema>

export const UserInvitationAcceptedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.invitation.accepted'),
  data: z.strictObject({
    invitation: z.strictObject({
      id: z.string(),
      email: z.string(),
      type: z.enum(['PLATFORM', 'PROJECT']),
      platformRole: z.union([z.enum(['ADMIN', 'MEMBER', 'OPERATOR']), z.null()]).exactOptional(),
      projectId: z.union([z.string(), z.null()]).exactOptional(),
    }),
    projectRole: z
      .union([z.strictObject({ id: z.string(), name: z.string() }), z.null()])
      .exactOptional(),
  }),
})

export type UserInvitationAccepted = z.infer<typeof UserInvitationAcceptedSchema>

export const UserInvitationDeletedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.invitation.deleted'),
  data: z.strictObject({
    invitation: z.strictObject({
      id: z.string(),
      email: z.string(),
      type: z.enum(['PLATFORM', 'PROJECT']),
      platformRole: z.union([z.enum(['ADMIN', 'MEMBER', 'OPERATOR']), z.null()]).exactOptional(),
      projectId: z.union([z.string(), z.null()]).exactOptional(),
    }),
    projectRole: z
      .union([z.strictObject({ id: z.string(), name: z.string() }), z.null()])
      .exactOptional(),
  }),
})

export type UserInvitationDeleted = z.infer<typeof UserInvitationDeletedSchema>

export const UserEmailVerifiedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('user.email.verified'),
  data: z.strictObject({
    user: z
      .strictObject({
        email: z.string(),
        id: z.string(),
        firstName: z.string(),
        lastName: z.string(),
      })
      .exactOptional(),
  }),
})

export type UserEmailVerified = z.infer<typeof UserEmailVerifiedSchema>

export const SigningKeyCreatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.union([z.literal('signing.key.created')]),
  data: z.strictObject({
    signingKey: z.strictObject({
      id: z.string(),
      created: z.string(),
      updated: z.string(),
      displayName: z.string(),
    }),
  }),
})

export type SigningKeyCreated = z.infer<typeof SigningKeyCreatedSchema>

export const ProjectRoleCreatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.union([
    z.literal('project.role.created'),
    z.literal('project.role.updated'),
    z.literal('project.role.deleted'),
  ]),
  data: z.strictObject({
    projectRole: z.strictObject({
      id: z.string(),
      created: z.string(),
      updated: z.string(),
      name: z.string(),
      permissions: z.array(z.string()),
      platformId: z.union([z.string(), z.null()]).exactOptional(),
    }),
  }),
})

export type ProjectRoleCreated = z.infer<typeof ProjectRoleCreatedSchema>

export const ProjectReleaseCreatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('project.release.created'),
  data: z.strictObject({
    release: z.strictObject({
      name: z.string(),
      description: z.union([z.string(), z.null()]).exactOptional(),
      type: z.string(),
      projectId: z.string(),
      importedByUser: z
        .strictObject({
          id: z.string(),
          email: z.string(),
          firstName: z.string(),
          status: z.string(),
          externalId: z.union([z.string(), z.null()]).exactOptional(),
          platformId: z.union([z.string(), z.null()]).exactOptional(),
          platformRole: z.string(),
          lastName: z.string(),
          created: z.string(),
          updated: z.string(),
          lastActiveDate: z.union([z.string(), z.null()]).exactOptional(),
          imageUrl: z.union([z.string(), z.null()]).exactOptional(),
        })
        .exactOptional(),
    }),
  }),
})

export type ProjectReleaseCreated = z.infer<typeof ProjectReleaseCreatedSchema>

export const TemplateSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  name: z.string(),
  type: z.enum(['OFFICIAL', 'SHARED', 'CUSTOM']),
  summary: z.string(),
  description: z.string(),
  tags: z.array(
    z.strictObject({
      title: z.string(),
      color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
      icon: z.string().exactOptional(),
    }),
  ),
  blogUrl: z.union([z.string(), z.null()]).exactOptional(),
  metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
  author: z.string(),
  categories: z.array(z.string()),
  pieces: z.array(z.string()),
  platformId: z.union([z.string(), z.null()]).exactOptional(),
  flows: z
    .array(
      z.strictObject({
        displayName: z.string(),
        trigger: z.union([
          z.strictObject({
            name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
            valid: z.boolean(),
            displayName: z.string(),
            nextAction: z.any().exactOptional(),
            lastUpdatedDate: z.string(),
            type: z.literal('PIECE_TRIGGER'),
            settings: z.strictObject({
              sampleData: z
                .strictObject({
                  sampleDataFileId: z.string().exactOptional(),
                  sampleDataInputFileId: z.string().exactOptional(),
                  lastTestDate: z.string().exactOptional(),
                })
                .exactOptional(),
              propertySettings: z.record(
                z.string(),
                z.strictObject({
                  type: z.enum(['MANUAL', 'DYNAMIC']),
                  schema: z.any().exactOptional(),
                }),
              ),
              customLogoUrl: z.string().exactOptional(),
              pieceName: z.string(),
              pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
              triggerName: z.string().exactOptional(),
              input: z.record(z.string(), z.any()),
            }),
          }),
          z.strictObject({
            name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
            valid: z.boolean(),
            displayName: z.string(),
            nextAction: z.any().exactOptional(),
            lastUpdatedDate: z.string(),
            type: z.literal('EMPTY'),
            settings: z.any(),
          }),
        ]),
        valid: z.boolean(),
        schemaVersion: z.union([z.string(), z.null()]).exactOptional(),
        description: z.string().exactOptional(),
        notes: z
          .array(
            z.strictObject({
              id: z.string(),
              content: z.string(),
              ownerId: z.union([z.string(), z.null()]).exactOptional(),
              color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
              position: z.strictObject({ x: z.number(), y: z.number() }),
              size: z.strictObject({ width: z.number(), height: z.number() }),
              createdAt: z.string(),
              updatedAt: z.string(),
            }),
          )
          .exactOptional(),
      }),
    )
    .exactOptional(),
  tables: z
    .array(
      z.strictObject({
        name: z.string(),
        externalId: z.string(),
        fields: z.array(
          z.strictObject({
            name: z.string(),
            type: z.string(),
            data: z
              .union([
                z.strictObject({ options: z.array(z.strictObject({ value: z.string() })) }),
                z.null(),
              ])
              .exactOptional(),
            externalId: z.string(),
          }),
        ),
        status: z.union([z.string(), z.null()]).exactOptional(),
        trigger: z.union([z.string(), z.null()]).exactOptional(),
        data: z
          .union([
            z.strictObject({
              type: z.literal('CSV'),
              rows: z.array(z.array(z.strictObject({ fieldId: z.string(), value: z.string() }))),
            }),
            z.null(),
          ])
          .exactOptional(),
      }),
    )
    .exactOptional(),
  status: z.enum(['PUBLISHED', 'ARCHIVED']),
})

export type Template = z.infer<typeof TemplateSchema>

export const FolderSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  projectId: z.string(),
  displayName: z.string(),
  displayOrder: z.number(),
})

export type Folder = z.infer<typeof FolderSchema>

export const UserInvitationSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  email: z.string(),
  status: z.enum(['PENDING', 'ACCEPTED']),
  type: z.enum(['PLATFORM', 'PROJECT']),
  platformId: z.string(),
  platformRole: z.union([z.enum(['ADMIN', 'MEMBER', 'OPERATOR']), z.null()]).exactOptional(),
  projectId: z.union([z.string(), z.null()]).exactOptional(),
  projectRoleId: z.union([z.string(), z.null()]).exactOptional(),
  projectRole: z
    .union([
      z.strictObject({
        id: z.string(),
        created: z.string(),
        updated: z.string(),
        name: z.string(),
        permissions: z.array(z.string()),
        platformId: z.union([z.string(), z.null()]).exactOptional(),
        type: z.string(),
        userCount: z.number().exactOptional(),
      }),
      z.null(),
    ])
    .exactOptional(),
})

export type UserInvitation = z.infer<typeof UserInvitationSchema>

export const ProjectMemberSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
  userId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
  projectId: z.string(),
  projectRoleId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
})

export type ProjectMember = z.infer<typeof ProjectMemberSchema>

export const ProjectSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  ownerId: z.string(),
  displayName: z.string(),
  platformId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
  maxConcurrentJobs: z.union([z.number(), z.null()]).exactOptional(),
  type: z.enum(['TEAM', 'PERSONAL']),
  icon: z.strictObject({
    color: z.enum([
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
  externalId: z.union([z.string(), z.null()]).exactOptional(),
  releasesEnabled: z.boolean(),
  metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
  poolId: z.union([z.string().regex(/^[0-9a-zA-Z]{21}$/), z.null()]).exactOptional(),
  plan: z.strictObject({
    id: z.string(),
    created: z.string(),
    updated: z.string(),
    projectId: z.string(),
    locked: z.boolean().default(false),
    name: z.string(),
    piecesFilterType: z.enum(['NONE', 'ALLOWED']),
    pieces: z.array(z.string()),
  }),
  analytics: z.strictObject({
    totalUsers: z.number(),
    activeUsers: z.number(),
    totalFlows: z.number(),
    activeFlows: z.number(),
  }),
})

export type Project = z.infer<typeof ProjectSchema>

export const FlowSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  projectId: z.string(),
  externalId: z.string(),
  ownerId: z.union([z.string(), z.null()]).exactOptional(),
  folderId: z.union([z.string(), z.null()]).exactOptional(),
  status: z.enum(['ENABLED', 'DISABLED']),
  publishedVersionId: z.union([z.string(), z.null()]).exactOptional(),
  metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
  operationStatus: z.enum(['NONE', 'DELETING', 'ENABLING', 'DISABLING']),
  timeSavedPerRun: z.union([z.number(), z.null()]).exactOptional(),
  templateId: z.union([z.string(), z.null()]).exactOptional(),
})

export type Flow = z.infer<typeof FlowSchema>

export const FlowRunSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  projectId: z.string(),
  flowId: z.string(),
  parentRunId: z.string().exactOptional(),
  failParentOnFailure: z.boolean(),
  triggeredBy: z.string().exactOptional(),
  tags: z.array(z.string()).exactOptional(),
  flowVersionId: z.string(),
  flowVersion: z.strictObject({ displayName: z.string().exactOptional() }).exactOptional(),
  logsFileId: z.union([z.string(), z.null()]).exactOptional(),
  status: z.enum([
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
  startTime: z.union([z.string(), z.null()]).exactOptional(),
  finishTime: z.union([z.string(), z.null()]).exactOptional(),
  environment: z.enum(['PRODUCTION', 'TESTING']),
  steps: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
  failedStep: z.strictObject({ name: z.string(), displayName: z.string() }).exactOptional(),
  stepNameToTest: z.string().exactOptional(),
  archivedAt: z.union([z.string(), z.null()]).exactOptional(),
  stepsCount: z.number().exactOptional(),
})

export type FlowRun = z.infer<typeof FlowRunSchema>

export const PieceSchema = z.strictObject({
  id: z.string().exactOptional(),
  name: z.string(),
  displayName: z.string(),
  logoUrl: z.string(),
  description: z.string(),
  authors: z.array(z.string()),
  platformId: z.string().exactOptional(),
  directoryPath: z.string().exactOptional(),
  auth: z
    .union([
      z.union([
        z.strictObject({
          displayName: z.string(),
          description: z.string().exactOptional(),
          username: z.strictObject({
            displayName: z.string(),
            description: z.string().exactOptional(),
          }),
          password: z.strictObject({
            displayName: z.string(),
            description: z.string().exactOptional(),
          }),
          type: z.literal('BASIC_AUTH'),
          required: z.boolean(),
          defaultValue: z.any().exactOptional(),
        }),
        z.strictObject({
          displayName: z.string(),
          description: z.string().exactOptional(),
          props: z.record(
            z.string(),
            z.union([
              z.strictObject({
                displayName: z.string(),
                description: z.string().exactOptional(),
                type: z.literal('SHORT_TEXT'),
                required: z.boolean(),
                defaultValue: z.any().exactOptional(),
              }),
              z.strictObject({
                displayName: z.string(),
                description: z.string().exactOptional(),
                type: z.literal('LONG_TEXT'),
                required: z.boolean(),
                defaultValue: z.any().exactOptional(),
              }),
              z.strictObject({
                displayName: z.string(),
                description: z.string().exactOptional(),
                type: z.literal('NUMBER'),
                required: z.boolean(),
                defaultValue: z.any().exactOptional(),
              }),
              z.strictObject({
                displayName: z.string(),
                description: z.string().exactOptional(),
                type: z.literal('CHECKBOX'),
                required: z.boolean(),
                defaultValue: z.any().exactOptional(),
              }),
              z.strictObject({
                displayName: z.string(),
                description: z.string().exactOptional(),
                options: z.strictObject({
                  disabled: z.boolean().exactOptional(),
                  placeholder: z.string().exactOptional(),
                  options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                }),
                type: z.literal('STATIC_DROPDOWN'),
                required: z.boolean(),
                defaultValue: z.any().exactOptional(),
              }),
            ]),
          ),
          type: z.literal('CUSTOM_AUTH'),
          required: z.boolean(),
          defaultValue: z.any().exactOptional(),
        }),
        z.strictObject({
          displayName: z.string(),
          description: z.string().exactOptional(),
          props: z
            .record(
              z.string(),
              z.union([
                z.strictObject({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('SHORT_TEXT'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.strictObject({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('SECRET_TEXT'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.strictObject({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  options: z.strictObject({
                    disabled: z.boolean().exactOptional(),
                    placeholder: z.string().exactOptional(),
                    options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                  }),
                  type: z.literal('STATIC_DROPDOWN'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
              ]),
            )
            .exactOptional(),
          authUrl: z.string(),
          tokenUrl: z.string(),
          scope: z.array(z.string()),
          prompt: z
            .union([z.literal('none'), z.literal('consent'), z.literal('login'), z.literal('omit')])
            .exactOptional(),
          pkce: z.boolean().exactOptional(),
          pkceMethod: z.union([z.literal('plain'), z.literal('S256')]).exactOptional(),
          authorizationMethod: z.enum(['HEADER', 'BODY']).exactOptional(),
          grantType: z
            .union([
              z.enum(['authorization_code', 'client_credentials']),
              z.literal('both_client_credentials_and_authorization_code'),
            ])
            .exactOptional(),
          extra: z.record(z.string(), z.string()).exactOptional(),
          type: z.literal('OAUTH2'),
          required: z.boolean(),
          defaultValue: z.any().exactOptional(),
        }),
        z.strictObject({
          displayName: z.string(),
          description: z.string().exactOptional(),
          type: z.literal('SECRET_TEXT'),
          required: z.boolean(),
          defaultValue: z.any().exactOptional(),
        }),
      ]),
      z.array(
        z.union([
          z.strictObject({
            displayName: z.string(),
            description: z.string().exactOptional(),
            username: z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
            }),
            password: z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
            }),
            type: z.literal('BASIC_AUTH'),
            required: z.boolean(),
            defaultValue: z.any().exactOptional(),
          }),
          z.strictObject({
            displayName: z.string(),
            description: z.string().exactOptional(),
            props: z.record(
              z.string(),
              z.union([
                z.strictObject({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('SHORT_TEXT'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.strictObject({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('LONG_TEXT'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.strictObject({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('NUMBER'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.strictObject({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  type: z.literal('CHECKBOX'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
                z.strictObject({
                  displayName: z.string(),
                  description: z.string().exactOptional(),
                  options: z.strictObject({
                    disabled: z.boolean().exactOptional(),
                    placeholder: z.string().exactOptional(),
                    options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                  }),
                  type: z.literal('STATIC_DROPDOWN'),
                  required: z.boolean(),
                  defaultValue: z.any().exactOptional(),
                }),
              ]),
            ),
            type: z.literal('CUSTOM_AUTH'),
            required: z.boolean(),
            defaultValue: z.any().exactOptional(),
          }),
          z.strictObject({
            displayName: z.string(),
            description: z.string().exactOptional(),
            props: z
              .record(
                z.string(),
                z.union([
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SHORT_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SECRET_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.strictObject({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                ]),
              )
              .exactOptional(),
            authUrl: z.string(),
            tokenUrl: z.string(),
            scope: z.array(z.string()),
            prompt: z
              .union([
                z.literal('none'),
                z.literal('consent'),
                z.literal('login'),
                z.literal('omit'),
              ])
              .exactOptional(),
            pkce: z.boolean().exactOptional(),
            pkceMethod: z.union([z.literal('plain'), z.literal('S256')]).exactOptional(),
            authorizationMethod: z.enum(['HEADER', 'BODY']).exactOptional(),
            grantType: z
              .union([
                z.enum(['authorization_code', 'client_credentials']),
                z.literal('both_client_credentials_and_authorization_code'),
              ])
              .exactOptional(),
            extra: z.record(z.string(), z.string()).exactOptional(),
            type: z.literal('OAUTH2'),
            required: z.boolean(),
            defaultValue: z.any().exactOptional(),
          }),
          z.strictObject({
            displayName: z.string(),
            description: z.string().exactOptional(),
            type: z.literal('SECRET_TEXT'),
            required: z.boolean(),
            defaultValue: z.any().exactOptional(),
          }),
        ]),
      ),
    ])
    .exactOptional(),
  version: z.string(),
  categories: z
    .array(
      z.enum([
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
    )
    .exactOptional(),
  minimumSupportedRelease: z.string().exactOptional(),
  maximumSupportedRelease: z.string().exactOptional(),
  i18n: z.record(z.string(), z.record(z.string(), z.string())).exactOptional(),
  actions: z.record(
    z.string(),
    z.strictObject({
      name: z.string(),
      displayName: z.string(),
      description: z.string(),
      props: z.record(
        z.string(),
        z.union([
          z.union([
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('SHORT_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('LONG_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('MARKDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('CHECKBOX'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              options: z.strictObject({
                disabled: z.boolean().exactOptional(),
                placeholder: z.string().exactOptional(),
                options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
              }),
              type: z.literal('STATIC_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              options: z.strictObject({
                disabled: z.boolean().exactOptional(),
                placeholder: z.string().exactOptional(),
                options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
              }),
              type: z.literal('STATIC_MULTI_SELECT_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
              refreshers: z.array(z.string()),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('MULTI_SELECT_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
              refreshers: z.array(z.string()),
            }),
            z.strictObject({
              refreshers: z.array(z.string()),
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DYNAMIC'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('NUMBER'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              properties: z.record(
                z.string(),
                z.union([
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SHORT_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('LONG_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.strictObject({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('MULTI_SELECT_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                    refreshers: z.array(z.string()),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.strictObject({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('CHECKBOX'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('NUMBER'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('FILE'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('DATE_TIME'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                ]),
              ),
              type: z.literal('ARRAY'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('OBJECT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('JSON'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DATE_TIME'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('FILE'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('COLOR'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
          ]),
          z.union([
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              username: z.strictObject({
                displayName: z.string(),
                description: z.string().exactOptional(),
              }),
              password: z.strictObject({
                displayName: z.string(),
                description: z.string().exactOptional(),
              }),
              type: z.literal('BASIC_AUTH'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              props: z.record(
                z.string(),
                z.union([
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SHORT_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('LONG_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('NUMBER'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('CHECKBOX'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.strictObject({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                ]),
              ),
              type: z.literal('CUSTOM_AUTH'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              props: z
                .record(
                  z.string(),
                  z.union([
                    z.strictObject({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      type: z.literal('SHORT_TEXT'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                    z.strictObject({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      type: z.literal('SECRET_TEXT'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                    z.strictObject({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      options: z.strictObject({
                        disabled: z.boolean().exactOptional(),
                        placeholder: z.string().exactOptional(),
                        options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                      }),
                      type: z.literal('STATIC_DROPDOWN'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                  ]),
                )
                .exactOptional(),
              authUrl: z.string(),
              tokenUrl: z.string(),
              scope: z.array(z.string()),
              prompt: z
                .union([
                  z.literal('none'),
                  z.literal('consent'),
                  z.literal('login'),
                  z.literal('omit'),
                ])
                .exactOptional(),
              pkce: z.boolean().exactOptional(),
              pkceMethod: z.union([z.literal('plain'), z.literal('S256')]).exactOptional(),
              authorizationMethod: z.enum(['HEADER', 'BODY']).exactOptional(),
              grantType: z
                .union([
                  z.enum(['authorization_code', 'client_credentials']),
                  z.literal('both_client_credentials_and_authorization_code'),
                ])
                .exactOptional(),
              extra: z.record(z.string(), z.string()).exactOptional(),
              type: z.literal('OAUTH2'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('SECRET_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
          ]),
        ]),
      ),
      requireAuth: z.boolean(),
      errorHandlingOptions: z
        .strictObject({
          retryOnFailure: z.strictObject({
            defaultValue: z.boolean().exactOptional(),
            hide: z.boolean().exactOptional(),
          }),
          continueOnFailure: z.strictObject({
            defaultValue: z.boolean().exactOptional(),
            hide: z.boolean().exactOptional(),
          }),
        })
        .exactOptional(),
    }),
  ),
  triggers: z.record(
    z.string(),
    z.strictObject({
      name: z.string(),
      displayName: z.string(),
      description: z.string(),
      props: z.record(
        z.string(),
        z.union([
          z.union([
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('SHORT_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('LONG_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('MARKDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('CHECKBOX'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              options: z.strictObject({
                disabled: z.boolean().exactOptional(),
                placeholder: z.string().exactOptional(),
                options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
              }),
              type: z.literal('STATIC_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              options: z.strictObject({
                disabled: z.boolean().exactOptional(),
                placeholder: z.string().exactOptional(),
                options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
              }),
              type: z.literal('STATIC_MULTI_SELECT_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
              refreshers: z.array(z.string()),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('MULTI_SELECT_DROPDOWN'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
              refreshers: z.array(z.string()),
            }),
            z.strictObject({
              refreshers: z.array(z.string()),
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DYNAMIC'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('NUMBER'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              properties: z.record(
                z.string(),
                z.union([
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SHORT_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('LONG_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.strictObject({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('MULTI_SELECT_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                    refreshers: z.array(z.string()),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.strictObject({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_MULTI_SELECT_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('CHECKBOX'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('NUMBER'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('FILE'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('DATE_TIME'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                ]),
              ),
              type: z.literal('ARRAY'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('OBJECT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('JSON'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('DATE_TIME'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('FILE'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('COLOR'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
          ]),
          z.union([
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              username: z.strictObject({
                displayName: z.string(),
                description: z.string().exactOptional(),
              }),
              password: z.strictObject({
                displayName: z.string(),
                description: z.string().exactOptional(),
              }),
              type: z.literal('BASIC_AUTH'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              props: z.record(
                z.string(),
                z.union([
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('SHORT_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('LONG_TEXT'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('NUMBER'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    type: z.literal('CHECKBOX'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                  z.strictObject({
                    displayName: z.string(),
                    description: z.string().exactOptional(),
                    options: z.strictObject({
                      disabled: z.boolean().exactOptional(),
                      placeholder: z.string().exactOptional(),
                      options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                    }),
                    type: z.literal('STATIC_DROPDOWN'),
                    required: z.boolean(),
                    defaultValue: z.any().exactOptional(),
                  }),
                ]),
              ),
              type: z.literal('CUSTOM_AUTH'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              props: z
                .record(
                  z.string(),
                  z.union([
                    z.strictObject({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      type: z.literal('SHORT_TEXT'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                    z.strictObject({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      type: z.literal('SECRET_TEXT'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                    z.strictObject({
                      displayName: z.string(),
                      description: z.string().exactOptional(),
                      options: z.strictObject({
                        disabled: z.boolean().exactOptional(),
                        placeholder: z.string().exactOptional(),
                        options: z.array(z.strictObject({ label: z.string(), value: z.any() })),
                      }),
                      type: z.literal('STATIC_DROPDOWN'),
                      required: z.boolean(),
                      defaultValue: z.any().exactOptional(),
                    }),
                  ]),
                )
                .exactOptional(),
              authUrl: z.string(),
              tokenUrl: z.string(),
              scope: z.array(z.string()),
              prompt: z
                .union([
                  z.literal('none'),
                  z.literal('consent'),
                  z.literal('login'),
                  z.literal('omit'),
                ])
                .exactOptional(),
              pkce: z.boolean().exactOptional(),
              pkceMethod: z.union([z.literal('plain'), z.literal('S256')]).exactOptional(),
              authorizationMethod: z.enum(['HEADER', 'BODY']).exactOptional(),
              grantType: z
                .union([
                  z.enum(['authorization_code', 'client_credentials']),
                  z.literal('both_client_credentials_and_authorization_code'),
                ])
                .exactOptional(),
              extra: z.record(z.string(), z.string()).exactOptional(),
              type: z.literal('OAUTH2'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
            z.strictObject({
              displayName: z.string(),
              description: z.string().exactOptional(),
              type: z.literal('SECRET_TEXT'),
              required: z.boolean(),
              defaultValue: z.any().exactOptional(),
            }),
          ]),
        ]),
      ),
      errorHandlingOptions: z
        .strictObject({
          retryOnFailure: z.strictObject({
            defaultValue: z.boolean().exactOptional(),
            hide: z.boolean().exactOptional(),
          }),
          continueOnFailure: z.strictObject({
            defaultValue: z.boolean().exactOptional(),
            hide: z.boolean().exactOptional(),
          }),
        })
        .exactOptional(),
      type: z.enum(['POLLING', 'WEBHOOK', 'APP_WEBHOOK', 'MANUAL']),
      sampleData: z.any(),
      handshakeConfiguration: z.any().exactOptional(),
      renewConfiguration: z
        .union([
          z.strictObject({ strategy: z.literal('CRON'), cronExpression: z.string() }),
          z.strictObject({ strategy: z.literal('NONE') }),
        ])
        .exactOptional(),
      testStrategy: z.enum(['SIMULATION', 'TEST_FUNCTION']),
    }),
  ),
})

export type Piece = z.infer<typeof PieceSchema>

export const GitRepoSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  remoteUrl: z.string(),
  branch: z.string(),
  branchType: z.enum(['PRODUCTION', 'DEVELOPMENT']),
  projectId: z.string(),
  slug: z.string(),
})

export type GitRepo = z.infer<typeof GitRepoSchema>

export const ProjectReleaseSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  projectId: z.string(),
  name: z.string(),
  description: z.union([z.string(), z.null()]).exactOptional(),
  importedBy: z.union([z.string(), z.null()]).exactOptional(),
  fileId: z.string(),
  type: z.enum(['GIT', 'PROJECT', 'ROLLBACK']),
  importedByUser: UserSchema.exactOptional(),
})

export type ProjectRelease = z.infer<typeof ProjectReleaseSchema>

export const EmbeddingSchema = z.strictObject({
  allowedEmbedOrigins: z.array(z.url().max(300)).min(1).max(50),
})

export type Embedding = z.infer<typeof EmbeddingSchema>

export const VariableInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  name: z.string(),
  projectId: z.string(),
  platformId: z.string(),
  ownerId: z.union([z.string(), z.null()]).exactOptional(),
  owner: z.union([UserInputSchema, z.null()]).exactOptional(),
  metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
})

export type VariableInput = z.infer<typeof VariableInputSchema>

export const VariableSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  name: z.string(),
  projectId: z.string(),
  platformId: z.string(),
  ownerId: z.union([z.string(), z.null()]).exactOptional(),
  owner: z.union([UserSchema, z.null()]).exactOptional(),
  metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
})

export type Variable = z.infer<typeof VariableSchema>

export const AuditLogRetentionUpdatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('audit.log.retention.updated'),
  data: z.object({
    previousRetentionDays: z.union([z.number(), z.null()]),
    retentionDays: z.union([z.number(), z.null()]),
    instanceLimitDays: z.union([z.number(), z.null()]),
  }),
})

export type AuditLogRetentionUpdatedInput = z.infer<typeof AuditLogRetentionUpdatedInputSchema>

export const AuditLogRetentionUpdatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('audit.log.retention.updated'),
  data: z.strictObject({
    previousRetentionDays: z.union([z.number(), z.null()]),
    retentionDays: z.union([z.number(), z.null()]),
    instanceLimitDays: z.union([z.number(), z.null()]),
  }),
})

export type AuditLogRetentionUpdated = z.infer<typeof AuditLogRetentionUpdatedSchema>

export const AuthenticationEmailEnabledInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.email.enabled'),
  data: z.object({}),
})

export type AuthenticationEmailEnabledInput = z.infer<typeof AuthenticationEmailEnabledInputSchema>

export const AuthenticationEmailEnabledSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.email.enabled'),
  data: z.strictObject({}),
})

export type AuthenticationEmailEnabled = z.infer<typeof AuthenticationEmailEnabledSchema>

export const AuthenticationEmailDisabledInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.email.disabled'),
  data: z.object({}),
})

export type AuthenticationEmailDisabledInput = z.infer<
  typeof AuthenticationEmailDisabledInputSchema
>

export const AuthenticationEmailDisabledSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.email.disabled'),
  data: z.strictObject({}),
})

export type AuthenticationEmailDisabled = z.infer<typeof AuthenticationEmailDisabledSchema>

export const AuthenticationGoogleEnabledInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.google.enabled'),
  data: z.object({}),
})

export type AuthenticationGoogleEnabledInput = z.infer<
  typeof AuthenticationGoogleEnabledInputSchema
>

export const AuthenticationGoogleEnabledSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.google.enabled'),
  data: z.strictObject({}),
})

export type AuthenticationGoogleEnabled = z.infer<typeof AuthenticationGoogleEnabledSchema>

export const AuthenticationGoogleDisabledInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.google.disabled'),
  data: z.object({}),
})

export type AuthenticationGoogleDisabledInput = z.infer<
  typeof AuthenticationGoogleDisabledInputSchema
>

export const AuthenticationGoogleDisabledSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.google.disabled'),
  data: z.strictObject({}),
})

export type AuthenticationGoogleDisabled = z.infer<typeof AuthenticationGoogleDisabledSchema>

export const AuthenticationAllowedDomainAddedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.allowed.domain.added'),
  data: z.object({ domain: z.string() }),
})

export type AuthenticationAllowedDomainAddedInput = z.infer<
  typeof AuthenticationAllowedDomainAddedInputSchema
>

export const AuthenticationAllowedDomainAddedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.allowed.domain.added'),
  data: z.strictObject({ domain: z.string() }),
})

export type AuthenticationAllowedDomainAdded = z.infer<
  typeof AuthenticationAllowedDomainAddedSchema
>

export const AuthenticationAllowedDomainRemovedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.allowed.domain.removed'),
  data: z.object({ domain: z.string() }),
})

export type AuthenticationAllowedDomainRemovedInput = z.infer<
  typeof AuthenticationAllowedDomainRemovedInputSchema
>

export const AuthenticationAllowedDomainRemovedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.allowed.domain.removed'),
  data: z.strictObject({ domain: z.string() }),
})

export type AuthenticationAllowedDomainRemoved = z.infer<
  typeof AuthenticationAllowedDomainRemovedSchema
>

export const AuthenticationAllowedDomainEnforcementEnabledInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.allowed.domain.enforcement.enabled'),
  data: z.object({}),
})

export type AuthenticationAllowedDomainEnforcementEnabledInput = z.infer<
  typeof AuthenticationAllowedDomainEnforcementEnabledInputSchema
>

export const AuthenticationAllowedDomainEnforcementEnabledSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.allowed.domain.enforcement.enabled'),
  data: z.strictObject({}),
})

export type AuthenticationAllowedDomainEnforcementEnabled = z.infer<
  typeof AuthenticationAllowedDomainEnforcementEnabledSchema
>

export const AuthenticationAllowedDomainEnforcementDisabledInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.allowed.domain.enforcement.disabled'),
  data: z.object({}),
})

export type AuthenticationAllowedDomainEnforcementDisabledInput = z.infer<
  typeof AuthenticationAllowedDomainEnforcementDisabledInputSchema
>

export const AuthenticationAllowedDomainEnforcementDisabledSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('authentication.allowed.domain.enforcement.disabled'),
  data: z.strictObject({}),
})

export type AuthenticationAllowedDomainEnforcementDisabled = z.infer<
  typeof AuthenticationAllowedDomainEnforcementDisabledSchema
>

export const SsoDomainAddedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.domain.added'),
  data: z.object({ domain: z.string() }),
})

export type SsoDomainAddedInput = z.infer<typeof SsoDomainAddedInputSchema>

export const SsoDomainAddedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.domain.added'),
  data: z.strictObject({ domain: z.string() }),
})

export type SsoDomainAdded = z.infer<typeof SsoDomainAddedSchema>

export const SsoDomainVerifiedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.domain.verified'),
  data: z.object({ domain: z.string() }),
})

export type SsoDomainVerifiedInput = z.infer<typeof SsoDomainVerifiedInputSchema>

export const SsoDomainVerifiedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.domain.verified'),
  data: z.strictObject({ domain: z.string() }),
})

export type SsoDomainVerified = z.infer<typeof SsoDomainVerifiedSchema>

export const SsoDomainVerificationCancelledInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.domain.verification.cancelled'),
  data: z.object({ domain: z.string() }),
})

export type SsoDomainVerificationCancelledInput = z.infer<
  typeof SsoDomainVerificationCancelledInputSchema
>

export const SsoDomainVerificationCancelledSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.domain.verification.cancelled'),
  data: z.strictObject({ domain: z.string() }),
})

export type SsoDomainVerificationCancelled = z.infer<typeof SsoDomainVerificationCancelledSchema>

export const SsoDomainRemovedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.domain.removed'),
  data: z.object({ domain: z.string() }),
})

export type SsoDomainRemovedInput = z.infer<typeof SsoDomainRemovedInputSchema>

export const SsoDomainRemovedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.domain.removed'),
  data: z.strictObject({ domain: z.string() }),
})

export type SsoDomainRemoved = z.infer<typeof SsoDomainRemovedSchema>

export const SsoDomainExpiredInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.domain.expired'),
  data: z.object({ domain: z.string() }),
})

export type SsoDomainExpiredInput = z.infer<typeof SsoDomainExpiredInputSchema>

export const SsoDomainExpiredSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.domain.expired'),
  data: z.strictObject({ domain: z.string() }),
})

export type SsoDomainExpired = z.infer<typeof SsoDomainExpiredSchema>

export const SsoSamlConnectedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.saml.connected'),
  data: z.object({}),
})

export type SsoSamlConnectedInput = z.infer<typeof SsoSamlConnectedInputSchema>

export const SsoSamlConnectedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.saml.connected'),
  data: z.strictObject({}),
})

export type SsoSamlConnected = z.infer<typeof SsoSamlConnectedSchema>

export const SsoSamlReplacedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.saml.replaced'),
  data: z.object({}),
})

export type SsoSamlReplacedInput = z.infer<typeof SsoSamlReplacedInputSchema>

export const SsoSamlReplacedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.saml.replaced'),
  data: z.strictObject({}),
})

export type SsoSamlReplaced = z.infer<typeof SsoSamlReplacedSchema>

export const SsoSamlDisabledInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.saml.disabled'),
  data: z.object({}),
})

export type SsoSamlDisabledInput = z.infer<typeof SsoSamlDisabledInputSchema>

export const SsoSamlDisabledSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.saml.disabled'),
  data: z.strictObject({}),
})

export type SsoSamlDisabled = z.infer<typeof SsoSamlDisabledSchema>

export const SsoSamlEnabledSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.saml.enabled'),
  data: z.strictObject({}),
})

export type SsoSamlEnabled = z.infer<typeof SsoSamlEnabledSchema>

export const SsoSamlRemovedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('sso.saml.removed'),
  data: z.strictObject({}),
})

export type SsoSamlRemoved = z.infer<typeof SsoSamlRemovedSchema>

export const AgentActionExecutedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.action.executed'),
  data: z.strictObject({
    source: z.enum(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER']),
    conversation: z
      .strictObject({
        id: z.string(),
        source: z.enum(['CHAT', 'FLOW_STEP', 'AGENT', 'AGENT_BUILDER']),
      })
      .exactOptional(),
    agent: z
      .strictObject({ id: z.string(), displayName: z.string().exactOptional() })
      .exactOptional(),
    flow: z.strictObject({ id: z.string(), runId: z.string() }).exactOptional(),
    action: z.xor([
      z.strictObject({
        kind: z.literal('PIECE'),
        pieceName: z.string(),
        pieceDisplayName: z.string(),
        actionName: z.string(),
        displayName: z.string(),
      }),
      z.strictObject({ kind: z.literal('FLOW'), flowId: z.string(), displayName: z.string() }),
    ]),
    outcome: z.enum(['SUCCEEDED', 'FAILED']).exactOptional(),
    connection: z
      .strictObject({ externalId: z.string(), label: z.string().exactOptional() })
      .exactOptional(),
  }),
})

export type AgentActionExecuted = z.infer<typeof AgentActionExecutedSchema>

export const FlowApprovalRequestedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.approval.requested'),
  data: z.object({
    approvalRequestId: z.string(),
    flowId: z.string(),
    flowVersionId: z.string(),
    flowDisplayName: z.string().exactOptional(),
    rejectionReason: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export type FlowApprovalRequestedInput = z.infer<typeof FlowApprovalRequestedInputSchema>

export const FlowApprovalRequestedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.approval.requested'),
  data: z.strictObject({
    approvalRequestId: z.string(),
    flowId: z.string(),
    flowVersionId: z.string(),
    flowDisplayName: z.string().exactOptional(),
    rejectionReason: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export type FlowApprovalRequested = z.infer<typeof FlowApprovalRequestedSchema>

export const FlowApprovalGrantedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.approval.granted'),
  data: z.object({
    approvalRequestId: z.string(),
    flowId: z.string(),
    flowVersionId: z.string(),
    flowDisplayName: z.string().exactOptional(),
    rejectionReason: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export type FlowApprovalGrantedInput = z.infer<typeof FlowApprovalGrantedInputSchema>

export const FlowApprovalGrantedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.approval.granted'),
  data: z.strictObject({
    approvalRequestId: z.string(),
    flowId: z.string(),
    flowVersionId: z.string(),
    flowDisplayName: z.string().exactOptional(),
    rejectionReason: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export type FlowApprovalGranted = z.infer<typeof FlowApprovalGrantedSchema>

export const FlowApprovalRejectedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.approval.rejected'),
  data: z.object({
    approvalRequestId: z.string(),
    flowId: z.string(),
    flowVersionId: z.string(),
    flowDisplayName: z.string().exactOptional(),
    rejectionReason: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export type FlowApprovalRejectedInput = z.infer<typeof FlowApprovalRejectedInputSchema>

export const FlowApprovalRejectedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.approval.rejected'),
  data: z.strictObject({
    approvalRequestId: z.string(),
    flowId: z.string(),
    flowVersionId: z.string(),
    flowDisplayName: z.string().exactOptional(),
    rejectionReason: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export type FlowApprovalRejected = z.infer<typeof FlowApprovalRejectedSchema>

export const FlowApprovalWithdrawnInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.approval.withdrawn'),
  data: z.object({
    approvalRequestId: z.string(),
    flowId: z.string(),
    flowVersionId: z.string(),
    flowDisplayName: z.string().exactOptional(),
    rejectionReason: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export type FlowApprovalWithdrawnInput = z.infer<typeof FlowApprovalWithdrawnInputSchema>

export const FlowApprovalWithdrawnSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.approval.withdrawn'),
  data: z.strictObject({
    approvalRequestId: z.string(),
    flowId: z.string(),
    flowVersionId: z.string(),
    flowDisplayName: z.string().exactOptional(),
    rejectionReason: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export type FlowApprovalWithdrawn = z.infer<typeof FlowApprovalWithdrawnSchema>

export const FlowPiecesUpgradedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.pieces.upgraded'),
  data: z.object({
    flowId: z.string(),
    flowVersionId: z.string(),
    steps: z.array(
      z.object({
        stepName: z.string(),
        actionOrTriggerName: z.string(),
        decision: z.enum(['UPGRADED', 'KEPT']),
        prevVersion: z.string(),
        newVersion: z.union([z.string(), z.null()]).exactOptional(),
      }),
    ),
  }),
})

export type FlowPiecesUpgradedInput = z.infer<typeof FlowPiecesUpgradedInputSchema>

export const FlowPiecesUpgradedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.pieces.upgraded'),
  data: z.strictObject({
    flowId: z.string(),
    flowVersionId: z.string(),
    steps: z.array(
      z.strictObject({
        stepName: z.string(),
        actionOrTriggerName: z.string(),
        decision: z.enum(['UPGRADED', 'KEPT']),
        prevVersion: z.string(),
        newVersion: z.union([z.string(), z.null()]).exactOptional(),
      }),
    ),
  }),
})

export type FlowPiecesUpgraded = z.infer<typeof FlowPiecesUpgradedSchema>

export const FlowPiecesRevertedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.pieces.reverted'),
  data: z.object({
    flowId: z.string(),
    flowVersionId: z.string(),
    steps: z.array(
      z.object({
        stepName: z.string(),
        actionOrTriggerName: z.string(),
        prevVersion: z.string(),
        newVersion: z.string(),
      }),
    ),
  }),
})

export type FlowPiecesRevertedInput = z.infer<typeof FlowPiecesRevertedInputSchema>

export const FlowPiecesRevertedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.pieces.reverted'),
  data: z.strictObject({
    flowId: z.string(),
    flowVersionId: z.string(),
    steps: z.array(
      z.strictObject({
        stepName: z.string(),
        actionOrTriggerName: z.string(),
        prevVersion: z.string(),
        newVersion: z.string(),
      }),
    ),
  }),
})

export type FlowPiecesReverted = z.infer<typeof FlowPiecesRevertedSchema>

export const FlowRunResumedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.run.resumed'),
  data: z.object({
    flowRun: z.object({
      id: z.string(),
      startTime: z.union([z.string(), z.null()]).exactOptional(),
      finishTime: z.union([z.string(), z.null()]).exactOptional(),
      duration: z.number().exactOptional(),
      triggeredBy: z.string().exactOptional(),
      environment: z.string(),
      flowId: z.string(),
      flowVersionId: z.string(),
      stepNameToTest: z.union([z.string(), z.null()]).exactOptional(),
      flowDisplayName: z.string().exactOptional(),
      status: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type FlowRunResumedInput = z.infer<typeof FlowRunResumedInputSchema>

export const FlowRunResumedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('flow.run.resumed'),
  data: z.strictObject({
    flowRun: z.strictObject({
      id: z.string(),
      startTime: z.union([z.string(), z.null()]).exactOptional(),
      finishTime: z.union([z.string(), z.null()]).exactOptional(),
      duration: z.number().exactOptional(),
      triggeredBy: z.string().exactOptional(),
      environment: z.string(),
      flowId: z.string(),
      flowVersionId: z.string(),
      stepNameToTest: z.union([z.string(), z.null()]).exactOptional(),
      flowDisplayName: z.string().exactOptional(),
      status: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type FlowRunResumed = z.infer<typeof FlowRunResumedSchema>

export const AgentCreatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.created'),
  data: z.object({
    agent: z.object({
      id: z.string(),
      displayName: z.string(),
      publishedDigest: z.string().exactOptional(),
      publishedToolNames: z.array(z.string()).exactOptional(),
    }),
  }),
})

export type AgentCreatedInput = z.infer<typeof AgentCreatedInputSchema>

export const AgentCreatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.created'),
  data: z.strictObject({
    agent: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      publishedDigest: z.string().exactOptional(),
      publishedToolNames: z.array(z.string()).exactOptional(),
    }),
  }),
})

export type AgentCreated = z.infer<typeof AgentCreatedSchema>

export const AgentUpdatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.updated'),
  data: z.object({
    agent: z.object({
      id: z.string(),
      displayName: z.string(),
      publishedDigest: z.string().exactOptional(),
      publishedToolNames: z.array(z.string()).exactOptional(),
    }),
  }),
})

export type AgentUpdatedInput = z.infer<typeof AgentUpdatedInputSchema>

export const AgentUpdatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.updated'),
  data: z.strictObject({
    agent: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      publishedDigest: z.string().exactOptional(),
      publishedToolNames: z.array(z.string()).exactOptional(),
    }),
  }),
})

export type AgentUpdated = z.infer<typeof AgentUpdatedSchema>

export const AgentDeletedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.deleted'),
  data: z.object({
    agent: z.object({
      id: z.string(),
      displayName: z.string(),
      publishedDigest: z.string().exactOptional(),
      publishedToolNames: z.array(z.string()).exactOptional(),
    }),
  }),
})

export type AgentDeletedInput = z.infer<typeof AgentDeletedInputSchema>

export const AgentDeletedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.deleted'),
  data: z.strictObject({
    agent: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      publishedDigest: z.string().exactOptional(),
      publishedToolNames: z.array(z.string()).exactOptional(),
    }),
  }),
})

export type AgentDeleted = z.infer<typeof AgentDeletedSchema>

export const AgentPublishedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.published'),
  data: z.object({
    agent: z.object({
      id: z.string(),
      displayName: z.string(),
      publishedDigest: z.string().exactOptional(),
      publishedToolNames: z.array(z.string()).exactOptional(),
    }),
  }),
})

export type AgentPublishedInput = z.infer<typeof AgentPublishedInputSchema>

export const AgentPublishedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.published'),
  data: z.strictObject({
    agent: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      publishedDigest: z.string().exactOptional(),
      publishedToolNames: z.array(z.string()).exactOptional(),
    }),
  }),
})

export type AgentPublished = z.infer<typeof AgentPublishedSchema>

export const AgentUnpublishedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.unpublished'),
  data: z.object({
    agent: z.object({
      id: z.string(),
      displayName: z.string(),
      publishedDigest: z.string().exactOptional(),
      publishedToolNames: z.array(z.string()).exactOptional(),
    }),
  }),
})

export type AgentUnpublishedInput = z.infer<typeof AgentUnpublishedInputSchema>

export const AgentUnpublishedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('agent.unpublished'),
  data: z.strictObject({
    agent: z.strictObject({
      id: z.string(),
      displayName: z.string(),
      publishedDigest: z.string().exactOptional(),
      publishedToolNames: z.array(z.string()).exactOptional(),
    }),
  }),
})

export type AgentUnpublished = z.infer<typeof AgentUnpublishedSchema>

export const VariableUpsertedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('variable.upserted'),
  data: z.object({
    variable: z.object({
      id: z.string(),
      name: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type VariableUpsertedInput = z.infer<typeof VariableUpsertedInputSchema>

export const VariableUpsertedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('variable.upserted'),
  data: z.strictObject({
    variable: z.strictObject({
      id: z.string(),
      name: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type VariableUpserted = z.infer<typeof VariableUpsertedSchema>

export const VariableDeletedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('variable.deleted'),
  data: z.object({
    variable: z.object({
      id: z.string(),
      name: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type VariableDeletedInput = z.infer<typeof VariableDeletedInputSchema>

export const VariableDeletedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('variable.deleted'),
  data: z.strictObject({
    variable: z.strictObject({
      id: z.string(),
      name: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type VariableDeleted = z.infer<typeof VariableDeletedSchema>

export const VariableValueRevealedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('variable.value.revealed'),
  data: z.object({
    variable: z.object({
      id: z.string(),
      name: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.object({ displayName: z.string() }).exactOptional(),
  }),
})

export type VariableValueRevealedInput = z.infer<typeof VariableValueRevealedInputSchema>

export const VariableValueRevealedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('variable.value.revealed'),
  data: z.strictObject({
    variable: z.strictObject({
      id: z.string(),
      name: z.string(),
      created: z.string(),
      updated: z.string(),
    }),
    project: z.strictObject({ displayName: z.string() }).exactOptional(),
  }),
})

export type VariableValueRevealed = z.infer<typeof VariableValueRevealedSchema>

export const ProjectRoleUpdatedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('project.role.updated'),
  data: z.object({
    projectRole: z.object({
      id: z.string(),
      created: z.string(),
      updated: z.string(),
      name: z.string(),
      permissions: z.array(z.string()),
      platformId: z.union([z.string(), z.null()]).exactOptional(),
    }),
  }),
})

export type ProjectRoleUpdatedInput = z.infer<typeof ProjectRoleUpdatedInputSchema>

export const ProjectRoleUpdatedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('project.role.updated'),
  data: z.strictObject({
    projectRole: z.strictObject({
      id: z.string(),
      created: z.string(),
      updated: z.string(),
      name: z.string(),
      permissions: z.array(z.string()),
      platformId: z.union([z.string(), z.null()]).exactOptional(),
    }),
  }),
})

export type ProjectRoleUpdated = z.infer<typeof ProjectRoleUpdatedSchema>

export const ProjectRoleDeletedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('project.role.deleted'),
  data: z.object({
    projectRole: z.object({
      id: z.string(),
      created: z.string(),
      updated: z.string(),
      name: z.string(),
      permissions: z.array(z.string()),
      platformId: z.union([z.string(), z.null()]).exactOptional(),
    }),
  }),
})

export type ProjectRoleDeletedInput = z.infer<typeof ProjectRoleDeletedInputSchema>

export const ProjectRoleDeletedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('project.role.deleted'),
  data: z.strictObject({
    projectRole: z.strictObject({
      id: z.string(),
      created: z.string(),
      updated: z.string(),
      name: z.string(),
      permissions: z.array(z.string()),
      platformId: z.union([z.string(), z.null()]).exactOptional(),
    }),
  }),
})

export type ProjectRoleDeleted = z.infer<typeof ProjectRoleDeletedSchema>

export const ProjectReplacedInputSchema = z.object({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('project.replaced'),
  data: z.object({
    sourceActivepiecesVersion: z.string(),
    applied: z.object({
      flowsCreated: z.number(),
      flowsUpdated: z.number(),
      flowsDeleted: z.number(),
      flowsUnchanged: z.number(),
      tablesCreated: z.number(),
      tablesUpdated: z.number(),
      tablesDeleted: z.number(),
      tablesUnchanged: z.number(),
      foldersCreated: z.number(),
      foldersUpdated: z.number(),
      foldersDeleted: z.number(),
      foldersUnchanged: z.number(),
      connectionsCreated: z.number(),
      connectionsUpdated: z.number(),
      connectionsUnchanged: z.number(),
    }),
    failedCount: z.number(),
    outcome: z.enum(['SUCCESS', 'PARTIAL_FAILURE']),
    durationMs: z.number(),
  }),
})

export type ProjectReplacedInput = z.infer<typeof ProjectReplacedInputSchema>

export const ProjectReplacedSchema = z.strictObject({
  id: z.string(),
  created: z.string(),
  updated: z.string(),
  platformId: z.string(),
  projectId: z.string().exactOptional(),
  projectDisplayName: z.string().exactOptional(),
  userId: z.string().exactOptional(),
  userEmail: z.string().exactOptional(),
  ip: z.string().exactOptional(),
  action: z.literal('project.replaced'),
  data: z.strictObject({
    sourceActivepiecesVersion: z.string(),
    applied: z.strictObject({
      flowsCreated: z.number(),
      flowsUpdated: z.number(),
      flowsDeleted: z.number(),
      flowsUnchanged: z.number(),
      tablesCreated: z.number(),
      tablesUpdated: z.number(),
      tablesDeleted: z.number(),
      tablesUnchanged: z.number(),
      foldersCreated: z.number(),
      foldersUpdated: z.number(),
      foldersDeleted: z.number(),
      foldersUnchanged: z.number(),
      connectionsCreated: z.number(),
      connectionsUpdated: z.number(),
      connectionsUnchanged: z.number(),
    }),
    failedCount: z.number(),
    outcome: z.enum(['SUCCESS', 'PARTIAL_FAILURE']),
    durationMs: z.number(),
  }),
})

export type ProjectReplaced = z.infer<typeof ProjectReplacedSchema>

export const ApiKeySecurityScheme = {
  type: 'http',
  description: 'Use your api key generated from the admin console',
  scheme: 'bearer',
}

export const getV1FoldersHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    projectId: z.string(),
  }),
})

export const postV1FoldersHandler = defineHandler({
  json: z.object({ displayName: z.string(), projectId: z.string() }),
})

export const getV1FoldersIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const postV1FoldersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({ displayName: z.string() }),
})

export const deleteV1FoldersIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getV1FlowsHandler = defineHandler({
  query: z.object({
    folderId: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['ENABLED', 'DISABLED'])),
      )
      .exactOptional(),
    projectId: z.string(),
    name: z.string().exactOptional(),
    agentExternalIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    versionState: z.enum(['LOCKED', 'DRAFT']).exactOptional(),
    connectionExternalIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    externalIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.strictObject({
    data: z.array(
      z.strictObject({
        id: z.string(),
        created: z.string(),
        updated: z.string(),
        projectId: z.string(),
        externalId: z.string(),
        ownerId: z.union([z.string(), z.null()]).exactOptional(),
        folderId: z.union([z.string(), z.null()]).exactOptional(),
        status: z.enum(['ENABLED', 'DISABLED']),
        publishedVersionId: z.union([z.string(), z.null()]).exactOptional(),
        metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
        operationStatus: z.enum(['NONE', 'DELETING', 'ENABLING', 'DISABLING']),
        timeSavedPerRun: z.union([z.number(), z.null()]).exactOptional(),
        templateId: z.union([z.string(), z.null()]).exactOptional(),
        version: z.strictObject({
          id: z.string(),
          created: z.string(),
          updated: z.string(),
          flowId: z.string(),
          displayName: z.string(),
          trigger: z.union([
            z.strictObject({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              nextAction: z.any().exactOptional(),
              lastUpdatedDate: z.string(),
              type: z.literal('PIECE_TRIGGER'),
              settings: z.strictObject({
                sampleData: z
                  .strictObject({
                    sampleDataFileId: z.string().exactOptional(),
                    sampleDataInputFileId: z.string().exactOptional(),
                    lastTestDate: z.string().exactOptional(),
                  })
                  .exactOptional(),
                propertySettings: z.record(
                  z.string(),
                  z.strictObject({
                    type: z.enum(['MANUAL', 'DYNAMIC']),
                    schema: z.any().exactOptional(),
                  }),
                ),
                customLogoUrl: z.string().exactOptional(),
                pieceName: z.string(),
                pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                triggerName: z.string().exactOptional(),
                input: z.record(z.string(), z.any()),
              }),
            }),
            z.strictObject({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              nextAction: z.any().exactOptional(),
              lastUpdatedDate: z.string(),
              type: z.literal('EMPTY'),
              settings: z.any(),
            }),
          ]),
          updatedBy: z.union([z.string(), z.null()]).exactOptional(),
          valid: z.boolean(),
          schemaVersion: z.union([z.string(), z.null()]).exactOptional(),
          agentIds: z.array(z.string()),
          state: z.enum(['LOCKED', 'DRAFT']),
          connectionIds: z.array(z.string()),
          backupFiles: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
          notes: z.array(
            z.strictObject({
              id: z.string(),
              content: z.string(),
              ownerId: z.union([z.string(), z.null()]).exactOptional(),
              color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
              position: z.strictObject({ x: z.number(), y: z.number() }),
              size: z.strictObject({ width: z.number(), height: z.number() }),
              createdAt: z.string(),
              updatedAt: z.string(),
            }),
          ),
        }),
        triggerSource: z
          .strictObject({
            schedule: z
              .union([
                z.strictObject({
                  type: z.literal('CRON_EXPRESSION'),
                  cronExpression: z.string(),
                  timezone: z.string(),
                }),
                z.null(),
              ])
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    next: z.union([z.string(), z.null()]).exactOptional(),
    previous: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export const postV1FlowsHandler = defineHandler({
  json: z.object({
    displayName: z.string(),
    folderId: z.string().exactOptional(),
    folderName: z.string().exactOptional(),
    projectId: z.string(),
    templateId: z.string().exactOptional(),
    metadata: z.record(z.string(), z.any()).exactOptional(),
  }),
  response: z.strictObject({
    id: z.string(),
    created: z.string(),
    updated: z.string(),
    projectId: z.string(),
    externalId: z.string(),
    ownerId: z.union([z.string(), z.null()]).exactOptional(),
    folderId: z.union([z.string(), z.null()]).exactOptional(),
    status: z.enum(['ENABLED', 'DISABLED']),
    publishedVersionId: z.union([z.string(), z.null()]).exactOptional(),
    metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    operationStatus: z.enum(['NONE', 'DELETING', 'ENABLING', 'DISABLING']),
    timeSavedPerRun: z.union([z.number(), z.null()]).exactOptional(),
    templateId: z.union([z.string(), z.null()]).exactOptional(),
    version: z.strictObject({
      id: z.string(),
      created: z.string(),
      updated: z.string(),
      flowId: z.string(),
      displayName: z.string(),
      trigger: z.union([
        z.strictObject({
          name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
          valid: z.boolean(),
          displayName: z.string(),
          nextAction: z.any().exactOptional(),
          lastUpdatedDate: z.string(),
          type: z.literal('PIECE_TRIGGER'),
          settings: z.strictObject({
            sampleData: z
              .strictObject({
                sampleDataFileId: z.string().exactOptional(),
                sampleDataInputFileId: z.string().exactOptional(),
                lastTestDate: z.string().exactOptional(),
              })
              .exactOptional(),
            propertySettings: z.record(
              z.string(),
              z.strictObject({
                type: z.enum(['MANUAL', 'DYNAMIC']),
                schema: z.any().exactOptional(),
              }),
            ),
            customLogoUrl: z.string().exactOptional(),
            pieceName: z.string(),
            pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
            triggerName: z.string().exactOptional(),
            input: z.record(z.string(), z.any()),
          }),
        }),
        z.strictObject({
          name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
          valid: z.boolean(),
          displayName: z.string(),
          nextAction: z.any().exactOptional(),
          lastUpdatedDate: z.string(),
          type: z.literal('EMPTY'),
          settings: z.any(),
        }),
      ]),
      updatedBy: z.union([z.string(), z.null()]).exactOptional(),
      valid: z.boolean(),
      schemaVersion: z.union([z.string(), z.null()]).exactOptional(),
      agentIds: z.array(z.string()),
      state: z.enum(['LOCKED', 'DRAFT']),
      connectionIds: z.array(z.string()),
      backupFiles: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
      notes: z.array(
        z.strictObject({
          id: z.string(),
          content: z.string(),
          ownerId: z.union([z.string(), z.null()]).exactOptional(),
          color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
          position: z.strictObject({ x: z.number(), y: z.number() }),
          size: z.strictObject({ width: z.number(), height: z.number() }),
          createdAt: z.string(),
          updatedAt: z.string(),
        }),
      ),
    }),
    triggerSource: z
      .strictObject({
        schedule: z
          .union([
            z.strictObject({
              type: z.literal('CRON_EXPRESSION'),
              cronExpression: z.string(),
              timezone: z.string(),
            }),
            z.null(),
          ])
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getV1FlowsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  query: z.object({ versionId: z.string().exactOptional() }),
  response: z.strictObject({
    id: z.string(),
    created: z.string(),
    updated: z.string(),
    projectId: z.string(),
    externalId: z.string(),
    ownerId: z.union([z.string(), z.null()]).exactOptional(),
    folderId: z.union([z.string(), z.null()]).exactOptional(),
    status: z.enum(['ENABLED', 'DISABLED']),
    publishedVersionId: z.union([z.string(), z.null()]).exactOptional(),
    metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    operationStatus: z.enum(['NONE', 'DELETING', 'ENABLING', 'DISABLING']),
    timeSavedPerRun: z.union([z.number(), z.null()]).exactOptional(),
    templateId: z.union([z.string(), z.null()]).exactOptional(),
    version: z.strictObject({
      id: z.string(),
      created: z.string(),
      updated: z.string(),
      flowId: z.string(),
      displayName: z.string(),
      trigger: z.union([
        z.strictObject({
          name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
          valid: z.boolean(),
          displayName: z.string(),
          nextAction: z.any().exactOptional(),
          lastUpdatedDate: z.string(),
          type: z.literal('PIECE_TRIGGER'),
          settings: z.strictObject({
            sampleData: z
              .strictObject({
                sampleDataFileId: z.string().exactOptional(),
                sampleDataInputFileId: z.string().exactOptional(),
                lastTestDate: z.string().exactOptional(),
              })
              .exactOptional(),
            propertySettings: z.record(
              z.string(),
              z.strictObject({
                type: z.enum(['MANUAL', 'DYNAMIC']),
                schema: z.any().exactOptional(),
              }),
            ),
            customLogoUrl: z.string().exactOptional(),
            pieceName: z.string(),
            pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
            triggerName: z.string().exactOptional(),
            input: z.record(z.string(), z.any()),
          }),
        }),
        z.strictObject({
          name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
          valid: z.boolean(),
          displayName: z.string(),
          nextAction: z.any().exactOptional(),
          lastUpdatedDate: z.string(),
          type: z.literal('EMPTY'),
          settings: z.any(),
        }),
      ]),
      updatedBy: z.union([z.string(), z.null()]).exactOptional(),
      valid: z.boolean(),
      schemaVersion: z.union([z.string(), z.null()]).exactOptional(),
      agentIds: z.array(z.string()),
      state: z.enum(['LOCKED', 'DRAFT']),
      connectionIds: z.array(z.string()),
      backupFiles: z.union([z.record(z.string(), z.string()), z.null()]).exactOptional(),
      notes: z.array(
        z.strictObject({
          id: z.string(),
          content: z.string(),
          ownerId: z.union([z.string(), z.null()]).exactOptional(),
          color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
          position: z.strictObject({ x: z.number(), y: z.number() }),
          size: z.strictObject({ width: z.number(), height: z.number() }),
          createdAt: z.string(),
          updatedAt: z.string(),
        }),
      ),
    }),
    triggerSource: z
      .strictObject({
        schedule: z
          .union([
            z.strictObject({
              type: z.literal('CRON_EXPRESSION'),
              cronExpression: z.string(),
              timezone: z.string(),
            }),
            z.null(),
          ])
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postV1FlowsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  json: z.union([
    z
      .object({
        type: z.literal('MOVE_ACTION'),
        request: z.object({
          name: z.string(),
          newParentStep: z.string(),
          stepLocationRelativeToNewParent: z
            .enum(['AFTER', 'INSIDE_LOOP', 'INSIDE_BRANCH'])
            .exactOptional(),
          branchIndex: z.number().exactOptional(),
        }),
      })
      .meta({ description: 'Move Action' }),
    z
      .object({
        type: z.literal('CHANGE_STATUS'),
        request: z.object({ status: z.enum(['ENABLED', 'DISABLED']) }),
      })
      .meta({ description: 'Change Status' }),
    z
      .object({
        type: z.literal('LOCK_AND_PUBLISH'),
        request: z.object({ status: z.enum(['ENABLED', 'DISABLED']).exactOptional() }),
      })
      .meta({ description: 'Lock and Publish' }),
    z
      .object({ type: z.literal('USE_AS_DRAFT'), request: z.object({ versionId: z.string() }) })
      .meta({ description: 'Copy as Draft' }),
    z
      .object({ type: z.literal('LOCK_FLOW'), request: z.object({}) })
      .meta({ description: 'Lock Flow' }),
    z
      .object({
        type: z.literal('IMPORT_FLOW'),
        request: z.object({
          displayName: z.string(),
          trigger: z.union([
            z.object({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              nextAction: z.any().exactOptional(),
              lastUpdatedDate: z.string(),
              type: z.literal('PIECE_TRIGGER'),
              settings: z.object({
                sampleData: z
                  .object({
                    sampleDataFileId: z.string().exactOptional(),
                    sampleDataInputFileId: z.string().exactOptional(),
                    lastTestDate: z.string().exactOptional(),
                  })
                  .exactOptional(),
                propertySettings: z.record(
                  z.string(),
                  z.object({
                    type: z.enum(['MANUAL', 'DYNAMIC']),
                    schema: z.any().exactOptional(),
                  }),
                ),
                customLogoUrl: z.string().exactOptional(),
                pieceName: z.string(),
                pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                triggerName: z.string().exactOptional(),
                input: z.record(z.string(), z.any()),
              }),
            }),
            z.object({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              nextAction: z.any().exactOptional(),
              lastUpdatedDate: z.string(),
              type: z.literal('EMPTY'),
              settings: z.any(),
            }),
          ]),
          schemaVersion: z.union([z.string(), z.null()]).exactOptional(),
          notes: z
            .union([
              z.array(
                z.object({
                  id: z.string(),
                  content: z.string(),
                  ownerId: z.union([z.string(), z.null()]).exactOptional(),
                  color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                  position: z.object({ x: z.number(), y: z.number() }),
                  size: z.object({ width: z.number(), height: z.number() }),
                  createdAt: z.string(),
                  updatedAt: z.string(),
                }),
              ),
              z.null(),
            ])
            .exactOptional(),
        }),
      })
      .meta({ description: 'Import Flow' }),
    z
      .object({ type: z.literal('CHANGE_NAME'), request: z.object({ displayName: z.string() }) })
      .meta({ description: 'Change Name' }),
    z
      .object({
        type: z.literal('DELETE_ACTION'),
        request: z.object({ names: z.array(z.string()) }),
      })
      .meta({ description: 'Delete Action' }),
    z
      .object({
        type: z.literal('UPDATE_ACTION'),
        request: z.union([
          z.intersection(
            z.object({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              skip: z.boolean().exactOptional(),
              type: z.literal('CODE'),
            }),
            z.object({
              settings: z.object({
                customLogoUrl: z.string().exactOptional(),
                sourceCode: z.object({ packageJson: z.string(), code: z.string() }),
                input: z.record(z.string(), z.any()),
                errorHandlingOptions: z
                  .object({
                    continueOnFailure: z
                      .object({ value: z.boolean().exactOptional() })
                      .exactOptional(),
                    retryOnFailure: z
                      .object({ value: z.boolean().exactOptional() })
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            }),
          ),
          z.intersection(
            z.object({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              skip: z.boolean().exactOptional(),
              type: z.literal('LOOP_ON_ITEMS'),
            }),
            z.object({
              settings: z.object({ customLogoUrl: z.string().exactOptional(), items: z.string() }),
            }),
          ),
          z.intersection(
            z.object({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              skip: z.boolean().exactOptional(),
              type: z.literal('PIECE'),
            }),
            z.object({
              settings: z.object({
                customLogoUrl: z.string().exactOptional(),
                propertySettings: z.record(
                  z.string(),
                  z.object({
                    type: z.enum(['MANUAL', 'DYNAMIC']),
                    schema: z.any().exactOptional(),
                  }),
                ),
                pieceName: z.string(),
                pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                actionName: z.string().exactOptional(),
                input: z.record(z.string(), z.any()),
                errorHandlingOptions: z
                  .object({
                    continueOnFailure: z
                      .object({ value: z.boolean().exactOptional() })
                      .exactOptional(),
                    retryOnFailure: z
                      .object({ value: z.boolean().exactOptional() })
                      .exactOptional(),
                  })
                  .exactOptional(),
              }),
            }),
          ),
          z.intersection(
            z.object({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              skip: z.boolean().exactOptional(),
              type: z.literal('ROUTER'),
            }),
            z.object({
              settings: z.object({
                customLogoUrl: z.string().exactOptional(),
                branches: z.array(
                  z.union([
                    z.object({
                      conditions: z.array(
                        z.array(
                          z.union([
                            z.object({
                              firstValue: z.string(),
                              secondValue: z.string(),
                              caseSensitive: z.boolean().exactOptional(),
                              operator: z
                                .union([
                                  z.literal('TEXT_CONTAINS'),
                                  z.literal('TEXT_DOES_NOT_CONTAIN'),
                                  z.literal('TEXT_EXACTLY_MATCHES'),
                                  z.literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                  z.literal('TEXT_START_WITH'),
                                  z.literal('TEXT_DOES_NOT_START_WITH'),
                                  z.literal('TEXT_ENDS_WITH'),
                                  z.literal('TEXT_DOES_NOT_END_WITH'),
                                  z.literal('LIST_CONTAINS'),
                                  z.literal('LIST_DOES_NOT_CONTAIN'),
                                ])
                                .exactOptional(),
                            }),
                            z.object({
                              firstValue: z.string(),
                              secondValue: z.string(),
                              operator: z
                                .union([
                                  z.literal('NUMBER_IS_GREATER_THAN'),
                                  z.literal('NUMBER_IS_LESS_THAN'),
                                  z.literal('NUMBER_IS_EQUAL_TO'),
                                ])
                                .exactOptional(),
                            }),
                            z.object({
                              firstValue: z.string(),
                              secondValue: z.string(),
                              operator: z
                                .union([
                                  z.literal('DATE_IS_BEFORE'),
                                  z.literal('DATE_IS_EQUAL'),
                                  z.literal('DATE_IS_AFTER'),
                                ])
                                .exactOptional(),
                            }),
                            z.object({
                              firstValue: z.string(),
                              operator: z
                                .union([
                                  z.literal('EXISTS'),
                                  z.literal('DOES_NOT_EXIST'),
                                  z.literal('BOOLEAN_IS_TRUE'),
                                  z.literal('BOOLEAN_IS_FALSE'),
                                  z.literal('LIST_IS_EMPTY'),
                                  z.literal('LIST_IS_NOT_EMPTY'),
                                ])
                                .exactOptional(),
                            }),
                          ]),
                        ),
                      ),
                      branchType: z.literal('CONDITION'),
                      branchName: z.string(),
                    }),
                    z.object({ branchType: z.literal('FALLBACK'), branchName: z.string() }),
                  ]),
                ),
                executionType: z.enum(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
              }),
            }),
          ),
        ]),
      })
      .meta({ description: 'Update Action' }),
    z
      .object({
        type: z.literal('ADD_ACTION'),
        request: z.object({
          parentStep: z.string(),
          stepLocationRelativeToParent: z
            .enum(['AFTER', 'INSIDE_LOOP', 'INSIDE_BRANCH'])
            .exactOptional(),
          branchIndex: z.number().exactOptional(),
          action: z.union([
            z.intersection(
              z.object({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('CODE'),
              }),
              z.object({
                settings: z.object({
                  customLogoUrl: z.string().exactOptional(),
                  sourceCode: z.object({ packageJson: z.string(), code: z.string() }),
                  input: z.record(z.string(), z.any()),
                  errorHandlingOptions: z
                    .object({
                      continueOnFailure: z
                        .object({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                      retryOnFailure: z
                        .object({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              }),
            ),
            z.intersection(
              z.object({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('LOOP_ON_ITEMS'),
              }),
              z.object({
                settings: z.object({
                  customLogoUrl: z.string().exactOptional(),
                  items: z.string(),
                }),
              }),
            ),
            z.intersection(
              z.object({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('PIECE'),
              }),
              z.object({
                settings: z.object({
                  customLogoUrl: z.string().exactOptional(),
                  propertySettings: z.record(
                    z.string(),
                    z.object({
                      type: z.enum(['MANUAL', 'DYNAMIC']),
                      schema: z.any().exactOptional(),
                    }),
                  ),
                  pieceName: z.string(),
                  pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                  actionName: z.string().exactOptional(),
                  input: z.record(z.string(), z.any()),
                  errorHandlingOptions: z
                    .object({
                      continueOnFailure: z
                        .object({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                      retryOnFailure: z
                        .object({ value: z.boolean().exactOptional() })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              }),
            ),
            z.intersection(
              z.object({
                name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: z.boolean(),
                displayName: z.string(),
                skip: z.boolean().exactOptional(),
                type: z.literal('ROUTER'),
              }),
              z.object({
                settings: z.object({
                  customLogoUrl: z.string().exactOptional(),
                  branches: z.array(
                    z.union([
                      z.object({
                        conditions: z.array(
                          z.array(
                            z.union([
                              z.object({
                                firstValue: z.string(),
                                secondValue: z.string(),
                                caseSensitive: z.boolean().exactOptional(),
                                operator: z
                                  .union([
                                    z.literal('TEXT_CONTAINS'),
                                    z.literal('TEXT_DOES_NOT_CONTAIN'),
                                    z.literal('TEXT_EXACTLY_MATCHES'),
                                    z.literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                    z.literal('TEXT_START_WITH'),
                                    z.literal('TEXT_DOES_NOT_START_WITH'),
                                    z.literal('TEXT_ENDS_WITH'),
                                    z.literal('TEXT_DOES_NOT_END_WITH'),
                                    z.literal('LIST_CONTAINS'),
                                    z.literal('LIST_DOES_NOT_CONTAIN'),
                                  ])
                                  .exactOptional(),
                              }),
                              z.object({
                                firstValue: z.string(),
                                secondValue: z.string(),
                                operator: z
                                  .union([
                                    z.literal('NUMBER_IS_GREATER_THAN'),
                                    z.literal('NUMBER_IS_LESS_THAN'),
                                    z.literal('NUMBER_IS_EQUAL_TO'),
                                  ])
                                  .exactOptional(),
                              }),
                              z.object({
                                firstValue: z.string(),
                                secondValue: z.string(),
                                operator: z
                                  .union([
                                    z.literal('DATE_IS_BEFORE'),
                                    z.literal('DATE_IS_EQUAL'),
                                    z.literal('DATE_IS_AFTER'),
                                  ])
                                  .exactOptional(),
                              }),
                              z.object({
                                firstValue: z.string(),
                                operator: z
                                  .union([
                                    z.literal('EXISTS'),
                                    z.literal('DOES_NOT_EXIST'),
                                    z.literal('BOOLEAN_IS_TRUE'),
                                    z.literal('BOOLEAN_IS_FALSE'),
                                    z.literal('LIST_IS_EMPTY'),
                                    z.literal('LIST_IS_NOT_EMPTY'),
                                  ])
                                  .exactOptional(),
                              }),
                            ]),
                          ),
                        ),
                        branchType: z.literal('CONDITION'),
                        branchName: z.string(),
                      }),
                      z.object({ branchType: z.literal('FALLBACK'), branchName: z.string() }),
                    ]),
                  ),
                  executionType: z.enum(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
                }),
              }),
            ),
          ]),
        }),
      })
      .meta({ description: 'Add Action' }),
    z
      .object({
        type: z.literal('UPDATE_TRIGGER'),
        request: z.union([
          z.object({
            name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
            valid: z.boolean(),
            displayName: z.string(),
            nextAction: z.any().exactOptional(),
            type: z.literal('EMPTY'),
            settings: z.any(),
          }),
          z.intersection(
            z.object({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              nextAction: z.any().exactOptional(),
              type: z.literal('PIECE_TRIGGER'),
            }),
            z.object({
              settings: z.object({
                propertySettings: z.record(
                  z.string(),
                  z.object({
                    type: z.enum(['MANUAL', 'DYNAMIC']),
                    schema: z.any().exactOptional(),
                  }),
                ),
                customLogoUrl: z.string().exactOptional(),
                pieceName: z.string(),
                pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                triggerName: z.string().exactOptional(),
                input: z.record(z.string(), z.any()),
              }),
            }),
          ),
        ]),
      })
      .meta({ description: 'Update Trigger' }),
    z
      .object({
        type: z.literal('CHANGE_FOLDER'),
        request: z.object({ folderId: z.union([z.string(), z.null()]).exactOptional() }),
      })
      .meta({ description: 'Change Folder' }),
    z
      .object({ type: z.literal('DUPLICATE_ACTION'), request: z.object({ stepName: z.string() }) })
      .meta({ description: 'Duplicate Action' }),
    z
      .object({
        type: z.literal('DELETE_BRANCH'),
        request: z.object({ branchIndex: z.number(), stepName: z.string() }),
      })
      .meta({ description: 'Delete Branch' }),
    z
      .object({
        type: z.literal('ADD_BRANCH'),
        request: z.object({
          branchIndex: z.number(),
          stepName: z.string(),
          conditions: z
            .array(
              z.array(
                z.union([
                  z.object({
                    firstValue: z.string(),
                    secondValue: z.string(),
                    caseSensitive: z.boolean().exactOptional(),
                    operator: z
                      .union([
                        z.literal('TEXT_CONTAINS'),
                        z.literal('TEXT_DOES_NOT_CONTAIN'),
                        z.literal('TEXT_EXACTLY_MATCHES'),
                        z.literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                        z.literal('TEXT_START_WITH'),
                        z.literal('TEXT_DOES_NOT_START_WITH'),
                        z.literal('TEXT_ENDS_WITH'),
                        z.literal('TEXT_DOES_NOT_END_WITH'),
                        z.literal('LIST_CONTAINS'),
                        z.literal('LIST_DOES_NOT_CONTAIN'),
                      ])
                      .exactOptional(),
                  }),
                  z.object({
                    firstValue: z.string(),
                    secondValue: z.string(),
                    operator: z
                      .union([
                        z.literal('NUMBER_IS_GREATER_THAN'),
                        z.literal('NUMBER_IS_LESS_THAN'),
                        z.literal('NUMBER_IS_EQUAL_TO'),
                      ])
                      .exactOptional(),
                  }),
                  z.object({
                    firstValue: z.string(),
                    secondValue: z.string(),
                    operator: z
                      .union([
                        z.literal('DATE_IS_BEFORE'),
                        z.literal('DATE_IS_EQUAL'),
                        z.literal('DATE_IS_AFTER'),
                      ])
                      .exactOptional(),
                  }),
                  z.object({
                    firstValue: z.string(),
                    operator: z
                      .union([
                        z.literal('EXISTS'),
                        z.literal('DOES_NOT_EXIST'),
                        z.literal('BOOLEAN_IS_TRUE'),
                        z.literal('BOOLEAN_IS_FALSE'),
                        z.literal('LIST_IS_EMPTY'),
                        z.literal('LIST_IS_NOT_EMPTY'),
                      ])
                      .exactOptional(),
                  }),
                ]),
              ),
            )
            .exactOptional(),
          branchName: z.string(),
        }),
      })
      .meta({ description: 'Add Branch' }),
    z
      .object({
        type: z.literal('DUPLICATE_BRANCH'),
        request: z.object({ branchIndex: z.number(), stepName: z.string() }),
      })
      .meta({ description: 'Duplicate Branch' }),
    z
      .object({
        type: z.literal('SET_SKIP_ACTION'),
        request: z.object({ names: z.array(z.string()), skip: z.boolean() }),
      })
      .meta({ description: 'Skip Action' }),
    z
      .object({
        type: z.literal('UPDATE_METADATA'),
        request: z.object({
          metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
        }),
      })
      .meta({ description: 'Update Metadata' }),
    z.object({
      type: z.literal('MOVE_BRANCH'),
      request: z.object({
        sourceBranchIndex: z.number(),
        targetBranchIndex: z.number(),
        stepName: z.string(),
      }),
    }),
    z.object({
      type: z.literal('SAVE_SAMPLE_DATA'),
      request: z.object({
        stepName: z.string(),
        payload: z.any(),
        type: z.enum(['INPUT', 'OUTPUT']),
      }),
    }),
    z
      .object({
        type: z.literal('UPDATE_MINUTES_SAVED'),
        request: z.object({ timeSavedPerRun: z.union([z.number(), z.null()]).exactOptional() }),
      })
      .meta({ description: 'Update Minutes Saved' }),
    z
      .object({ type: z.literal('UPDATE_OWNER'), request: z.object({ ownerId: z.string() }) })
      .meta({ description: 'Update Owner' }),
    z
      .object({
        type: z.literal('UPDATE_NOTE'),
        request: z.object({
          id: z.string(),
          content: z.string(),
          ownerId: z.union([z.string(), z.null()]).exactOptional(),
          color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
          position: z.object({ x: z.number(), y: z.number() }),
          size: z.object({ width: z.number(), height: z.number() }),
        }),
      })
      .meta({ description: 'Update Note' }),
    z
      .object({ type: z.literal('DELETE_NOTE'), request: z.object({ id: z.string() }) })
      .meta({ description: 'Delete Note' }),
    z
      .object({
        type: z.literal('ADD_NOTE'),
        request: z.object({
          id: z.string(),
          content: z.string(),
          color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
          position: z.object({ x: z.number(), y: z.number() }),
          size: z.object({ width: z.number(), height: z.number() }),
        }),
      })
      .meta({ description: 'Add Note' }),
    z
      .object({
        type: z.literal('UPDATE_SAMPLE_DATA_INFO'),
        request: z.object({
          stepName: z.string(),
          sampleDataSettings: z
            .union([
              z.object({
                sampleDataFileId: z.string().exactOptional(),
                sampleDataInputFileId: z.string().exactOptional(),
              }),
              z.null(),
            ])
            .exactOptional(),
        }),
      })
      .meta({ description: 'Update Sample Data Info' }),
  ]),
})

export const deleteV1FlowsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  response: z.any(),
})

export const getV1FlowsIdTemplateHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  query: z.object({ versionId: z.string().exactOptional() }),
  response: z.strictObject({
    name: z.string(),
    type: z.enum(['OFFICIAL', 'SHARED', 'CUSTOM']),
    summary: z.string(),
    description: z.string(),
    tags: z.array(
      z.strictObject({
        title: z.string(),
        color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
        icon: z.string().exactOptional(),
      }),
    ),
    blogUrl: z.union([z.string(), z.null()]).exactOptional(),
    metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    author: z.string(),
    categories: z.array(z.string()),
    pieces: z.array(z.string()),
    flows: z
      .array(
        z.strictObject({
          displayName: z.string(),
          trigger: z.union([
            z.strictObject({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              nextAction: z.any().exactOptional(),
              lastUpdatedDate: z.string(),
              type: z.literal('PIECE_TRIGGER'),
              settings: z.strictObject({
                sampleData: z
                  .strictObject({
                    sampleDataFileId: z.string().exactOptional(),
                    sampleDataInputFileId: z.string().exactOptional(),
                    lastTestDate: z.string().exactOptional(),
                  })
                  .exactOptional(),
                propertySettings: z.record(
                  z.string(),
                  z.strictObject({
                    type: z.enum(['MANUAL', 'DYNAMIC']),
                    schema: z.any().exactOptional(),
                  }),
                ),
                customLogoUrl: z.string().exactOptional(),
                pieceName: z.string(),
                pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                triggerName: z.string().exactOptional(),
                input: z.record(z.string(), z.any()),
              }),
            }),
            z.strictObject({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              nextAction: z.any().exactOptional(),
              lastUpdatedDate: z.string(),
              type: z.literal('EMPTY'),
              settings: z.any(),
            }),
          ]),
          valid: z.boolean(),
          schemaVersion: z.union([z.string(), z.null()]).exactOptional(),
          description: z.string().exactOptional(),
          notes: z
            .array(
              z.strictObject({
                id: z.string(),
                content: z.string(),
                ownerId: z.union([z.string(), z.null()]).exactOptional(),
                color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                position: z.strictObject({ x: z.number(), y: z.number() }),
                size: z.strictObject({ width: z.number(), height: z.number() }),
                createdAt: z.string(),
                updatedAt: z.string(),
              }),
            )
            .exactOptional(),
        }),
      )
      .exactOptional(),
    tables: z
      .array(
        z.strictObject({
          name: z.string(),
          externalId: z.string(),
          fields: z.array(
            z.strictObject({
              name: z.string(),
              type: z.string(),
              data: z
                .union([
                  z.strictObject({ options: z.array(z.strictObject({ value: z.string() })) }),
                  z.null(),
                ])
                .exactOptional(),
              externalId: z.string(),
            }),
          ),
          status: z.union([z.string(), z.null()]).exactOptional(),
          trigger: z.union([z.string(), z.null()]).exactOptional(),
          data: z
            .union([
              z.strictObject({
                type: z.literal('CSV'),
                rows: z.array(z.array(z.strictObject({ fieldId: z.string(), value: z.string() }))),
              }),
              z.null(),
            ])
            .exactOptional(),
        }),
      )
      .exactOptional(),
    status: z.enum(['PUBLISHED', 'ARCHIVED']),
  }),
})

export const postV1SampleDataTestStepHandler = defineHandler({
  json: z.object({ projectId: z.string(), flowVersionId: z.string(), stepName: z.string() }),
})

export const getV1SampleDataHandler = defineHandler({
  query: z.object({
    flowId: z.string(),
    flowVersionId: z.string(),
    stepName: z.string(),
    projectId: z.string(),
    type: z.enum(['INPUT', 'OUTPUT']),
  }),
})

export const getV1FlowRunsHandler = defineHandler({
  query: z.object({
    flowId: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)),
      )
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    createdAfter: z.string().exactOptional(),
    createdBefore: z.string().exactOptional(),
    projectId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
    failedStepName: z.string().exactOptional(),
    flowRunIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)),
      )
      .exactOptional(),
    includeArchived: z.stringbool(),
  }),
  response: z.strictObject({
    data: z.array(
      z.strictObject({
        id: z.string(),
        created: z.string(),
        updated: z.string(),
        projectId: z.string(),
        flowId: z.string(),
        parentRunId: z.string().exactOptional(),
        failParentOnFailure: z.boolean(),
        triggeredBy: z.string().exactOptional(),
        tags: z.array(z.string()).exactOptional(),
        flowVersionId: z.string(),
        flowVersion: z.strictObject({ displayName: z.string().exactOptional() }).exactOptional(),
        logsFileId: z.union([z.string(), z.null()]).exactOptional(),
        status: z.enum([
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
        startTime: z.union([z.string(), z.null()]).exactOptional(),
        finishTime: z.union([z.string(), z.null()]).exactOptional(),
        environment: z.enum(['PRODUCTION', 'TESTING']),
        failedStep: z.strictObject({ name: z.string(), displayName: z.string() }).exactOptional(),
        stepNameToTest: z.string().exactOptional(),
        archivedAt: z.union([z.string(), z.null()]).exactOptional(),
        stepsCount: z.number().exactOptional(),
      }),
    ),
    next: z.union([z.string(), z.null()]).exactOptional(),
    previous: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export const getV1FlowRunsCountByStatusHandler = defineHandler({
  query: z.object({
    projectId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
    createdAfter: z.string().exactOptional(),
    createdBefore: z.string().exactOptional(),
  }),
  response: z.strictObject({
    data: z.array(
      z.strictObject({
        status: z.enum([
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
        count: z.number(),
      }),
    ),
  }),
})

export const getV1FlowRunsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  response: FlowRunSchema,
})

export const postV1FlowRunsCancelHandler = defineHandler({
  json: z.object({
    projectId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
    flowRunIds: z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)).exactOptional(),
    excludeFlowRunIds: z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)).exactOptional(),
    status: z.array(z.union([z.literal('PAUSED'), z.literal('QUEUED')])).exactOptional(),
    flowId: z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)).exactOptional(),
    createdAfter: z.string().exactOptional(),
    createdBefore: z.string().exactOptional(),
  }),
})

export const getV1AppConnectionsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    projectId: z.string(),
    scope: z.enum(['PROJECT', 'PLATFORM']).exactOptional(),
    pieceName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    displayName: z.string().exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['ACTIVE', 'MISSING', 'ERROR'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: z.strictObject({
    data: z.array(AppConnectionSchema),
    next: z.union([z.string(), z.null()]).exactOptional(),
    previous: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export const postV1AppConnectionsHandler = defineHandler({
  json: z.union([
    z
      .object({
        externalId: z.string(),
        displayName: z.string(),
        pieceName: z.string(),
        projectId: z.string(),
        metadata: z.record(z.string(), z.any()).exactOptional(),
        pieceVersion: z.string().exactOptional(),
        type: z.literal('SECRET_TEXT'),
        value: z.object({ type: z.literal('SECRET_TEXT'), secret_text: z.string().min(1) }),
      })
      .meta({ description: 'Secret Text' }),
    z
      .object({
        externalId: z.string(),
        displayName: z.string(),
        pieceName: z.string(),
        projectId: z.string(),
        metadata: z.record(z.string(), z.any()).exactOptional(),
        pieceVersion: z.string().exactOptional(),
        type: z.literal('OAUTH2'),
        value: z.object({
          client_id: z.string().min(1),
          code: z.string().min(1),
          code_challenge: z.string().exactOptional(),
          scope: z.string(),
          authorization_method: z.enum(['HEADER', 'BODY']).exactOptional(),
          client_secret: z.string().min(1),
          grant_type: z.enum(['authorization_code', 'client_credentials']).exactOptional(),
          props: z.record(z.string(), z.any()).exactOptional(),
          redirect_url: z.string().min(1),
          type: z.literal('OAUTH2'),
        }),
      })
      .meta({ description: 'OAuth2' }),
    z
      .object({
        externalId: z.string(),
        displayName: z.string(),
        pieceName: z.string(),
        projectId: z.string(),
        metadata: z.record(z.string(), z.any()).exactOptional(),
        pieceVersion: z.string().exactOptional(),
        type: z.literal('CLOUD_OAUTH2'),
        value: z.object({
          client_id: z.string().min(1),
          code: z.string().min(1),
          code_challenge: z.string().exactOptional(),
          scope: z.string(),
          authorization_method: z.enum(['HEADER', 'BODY']).exactOptional(),
          props: z.record(z.string(), z.any()).exactOptional(),
          type: z.literal('CLOUD_OAUTH2'),
        }),
      })
      .meta({ description: 'Cloud OAuth2' }),
    z
      .object({
        externalId: z.string(),
        displayName: z.string(),
        pieceName: z.string(),
        projectId: z.string(),
        metadata: z.record(z.string(), z.any()).exactOptional(),
        pieceVersion: z.string().exactOptional(),
        type: z.literal('PLATFORM_OAUTH2'),
        value: z.object({
          client_id: z.string().min(1),
          code: z.string().min(1),
          code_challenge: z.string().exactOptional(),
          scope: z.string(),
          authorization_method: z.enum(['HEADER', 'BODY']).exactOptional(),
          props: z.record(z.string(), z.any()).exactOptional(),
          type: z.literal('PLATFORM_OAUTH2'),
          redirect_url: z.string().min(1),
        }),
      })
      .meta({ description: 'Platform OAuth2' }),
    z
      .object({
        externalId: z.string(),
        displayName: z.string(),
        pieceName: z.string(),
        projectId: z.string(),
        metadata: z.record(z.string(), z.any()).exactOptional(),
        pieceVersion: z.string().exactOptional(),
        type: z.literal('BASIC_AUTH'),
        value: z.object({
          username: z.string().min(1),
          password: z.string().min(1),
          type: z.literal('BASIC_AUTH'),
        }),
      })
      .meta({ description: 'Basic Auth' }),
    z
      .object({
        externalId: z.string(),
        displayName: z.string(),
        pieceName: z.string(),
        projectId: z.string(),
        metadata: z.record(z.string(), z.any()).exactOptional(),
        pieceVersion: z.string().exactOptional(),
        type: z.literal('CUSTOM_AUTH'),
        value: z.object({ type: z.literal('CUSTOM_AUTH'), props: z.record(z.string(), z.any()) }),
      })
      .meta({ description: 'Custom Auth' }),
    z
      .object({
        externalId: z.string(),
        displayName: z.string(),
        pieceName: z.string(),
        projectId: z.string(),
        metadata: z.record(z.string(), z.any()).exactOptional(),
        pieceVersion: z.string().exactOptional(),
        type: z.literal('NO_AUTH'),
        value: z.object({ type: z.literal('NO_AUTH') }),
      })
      .meta({ description: 'No Auth' }),
    z
      .object({
        externalId: z.string(),
        displayName: z.string(),
        pieceName: z.string(),
        projectId: z.string(),
        metadata: z.record(z.string(), z.any()).exactOptional(),
        pieceVersion: z.string().exactOptional(),
        type: z.literal('PLACEHOLDER'),
      })
      .meta({ description: 'Placeholder' }),
  ]),
})

export const getV1AppConnectionsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  response: AppConnectionSchema,
})

export const postV1AppConnectionsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  json: z.object({
    displayName: z.string().min(1),
    metadata: z.record(z.string(), z.any()).exactOptional(),
  }),
})

export const deleteV1AppConnectionsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  response: z.any(),
})

export const getV1AppConnectionsOwnersHandler = defineHandler({
  query: z.object({ projectId: z.string() }),
  response: z.strictObject({
    data: z.array(
      z.strictObject({ firstName: z.string(), lastName: z.string(), email: z.string() }),
    ),
    next: z.union([z.string(), z.null()]).exactOptional(),
    previous: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export const postV1AppConnectionsReplaceHandler = defineHandler({
  json: z.object({
    sourceAppConnectionId: z.string(),
    targetAppConnectionId: z.string(),
    projectId: z.string(),
  }),
  response: z.any(),
})

export const postV1AppConnectionsOauth2AuthorizationUrlHandler = defineHandler({
  json: z.object({
    pieceName: z.string(),
    pieceVersion: z.string().exactOptional(),
    projectId: z.string().exactOptional(),
    clientId: z.string(),
    redirectUrl: z.string(),
    props: z.record(z.string(), z.any()).exactOptional(),
  }),
  response: z.strictObject({
    authorizationUrl: z.string(),
    codeVerifier: z.string().exactOptional(),
  }),
})

export const getV1VariablesHandler = defineHandler({
  query: z.object({
    projectId: z.string(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
  }),
  response: z.strictObject({
    data: z.array(VariableSchema),
    next: z.union([z.string(), z.null()]).exactOptional(),
    previous: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export const postV1VariablesHandler = defineHandler({
  json: z.object({
    projectId: z.string(),
    name: z
      .string()
      .regex(/^[a-zA-Z0-9_]+$/)
      .min(1),
    value: z.string().min(1),
    metadata: z.record(z.string(), z.any()).exactOptional(),
  }),
  response: VariableSchema,
})

export const postV1VariablesIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  json: z.object({
    value: z.string().min(1).exactOptional(),
    metadata: z.record(z.string(), z.any()).exactOptional(),
  }),
  response: VariableSchema,
})

export const deleteV1VariablesIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  response: z.any(),
})

export const getV1PlatformsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  response: z.strictObject({
    federatedAuthProviders: z
      .union([
        z.strictObject({ saml: z.union([z.strictObject({}), z.null()]).exactOptional() }),
        z.null(),
      ])
      .exactOptional(),
    plan: z.strictObject({
      plan: z.union([z.string(), z.null()]).exactOptional(),
      includedAiCredits: z.number(),
      lastFreeAiCreditsRenewalDate: z.union([z.string(), z.null()]).exactOptional(),
      tablesEnabled: z.boolean(),
      eventStreamingEnabled: z.boolean(),
      aiCreditsAutoTopUpState: z.enum(['enabled', 'disabled']),
      aiCreditsAutoTopUpThreshold: z.union([z.number(), z.null()]).exactOptional(),
      aiCreditsAutoTopUpCreditsToAdd: z.union([z.number(), z.null()]).exactOptional(),
      maxAutoTopUpCreditsMonthly: z.union([z.number(), z.null()]).exactOptional(),
      environmentsEnabled: z.boolean(),
      analyticsEnabled: z.boolean(),
      showPoweredBy: z.boolean(),
      auditLogEnabled: z.boolean(),
      embeddingEnabled: z.boolean(),
      agentsEnabled: z.boolean(),
      aiProvidersEnabled: z.boolean(),
      chatEnabled: z.boolean(),
      managePiecesEnabled: z.boolean(),
      manageTemplatesEnabled: z.boolean(),
      customAppearanceEnabled: z.boolean(),
      teamProjectsLimit: z.enum(['NONE', 'ONE', 'UNLIMITED']),
      projectRolesEnabled: z.boolean(),
      globalConnectionsEnabled: z.boolean(),
      customRolesEnabled: z.boolean(),
      apiKeysEnabled: z.boolean(),
      ssoEnabled: z.boolean(),
      secretManagersEnabled: z.boolean(),
      scimEnabled: z.boolean(),
      licenseKey: z.union([z.string(), z.null()]).exactOptional(),
      licenseExpiresAt: z.union([z.string(), z.null()]).exactOptional(),
      stripeCustomerId: z.union([z.string(), z.null()]).exactOptional(),
      stripeSubscriptionId: z.union([z.string(), z.null()]).exactOptional(),
      stripeSubscriptionStatus: z.union([z.string(), z.null()]).exactOptional(),
      stripeSubscriptionStartDate: z.union([z.number(), z.null()]).exactOptional(),
      stripeSubscriptionEndDate: z.union([z.number(), z.null()]).exactOptional(),
      stripeSubscriptionCancelDate: z.union([z.number(), z.null()]).exactOptional(),
      projectsLimit: z.union([z.number(), z.null()]).exactOptional(),
      activeFlowsLimit: z.union([z.number(), z.null()]).exactOptional(),
      dedicatedWorkers: z
        .union([z.strictObject({ trustedEnvironment: z.boolean() }), z.null()])
        .exactOptional(),
      canary: z.boolean(),
      customDomainsEnabled: z.boolean(),
      workerGroupId: z.union([z.string(), z.null()]).exactOptional(),
    }),
    usage: z
      .strictObject({
        totalAiCreditsUsed: z.number(),
        totalAiCreditsUsedThisMonth: z.number(),
        aiCreditsRemaining: z.number(),
        aiCreditsLimit: z.number(),
        activeFlows: z.number(),
      })
      .exactOptional(),
    id: z.string(),
    created: z.string(),
    updated: z.string(),
    ownerId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
    name: z.string(),
    primaryColor: z.string(),
    logoIconUrl: z.string(),
    fullLogoUrl: z.string(),
    favIconUrl: z.string(),
    filteredPieceNames: z.array(z.string()),
    filteredPieceBehavior: z.enum(['ALLOWED', 'BLOCKED']),
    cloudAuthEnabled: z.boolean(),
    googleAuthEnabled: z.boolean(),
    enforceAllowedAuthDomains: z.boolean(),
    allowedAuthDomains: z.array(z.string()),
    allowedEmbedOrigins: z.array(z.string()),
    ssoDomain: z.union([z.string(), z.null()]).exactOptional(),
    ssoDomainVerification: z
      .union([
        z.strictObject({
          status: z.enum(['PENDING_VERIFICATION', 'VERIFIED']),
          record: z.strictObject({ type: z.literal('TXT'), name: z.string(), value: z.string() }),
          createdAt: z.string(),
        }),
        z.null(),
      ])
      .exactOptional(),
    emailAuthEnabled: z.boolean(),
    pinnedPieces: z.array(z.string()),
  }),
})

export const getV1ProjectsProjectIdMcpServerHandler = defineHandler({
  param: z.object({ projectId: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
})

export const postV1ProjectsProjectIdMcpServerHandler = defineHandler({
  param: z.object({ projectId: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  json: z.object({ disabledTools: z.array(z.string()).exactOptional() }),
})

export const postV1ProjectsProjectIdMcpServerRotateHandler = defineHandler({
  param: z.object({ projectId: z.string() }),
})

export const getV1McpServerHandler = defineHandler({})

export const postV1McpServerHandler = defineHandler({
  json: z.object({ disabledTools: z.array(z.string()).exactOptional() }),
})

export const postV1McpServerRotateHandler = defineHandler({})

export const postV1McpOauthApproveHandler = defineHandler({
  json: z.object({ authRequestId: z.string(), projectId: z.string().exactOptional() }),
})

export const postV1ProjectsProjectIdAgentToolsMcpValidateHandler = defineHandler({
  param: z.object({ projectId: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  json: z.object({
    type: z.literal('MCP'),
    toolName: z.string().min(1),
    serverUrl: z.url(),
    protocol: z.enum(['sse', 'streamable-http', 'http']),
    auth: z.xor([
      z.object({ type: z.literal('none') }),
      z.object({ type: z.literal('access_token'), accessToken: z.string() }),
      z.object({ type: z.literal('api_key'), apiKey: z.string(), apiKeyHeader: z.string() }),
      z.object({ type: z.literal('headers'), headers: z.record(z.string(), z.string()) }),
    ]),
  }),
})

export const getV1UsersHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    externalId: z.string().exactOptional(),
  }),
  response: z.strictObject({
    data: z.array(UserSchema),
    next: z.union([z.string(), z.null()]).exactOptional(),
    previous: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export const getV1UsersIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  response: z.strictObject({
    id: z.string(),
    email: z.string(),
    firstName: z.string(),
    status: z.enum(['ACTIVE', 'INACTIVE']),
    externalId: z.union([z.string(), z.null()]).exactOptional(),
    platformId: z.union([z.string(), z.null()]).exactOptional(),
    platformRole: z.enum(['ADMIN', 'MEMBER', 'OPERATOR']),
    lastName: z.string(),
    created: z.string(),
    updated: z.string(),
    lastActiveDate: z.union([z.string(), z.null()]).exactOptional(),
    imageUrl: z.union([z.string(), z.null()]).exactOptional(),
    badges: z.array(z.strictObject({ name: z.string(), created: z.string() })),
  }),
})

export const postV1UsersIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  json: z.object({
    status: z.enum(['ACTIVE', 'INACTIVE']).exactOptional(),
    platformRole: z.enum(['ADMIN', 'MEMBER', 'OPERATOR']).exactOptional(),
    externalId: z.string().exactOptional(),
  }),
  response: UserSchema,
})

export const deleteV1UsersIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  response: z.any(),
})

export const getV1UserInvitationsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    type: z.enum(['PLATFORM', 'PROJECT']),
    projectId: z
      .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
      .exactOptional(),
    status: z.enum(['PENDING', 'ACCEPTED']).exactOptional(),
  }),
  response: z.strictObject({
    data: z.array(UserInvitationSchema),
    next: z.union([z.string(), z.null()]).exactOptional(),
    previous: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export const postV1UserInvitationsHandler = defineHandler({
  json: z.union([
    z.object({
      type: z.literal('PROJECT'),
      email: z.string(),
      projectId: z.string(),
      projectRole: z.string(),
    }),
    z.object({
      type: z.literal('PLATFORM'),
      email: z.string(),
      platformRole: z.enum(['ADMIN', 'MEMBER', 'OPERATOR']),
    }),
  ]),
  response: z.strictObject({
    id: z.string(),
    created: z.string(),
    updated: z.string(),
    email: z.string(),
    status: z.enum(['PENDING', 'ACCEPTED']),
    type: z.enum(['PLATFORM', 'PROJECT']),
    platformId: z.string(),
    platformRole: z.union([z.enum(['ADMIN', 'MEMBER', 'OPERATOR']), z.null()]).exactOptional(),
    projectId: z.union([z.string(), z.null()]).exactOptional(),
    projectRoleId: z.union([z.string(), z.null()]).exactOptional(),
    projectRole: z
      .union([
        z.strictObject({
          id: z.string(),
          created: z.string(),
          updated: z.string(),
          name: z.string(),
          permissions: z.array(z.string()),
          platformId: z.union([z.string(), z.null()]).exactOptional(),
          type: z.string(),
          userCount: z.number().exactOptional(),
        }),
        z.null(),
      ])
      .exactOptional(),
    link: z.string().exactOptional(),
  }),
})

export const deleteV1UserInvitationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.any(),
})

export const getV1WorkerMachinesQueueMetricsHandler = defineHandler({
  response: z.strictObject({
    queues: z.array(z.strictObject({ name: z.string(), waiting: z.number(), active: z.number() })),
  }),
})

export const getV1TablesIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  response: z.strictObject({
    id: z.string(),
    created: z.string(),
    updated: z.string(),
    name: z.string(),
    folderId: z.union([z.string(), z.null()]).exactOptional(),
    projectId: z.string(),
    externalId: z.string(),
    status: z.union([z.enum(['ENABLED', 'DISABLED']), z.null()]).exactOptional(),
    trigger: z.union([z.enum(['ON_NEW_RECORD', 'ON_UPDATE_RECORD']), z.null()]).exactOptional(),
  }),
})

export const postV1TablesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    name: z.string().exactOptional(),
    trigger: z.enum(['ON_NEW_RECORD', 'ON_UPDATE_RECORD']).exactOptional(),
    status: z.enum(['ENABLED', 'DISABLED']).exactOptional(),
    folderId: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export const deleteV1TablesIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  response: z.any(),
})

export const getV1TablesHandler = defineHandler({
  query: z.object({
    projectId: z.string(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    name: z.string().exactOptional(),
    externalIds: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    folderId: z.string().exactOptional(),
  }),
  response: z.strictObject({
    data: z.array(
      z.strictObject({
        id: z.string(),
        created: z.string(),
        updated: z.string(),
        name: z.string(),
        folderId: z.union([z.string(), z.null()]).exactOptional(),
        projectId: z.string(),
        externalId: z.string(),
        status: z.union([z.enum(['ENABLED', 'DISABLED']), z.null()]).exactOptional(),
        trigger: z.union([z.enum(['ON_NEW_RECORD', 'ON_UPDATE_RECORD']), z.null()]).exactOptional(),
      }),
    ),
    next: z.union([z.string(), z.null()]).exactOptional(),
    previous: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export const getV1TablesIdTemplateHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  response: z.strictObject({
    name: z.string(),
    type: z.enum(['OFFICIAL', 'SHARED', 'CUSTOM']),
    summary: z.string(),
    description: z.string(),
    tags: z.array(
      z.strictObject({
        title: z.string(),
        color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
        icon: z.string().exactOptional(),
      }),
    ),
    blogUrl: z.union([z.string(), z.null()]).exactOptional(),
    metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    author: z.string(),
    categories: z.array(z.string()),
    pieces: z.array(z.string()),
    flows: z
      .array(
        z.strictObject({
          displayName: z.string(),
          trigger: z.union([
            z.strictObject({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              nextAction: z.any().exactOptional(),
              lastUpdatedDate: z.string(),
              type: z.literal('PIECE_TRIGGER'),
              settings: z.strictObject({
                sampleData: z
                  .strictObject({
                    sampleDataFileId: z.string().exactOptional(),
                    sampleDataInputFileId: z.string().exactOptional(),
                    lastTestDate: z.string().exactOptional(),
                  })
                  .exactOptional(),
                propertySettings: z.record(
                  z.string(),
                  z.strictObject({
                    type: z.enum(['MANUAL', 'DYNAMIC']),
                    schema: z.any().exactOptional(),
                  }),
                ),
                customLogoUrl: z.string().exactOptional(),
                pieceName: z.string(),
                pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                triggerName: z.string().exactOptional(),
                input: z.record(z.string(), z.any()),
              }),
            }),
            z.strictObject({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              nextAction: z.any().exactOptional(),
              lastUpdatedDate: z.string(),
              type: z.literal('EMPTY'),
              settings: z.any(),
            }),
          ]),
          valid: z.boolean(),
          schemaVersion: z.union([z.string(), z.null()]).exactOptional(),
          description: z.string().exactOptional(),
          notes: z
            .array(
              z.strictObject({
                id: z.string(),
                content: z.string(),
                ownerId: z.union([z.string(), z.null()]).exactOptional(),
                color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                position: z.strictObject({ x: z.number(), y: z.number() }),
                size: z.strictObject({ width: z.number(), height: z.number() }),
                createdAt: z.string(),
                updatedAt: z.string(),
              }),
            )
            .exactOptional(),
        }),
      )
      .exactOptional(),
    tables: z
      .array(
        z.strictObject({
          name: z.string(),
          externalId: z.string(),
          fields: z.array(
            z.strictObject({
              name: z.string(),
              type: z.string(),
              data: z
                .union([
                  z.strictObject({ options: z.array(z.strictObject({ value: z.string() })) }),
                  z.null(),
                ])
                .exactOptional(),
              externalId: z.string(),
            }),
          ),
          status: z.union([z.string(), z.null()]).exactOptional(),
          trigger: z.union([z.string(), z.null()]).exactOptional(),
          data: z
            .union([
              z.strictObject({
                type: z.literal('CSV'),
                rows: z.array(z.array(z.strictObject({ fieldId: z.string(), value: z.string() }))),
              }),
              z.null(),
            ])
            .exactOptional(),
        }),
      )
      .exactOptional(),
    status: z.enum(['PUBLISHED', 'ARCHIVED']),
  }),
})

export const getV1TablesCountHandler = defineHandler({
  query: z.object({ projectId: z.string(), folderId: z.string().exactOptional() }),
  response: z.number(),
})

export const getV1TablesIdExportHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.strictObject({
    fields: z.array(z.strictObject({ id: z.string(), name: z.string() })),
    rows: z.array(z.record(z.string(), z.string())),
    name: z.string(),
  }),
})

export const postV1TablesIdWebhooksHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    events: z.array(z.enum(['RECORD_CREATED', 'RECORD_UPDATED', 'RECORD_DELETED'])),
    webhookUrl: z.string(),
    flowId: z.string(),
  }),
})

export const deleteV1TablesIdWebhooksWebhookIdHandler = defineHandler({
  param: z.object({ id: z.string(), webhookId: z.string() }),
})

export const postV1TablesIdClearHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  response: z.any(),
})

export const postV1RecordsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    cells: z
      .array(z.object({ fieldId: z.string(), value: z.union([z.string(), z.null()]) }))
      .exactOptional(),
    tableId: z.string(),
    agentUpdate: z.boolean().exactOptional(),
  }),
  response: z.strictObject({
    id: z.string(),
    created: z.string(),
    updated: z.string(),
    tableId: z.string(),
    projectId: z.string(),
    cells: z.record(
      z.string(),
      z.strictObject({
        updated: z.string(),
        created: z.string(),
        value: z.any(),
        fieldName: z.string(),
      }),
    ),
  }),
})

export const getV1RecordsHandler = defineHandler({
  query: z.object({
    tableId: z.string(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    filters: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.union([
            z.object({ fieldId: z.string(), operator: z.literal('eq'), value: z.string() }),
            z.object({ fieldId: z.string(), operator: z.literal('neq'), value: z.string() }),
            z.object({ fieldId: z.string(), operator: z.literal('gt'), value: z.string() }),
            z.object({ fieldId: z.string(), operator: z.literal('gte'), value: z.string() }),
            z.object({ fieldId: z.string(), operator: z.literal('lt'), value: z.string() }),
            z.object({ fieldId: z.string(), operator: z.literal('lte'), value: z.string() }),
            z.object({ fieldId: z.string(), operator: z.literal('co'), value: z.string() }),
            z.object({ fieldId: z.string(), operator: z.literal('exists') }),
            z.object({ fieldId: z.string(), operator: z.literal('not_exists') }),
          ]),
        ),
      )
      .exactOptional(),
  }),
  response: z.strictObject({
    data: z.array(
      z.strictObject({
        id: z.string(),
        created: z.string(),
        updated: z.string(),
        tableId: z.string(),
        projectId: z.string(),
        cells: z.record(
          z.string(),
          z.strictObject({
            updated: z.string(),
            created: z.string(),
            value: z.any(),
            fieldName: z.string(),
          }),
        ),
      }),
    ),
    next: z.union([z.string(), z.null()]).exactOptional(),
    previous: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export const deleteV1RecordsHandler = defineHandler({
  json: z.object({ tableId: z.string(), ids: z.array(z.string()) }),
  response: z.array(
    z.strictObject({
      id: z.string(),
      created: z.string(),
      updated: z.string(),
      tableId: z.string(),
      projectId: z.string(),
      cells: z.record(
        z.string(),
        z.strictObject({
          updated: z.string(),
          created: z.string(),
          value: z.any(),
          fieldName: z.string(),
        }),
      ),
    }),
  ),
})

export const getV1KnowledgeBaseFilesHandler = defineHandler({
  query: z.object({ projectId: z.string() }),
})

export const postV1KnowledgeBaseFilesHandler = defineHandler({
  json: z.object({ fileId: z.string(), displayName: z.string() }),
  response: z.strictObject({ id: z.string() }),
})

export const postV1KnowledgeBaseFilesUploadHandler = defineHandler({
  query: z.object({ projectId: z.string() }),
  form: z.object({
    file: z.object({
      filename: z.string(),
      data: z.any(),
      type: z.literal('file'),
      mimetype: z.string().exactOptional(),
    }),
    displayName: z.string(),
  }),
})

export const deleteV1KnowledgeBaseFilesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ projectId: z.string() }),
})

export const getV1KnowledgeBaseFilesIdChunksCountHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postV1KnowledgeBaseFilesIdExtractChunksHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postV1KnowledgeBaseFilesIdStoreChunksHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    chunks: z.array(
      z.object({
        id: z.string().exactOptional(),
        content: z.string().exactOptional(),
        embedding: z.array(z.number()).length(768).exactOptional(),
        chunkIndex: z.number().exactOptional(),
        metadata: z.record(z.string(), z.any()).exactOptional(),
      }),
    ),
  }),
})

export const getV1KnowledgeBaseFilesIdChunksHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ embedded: z.enum(['true', 'false']).exactOptional() }),
})

export const postV1KnowledgeBaseFilesSearchHandler = defineHandler({
  json: z.object({
    knowledgeBaseFileIds: z.array(z.string()),
    queryEmbedding: z.array(z.number()).length(768),
    limit: z.int().min(1).max(100).default(5).exactOptional(),
    similarityThreshold: z.number().min(0).max(1).exactOptional(),
  }),
})

export const getV1TemplatesIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const postV1TemplatesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    name: z.string().exactOptional(),
    summary: z.string().exactOptional(),
    description: z.string().exactOptional(),
    tags: z
      .array(
        z.object({
          title: z.string(),
          color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
          icon: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    blogUrl: z.string().exactOptional(),
    metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    status: z.enum(['PUBLISHED', 'ARCHIVED']).exactOptional(),
    categories: z.array(z.string()).exactOptional(),
    flows: z
      .array(
        z.object({
          displayName: z.string(),
          trigger: z.union([
            z.object({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              nextAction: z.any().exactOptional(),
              lastUpdatedDate: z.string(),
              type: z.literal('PIECE_TRIGGER'),
              settings: z.object({
                sampleData: z
                  .object({
                    sampleDataFileId: z.string().exactOptional(),
                    sampleDataInputFileId: z.string().exactOptional(),
                    lastTestDate: z.string().exactOptional(),
                  })
                  .exactOptional(),
                propertySettings: z.record(
                  z.string(),
                  z.object({
                    type: z.enum(['MANUAL', 'DYNAMIC']),
                    schema: z.any().exactOptional(),
                  }),
                ),
                customLogoUrl: z.string().exactOptional(),
                pieceName: z.string(),
                pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                triggerName: z.string().exactOptional(),
                input: z.record(z.string(), z.any()),
              }),
            }),
            z.object({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              nextAction: z.any().exactOptional(),
              lastUpdatedDate: z.string(),
              type: z.literal('EMPTY'),
              settings: z.any(),
            }),
          ]),
          valid: z.boolean(),
          schemaVersion: z.union([z.string(), z.null()]).exactOptional(),
          description: z.string().exactOptional(),
          notes: z
            .array(
              z.object({
                id: z.string(),
                content: z.string(),
                ownerId: z.union([z.string(), z.null()]).exactOptional(),
                color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                position: z.object({ x: z.number(), y: z.number() }),
                size: z.object({ width: z.number(), height: z.number() }),
                createdAt: z.string(),
                updatedAt: z.string(),
              }),
            )
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const deleteV1TemplatesIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getV1TemplatesCategoriesHandler = defineHandler({})

export const getV1TemplatesHandler = defineHandler({
  query: z.object({
    type: z.enum(['OFFICIAL', 'SHARED', 'CUSTOM']).exactOptional(),
    pieces: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    category: z.string().exactOptional(),
  }),
})

export const postV1TemplatesHandler = defineHandler({
  json: z.object({
    name: z.string(),
    summary: z.string(),
    description: z.string(),
    tags: z
      .array(
        z.object({
          title: z.string(),
          color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
          icon: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    blogUrl: z.string().exactOptional(),
    metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    author: z.string(),
    categories: z.array(z.string()),
    type: z.enum(['OFFICIAL', 'SHARED', 'CUSTOM']),
    flows: z
      .array(
        z.object({
          displayName: z.string(),
          trigger: z.union([
            z.object({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              nextAction: z.any().exactOptional(),
              lastUpdatedDate: z.string(),
              type: z.literal('PIECE_TRIGGER'),
              settings: z.object({
                sampleData: z
                  .object({
                    sampleDataFileId: z.string().exactOptional(),
                    sampleDataInputFileId: z.string().exactOptional(),
                    lastTestDate: z.string().exactOptional(),
                  })
                  .exactOptional(),
                propertySettings: z.record(
                  z.string(),
                  z.object({
                    type: z.enum(['MANUAL', 'DYNAMIC']),
                    schema: z.any().exactOptional(),
                  }),
                ),
                customLogoUrl: z.string().exactOptional(),
                pieceName: z.string(),
                pieceVersion: z.string().regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                triggerName: z.string().exactOptional(),
                input: z.record(z.string(), z.any()),
              }),
            }),
            z.object({
              name: z.string().regex(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: z.boolean(),
              displayName: z.string(),
              nextAction: z.any().exactOptional(),
              lastUpdatedDate: z.string(),
              type: z.literal('EMPTY'),
              settings: z.any(),
            }),
          ]),
          valid: z.boolean(),
          schemaVersion: z.union([z.string(), z.null()]).exactOptional(),
          description: z.string().exactOptional(),
          notes: z
            .array(
              z.object({
                id: z.string(),
                content: z.string(),
                ownerId: z.union([z.string(), z.null()]).exactOptional(),
                color: z.enum(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
                position: z.object({ x: z.number(), y: z.number() }),
                size: z.object({ width: z.number(), height: z.number() }),
                createdAt: z.string(),
                updatedAt: z.string(),
              }),
            )
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getV1ProjectsHandler = defineHandler({
  query: z.object({
    externalId: z.string().exactOptional(),
    externalUserId: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    displayName: z.string().exactOptional(),
    types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['TEAM', 'PERSONAL'])),
      )
      .exactOptional(),
  }),
  response: z.strictObject({
    data: z.array(ProjectSchema),
    next: z.union([z.string(), z.null()]).exactOptional(),
    previous: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export const postV1ProjectsHandler = defineHandler({
  json: z.object({
    displayName: z.string().regex(/^[^.\/]+$/),
    externalId: z.union([z.string(), z.null()]).exactOptional(),
    metadata: z.union([z.record(z.string(), z.any()), z.null()]).exactOptional(),
    maxConcurrentJobs: z.union([z.number(), z.null()]).exactOptional(),
    globalConnectionExternalIds: z.array(z.string()).exactOptional(),
    alertReceiverEmail: z
      .union([
        z
          .email()
          .regex(
            /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
          ),
        z.null(),
      ])
      .exactOptional(),
  }),
  response: ProjectSchema,
})

export const postV1ProjectsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    releasesEnabled: z.boolean().exactOptional(),
    displayName: z
      .string()
      .regex(/^[^.\/]+$/)
      .exactOptional(),
    externalId: z.string().exactOptional(),
    metadata: z.record(z.string(), z.any()).exactOptional(),
    icon: z
      .object({
        color: z.enum([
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
      })
      .exactOptional(),
    plan: z
      .object({
        pieces: z.array(z.string()).exactOptional(),
        piecesFilterType: z.enum(['NONE', 'ALLOWED']).exactOptional(),
      })
      .exactOptional(),
    globalConnectionExternalIds: z.array(z.string()).exactOptional(),
    maxConcurrentJobs: z.union([z.int().gt(0).max(9007199254740991), z.null()]).exactOptional(),
  }),
  response: ProjectSchema,
})

export const deleteV1ProjectsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getV1ProjectMembersHandler = defineHandler({
  query: z.object({
    projectId: z.string(),
    projectRoleId: z.string().exactOptional(),
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: z.strictObject({
    data: z.array(
      z.strictObject({
        id: z.string(),
        created: z.string(),
        updated: z.string(),
        platformId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        userId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        projectId: z.string(),
        projectRoleId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        user: UserSchema,
        projectRole: z.strictObject({
          id: z.string(),
          created: z.string(),
          updated: z.string(),
          name: z.string(),
          permissions: z.array(z.string()),
          platformId: z.union([z.string(), z.null()]).exactOptional(),
          type: z.string(),
          userCount: z.number().exactOptional(),
        }),
        project: z.strictObject({ id: z.string(), displayName: z.string() }),
      }),
    ),
    next: z.union([z.string(), z.null()]).exactOptional(),
    previous: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export const deleteV1ProjectMembersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.any(),
})

export const postV1PiecesHandler = defineHandler({
  json: z.union([
    z
      .object({
        packageType: z.literal('ARCHIVE'),
        scope: z.literal('PLATFORM'),
        pieceName: z.string().min(1),
        pieceVersion: z.string().regex(/^[0-9]+\.[0-9]+\.[0-9]+$/),
        pieceArchive: z.object({
          filename: z.string(),
          data: z.any(),
          type: z.literal('file'),
          mimetype: z.string().exactOptional(),
        }),
      })
      .meta({ description: 'Private Piece' }),
    z
      .object({
        packageType: z.literal('REGISTRY'),
        scope: z.literal('PLATFORM'),
        pieceName: z.string().min(1),
        pieceVersion: z.string().regex(/^[0-9]+\.[0-9]+\.[0-9]+$/),
      })
      .meta({ description: 'NPM Piece' }),
  ]),
  response: z.strictObject({}),
})

export const postV1GitReposHandler = defineHandler({
  json: z.object({
    projectId: z.string().min(1),
    remoteUrl: z.string().regex(/^git@[A-Za-z0-9.-]+:[A-Za-z0-9._\/-]+(\.git)?$/),
    branch: z.string().regex(/^(?!-)[A-Za-z0-9._\/-]{1,255}$/),
    branchType: z.enum(['PRODUCTION', 'DEVELOPMENT']),
    sshPrivateKey: z.string().min(1),
    slug: z.string().regex(/^(?!\.{1,2}$)[A-Za-z0-9._-]{1,128}$/),
  }),
  response: GitRepoSchema,
})

export const getV1EventDestinationsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: z.strictObject({
    data: z.array(
      z.xor([
        z.strictObject({
          id: z.string(),
          created: z.string(),
          updated: z.string(),
          platformId: z.string(),
          events: z.array(
            z.enum([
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
          url: z.url(),
          scope: z.literal('PLATFORM'),
        }),
        z.strictObject({
          id: z.string(),
          created: z.string(),
          updated: z.string(),
          platformId: z.string(),
          events: z.array(
            z.enum([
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
          url: z.url(),
          scope: z.literal('PROJECT'),
          projectId: z.string(),
        }),
      ]),
    ),
    next: z.union([z.string(), z.null()]).exactOptional(),
    previous: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export const getV1ProjectRolesIdProjectMembersHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: z.strictObject({
    data: z.array(
      z.strictObject({
        id: z.string(),
        created: z.string(),
        updated: z.string(),
        platformId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        userId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        projectId: z.string(),
        projectRoleId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        user: UserSchema,
        projectRole: z.strictObject({
          id: z.string(),
          created: z.string(),
          updated: z.string(),
          name: z.string(),
          permissions: z.array(z.string()),
          platformId: z.union([z.string(), z.null()]).exactOptional(),
          type: z.string(),
          userCount: z.number().exactOptional(),
        }),
        project: z.strictObject({ id: z.string(), displayName: z.string() }),
      }),
    ),
    next: z.union([z.string(), z.null()]).exactOptional(),
    previous: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export const postV1ProjectReleasesHandler = defineHandler({
  json: z.xor([
    z.object({
      type: z.literal('ROLLBACK'),
      name: z.string(),
      description: z.union([z.string(), z.null()]).exactOptional(),
      selectedFlowsIds: z.union([z.array(z.string()), z.null()]).exactOptional(),
      projectId: z.string(),
      projectReleaseId: z.string(),
    }),
    z.object({
      type: z.literal('PROJECT'),
      name: z.string(),
      description: z.union([z.string(), z.null()]).exactOptional(),
      selectedFlowsIds: z.union([z.array(z.string()), z.null()]).exactOptional(),
      projectId: z.string(),
      targetProjectId: z.string(),
    }),
    z.object({
      type: z.literal('GIT'),
      name: z.string(),
      description: z.union([z.string(), z.null()]).exactOptional(),
      selectedFlowsIds: z.union([z.array(z.string()), z.null()]).exactOptional(),
      projectId: z.string(),
    }),
  ]),
  response: ProjectReleaseSchema,
})

export const getV1GlobalConnectionsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    scope: z.enum(['PROJECT', 'PLATFORM']).exactOptional(),
    pieceName: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    displayName: z.string().exactOptional(),
    status: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['ACTIVE', 'MISSING', 'ERROR'])),
      )
      .exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .exactOptional(),
  }),
  response: z.strictObject({
    data: z.array(AppConnectionSchema),
    next: z.union([z.string(), z.null()]).exactOptional(),
    previous: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export const postV1GlobalConnectionsHandler = defineHandler({
  json: z.union([
    z.object({
      displayName: z.string(),
      pieceName: z.string(),
      metadata: z.record(z.string(), z.any()).exactOptional(),
      pieceVersion: z.string().exactOptional(),
      type: z.literal('SECRET_TEXT'),
      value: z.object({ type: z.literal('SECRET_TEXT'), secret_text: z.string().min(1) }),
      scope: z.literal('PLATFORM'),
      projectIds: z.array(z.string()),
      externalId: z.string().exactOptional(),
      preSelectForNewProjects: z.boolean().exactOptional(),
    }),
    z.object({
      displayName: z.string(),
      pieceName: z.string(),
      metadata: z.record(z.string(), z.any()).exactOptional(),
      pieceVersion: z.string().exactOptional(),
      type: z.literal('OAUTH2'),
      value: z.object({
        client_id: z.string().min(1),
        code: z.string().min(1),
        code_challenge: z.string().exactOptional(),
        scope: z.string(),
        authorization_method: z.enum(['HEADER', 'BODY']).exactOptional(),
        client_secret: z.string().min(1),
        grant_type: z.enum(['authorization_code', 'client_credentials']).exactOptional(),
        props: z.record(z.string(), z.any()).exactOptional(),
        redirect_url: z.string().min(1),
        type: z.literal('OAUTH2'),
      }),
      scope: z.literal('PLATFORM'),
      projectIds: z.array(z.string()),
      externalId: z.string().exactOptional(),
      preSelectForNewProjects: z.boolean().exactOptional(),
    }),
    z.object({
      displayName: z.string(),
      pieceName: z.string(),
      metadata: z.record(z.string(), z.any()).exactOptional(),
      pieceVersion: z.string().exactOptional(),
      type: z.literal('CLOUD_OAUTH2'),
      value: z.object({
        client_id: z.string().min(1),
        code: z.string().min(1),
        code_challenge: z.string().exactOptional(),
        scope: z.string(),
        authorization_method: z.enum(['HEADER', 'BODY']).exactOptional(),
        props: z.record(z.string(), z.any()).exactOptional(),
        type: z.literal('CLOUD_OAUTH2'),
      }),
      scope: z.literal('PLATFORM'),
      projectIds: z.array(z.string()),
      externalId: z.string().exactOptional(),
      preSelectForNewProjects: z.boolean().exactOptional(),
    }),
    z.object({
      displayName: z.string(),
      pieceName: z.string(),
      metadata: z.record(z.string(), z.any()).exactOptional(),
      pieceVersion: z.string().exactOptional(),
      type: z.literal('PLATFORM_OAUTH2'),
      value: z.object({
        client_id: z.string().min(1),
        code: z.string().min(1),
        code_challenge: z.string().exactOptional(),
        scope: z.string(),
        authorization_method: z.enum(['HEADER', 'BODY']).exactOptional(),
        props: z.record(z.string(), z.any()).exactOptional(),
        type: z.literal('PLATFORM_OAUTH2'),
        redirect_url: z.string().min(1),
      }),
      scope: z.literal('PLATFORM'),
      projectIds: z.array(z.string()),
      externalId: z.string().exactOptional(),
      preSelectForNewProjects: z.boolean().exactOptional(),
    }),
    z.object({
      displayName: z.string(),
      pieceName: z.string(),
      metadata: z.record(z.string(), z.any()).exactOptional(),
      pieceVersion: z.string().exactOptional(),
      type: z.literal('BASIC_AUTH'),
      value: z.object({
        username: z.string().min(1),
        password: z.string().min(1),
        type: z.literal('BASIC_AUTH'),
      }),
      scope: z.literal('PLATFORM'),
      projectIds: z.array(z.string()),
      externalId: z.string().exactOptional(),
      preSelectForNewProjects: z.boolean().exactOptional(),
    }),
    z.object({
      displayName: z.string(),
      pieceName: z.string(),
      metadata: z.record(z.string(), z.any()).exactOptional(),
      pieceVersion: z.string().exactOptional(),
      type: z.literal('CUSTOM_AUTH'),
      value: z.object({ type: z.literal('CUSTOM_AUTH'), props: z.record(z.string(), z.any()) }),
      scope: z.literal('PLATFORM'),
      projectIds: z.array(z.string()),
      externalId: z.string().exactOptional(),
      preSelectForNewProjects: z.boolean().exactOptional(),
    }),
    z.object({
      displayName: z.string(),
      pieceName: z.string(),
      metadata: z.record(z.string(), z.any()).exactOptional(),
      pieceVersion: z.string().exactOptional(),
      type: z.literal('NO_AUTH'),
      value: z.object({ type: z.literal('NO_AUTH') }),
      scope: z.literal('PLATFORM'),
      projectIds: z.array(z.string()),
      externalId: z.string().exactOptional(),
      preSelectForNewProjects: z.boolean().exactOptional(),
    }),
  ]),
  response: AppConnectionSchema,
})

export const postV1GlobalConnectionsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  json: z.object({
    displayName: z.string().min(1),
    projectIds: z.array(z.string()).exactOptional(),
    metadata: z.record(z.string(), z.any()).exactOptional(),
    preSelectForNewProjects: z.boolean().exactOptional(),
  }),
})

export const deleteV1GlobalConnectionsIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  response: z.any(),
})

export const postV1EmbedSubdomainAllowedEmbedOriginsHandler = defineHandler({
  json: EmbeddingInputSchema,
  response: z.strictObject({ allowedEmbedOrigins: z.array(z.string()) }),
})

export const getV1AgentsConversationsHandler = defineHandler({
  query: z.object({
    cursor: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(20)
      .exactOptional(),
  }),
})

export const postV1AgentsConversationsHandler = defineHandler({
  json: z.object({
    title: z.union([z.string(), z.null()]).exactOptional(),
    modelName: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export const getV1AgentsConversationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postV1AgentsConversationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    title: z.union([z.string(), z.null()]).exactOptional(),
    modelName: z.union([z.string(), z.null()]).exactOptional(),
  }),
})

export const deleteV1AgentsConversationsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getV1AgentsConversationsIdMessagesHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const postV1AgentsConversationsIdMessagesHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    content: z.string().max(51200),
    files: z
      .array(
        z.object({
          name: z.string().min(1).max(255),
          mimeType: z.enum([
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
          data: z.string().max(13981014),
        }),
      )
      .max(10)
      .exactOptional(),
  }),
})

export const postV1AgentsToolApprovalsGateIdHandler = defineHandler({
  param: z.object({ gateId: z.string() }),
  json: z.object({ approved: z.boolean() }),
})

export const postV1PlatformConfigurationsHandler = defineHandler({
  json: z.object({
    isProductTelemetryEnabled: z.boolean().exactOptional(),
    isInfraSetupTelemetryEnabled: z.boolean().exactOptional(),
    maxBarrierSignals: z.int().min(1).max(10000).exactOptional(),
    aiSpecificModelsVisible: z.boolean().exactOptional(),
    defaultChatModel: z
      .union([
        z.xor([
          z.object({ type: z.literal('tier'), tierId: z.string() }),
          z.object({
            type: z.literal('model'),
            provider: z.enum([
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
            providerConfigId: z.string(),
            modelId: z.string(),
          }),
        ]),
        z.null(),
      ])
      .exactOptional(),
  }),
  response: z.strictObject({
    id: z.string(),
    created: z.string(),
    updated: z.string(),
    platformId: z.string(),
    isProductTelemetryEnabled: z.boolean(),
    isInfraSetupTelemetryEnabled: z.boolean(),
    maxBarrierSignals: z.int().min(1).max(10000),
    aiSpecificModelsVisible: z.boolean(),
    defaultChatModel: z
      .union([
        z.xor([
          z.strictObject({ type: z.literal('tier'), tierId: z.string() }),
          z.strictObject({
            type: z.literal('model'),
            provider: z.enum([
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
            providerConfigId: z.string(),
            modelId: z.string(),
          }),
        ]),
        z.null(),
      ])
      .exactOptional(),
  }),
})

export const getV1AiProvidersConfigsHandler = defineHandler({
  response: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      provider: z.enum([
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
      config: z.union([
        z.object({
          apiKeyHeader: z.string(),
          baseUrl: z.string(),
          models: z.array(
            z.object({
              modelId: z.string(),
              modelName: z.string(),
              modelType: z.enum(['image', 'text']),
            }),
          ),
          defaultHeaders: z.record(z.string(), z.string()).exactOptional(),
          apiStyle: z.enum(['chat', 'responses']).exactOptional(),
        }),
        z.object({
          accountId: z.string(),
          gatewayId: z.string(),
          models: z.array(
            z.object({
              modelId: z.string(),
              modelName: z.string(),
              modelType: z.enum(['image', 'text']),
            }),
          ),
          vertexProject: z.string().exactOptional(),
          vertexRegion: z.string().exactOptional(),
        }),
        z.object({ resourceName: z.string(), apiVersion: z.string().exactOptional() }),
        z.object({
          project: z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
          region: z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
          models: z.array(
            z.object({
              modelId: z.string(),
              modelName: z.string(),
              modelType: z.enum(['image', 'text']),
            }),
          ),
        }),
        z.object({ region: z.string().min(1) }),
        z.object({}),
        z.object({}),
        z.object({}),
        z.object({}),
        z.object({}),
        z.object({}),
        z.object({}),
      ]),
      enabledForChat: z.boolean(),
      modelScope: z.enum(['all', 'selected']),
      modelIds: z.array(z.string()),
      projectScope: z.enum(['all', 'selected', 'except']),
      projectIds: z.array(z.string()),
      status: z.enum(['active', 'out_of_credits', 'rejected', 'unreachable']),
      statusReason: z.union([z.string(), z.null()]),
      statusUpdated: z.union([z.string(), z.null()]),
    }),
  ),
})

export const getV1AiProvidersConfigsIdModelsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(
    z.strictObject({
      id: z.string(),
      name: z.string(),
      type: z.enum(['image', 'text']),
      metadata: z
        .strictObject({
          contextTokens: z.number().exactOptional(),
          maxOutputTokens: z.number().exactOptional(),
          releaseDate: z.string().exactOptional(),
          inputCostPerMillionTokens: z.number().exactOptional(),
          outputCostPerMillionTokens: z.number().exactOptional(),
          cacheReadCostPerMillionTokens: z.number().exactOptional(),
          cacheWriteCostPerMillionTokens: z.number().exactOptional(),
          supportsToolCalling: z.boolean().exactOptional(),
          supportsReasoning: z.boolean().exactOptional(),
          supportsVision: z.boolean().exactOptional(),
        })
        .exactOptional(),
    }),
  ),
})

export const getV1AiProvidersConfigsIdSuggestedModelsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.array(z.string()),
})

export const getV1AiProvidersModelOptionsPlatformHandler = defineHandler({
  query: z.object({ surface: z.enum(['flow', 'agent', 'chat']) }),
  response: z.strictObject({
    tiers: z.array(
      z.strictObject({
        id: z.string(),
        name: z.string(),
        emoji: z.string(),
        description: z.union([z.string(), z.null()]).exactOptional(),
        isDefault: z.boolean(),
        isFast: z.boolean(),
        main: z.strictObject({
          provider: z.enum([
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
          modelId: z.string(),
          name: z.string(),
          keyName: z.string(),
          metadata: z
            .strictObject({
              contextTokens: z.number().exactOptional(),
              maxOutputTokens: z.number().exactOptional(),
              releaseDate: z.string().exactOptional(),
              inputCostPerMillionTokens: z.number().exactOptional(),
              outputCostPerMillionTokens: z.number().exactOptional(),
              cacheReadCostPerMillionTokens: z.number().exactOptional(),
              cacheWriteCostPerMillionTokens: z.number().exactOptional(),
              supportsToolCalling: z.boolean().exactOptional(),
              supportsReasoning: z.boolean().exactOptional(),
              supportsVision: z.boolean().exactOptional(),
            })
            .exactOptional(),
        }),
        fallbacks: z.array(
          z.strictObject({
            provider: z.enum([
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
            modelId: z.string(),
            name: z.string(),
            keyName: z.string(),
            metadata: z
              .strictObject({
                contextTokens: z.number().exactOptional(),
                maxOutputTokens: z.number().exactOptional(),
                releaseDate: z.string().exactOptional(),
                inputCostPerMillionTokens: z.number().exactOptional(),
                outputCostPerMillionTokens: z.number().exactOptional(),
                cacheReadCostPerMillionTokens: z.number().exactOptional(),
                cacheWriteCostPerMillionTokens: z.number().exactOptional(),
                supportsToolCalling: z.boolean().exactOptional(),
                supportsReasoning: z.boolean().exactOptional(),
                supportsVision: z.boolean().exactOptional(),
              })
              .exactOptional(),
          }),
        ),
      }),
    ),
    credits: z
      .union([
        z.strictObject({
          providerConfigId: z.string(),
          defaultTierId: z.string(),
          tiers: z.array(
            z.strictObject({
              id: z.string(),
              label: z.string(),
              model: z.strictObject({
                provider: z.enum([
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
                modelId: z.string(),
                name: z.string(),
                keyName: z.string(),
                metadata: z
                  .strictObject({
                    contextTokens: z.number().exactOptional(),
                    maxOutputTokens: z.number().exactOptional(),
                    releaseDate: z.string().exactOptional(),
                    inputCostPerMillionTokens: z.number().exactOptional(),
                    outputCostPerMillionTokens: z.number().exactOptional(),
                    cacheReadCostPerMillionTokens: z.number().exactOptional(),
                    cacheWriteCostPerMillionTokens: z.number().exactOptional(),
                    supportsToolCalling: z.boolean().exactOptional(),
                    supportsReasoning: z.boolean().exactOptional(),
                    supportsVision: z.boolean().exactOptional(),
                  })
                  .exactOptional(),
              }),
            }),
          ),
        }),
        z.null(),
      ])
      .exactOptional(),
    keys: z.array(
      z.strictObject({
        providerConfigId: z.string(),
        provider: z.enum([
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
        name: z.string(),
        models: z.array(
          z.strictObject({
            id: z.string(),
            name: z.string(),
            type: z.enum(['image', 'text']),
            metadata: z
              .strictObject({
                contextTokens: z.number().exactOptional(),
                maxOutputTokens: z.number().exactOptional(),
                releaseDate: z.string().exactOptional(),
                inputCostPerMillionTokens: z.number().exactOptional(),
                outputCostPerMillionTokens: z.number().exactOptional(),
                cacheReadCostPerMillionTokens: z.number().exactOptional(),
                cacheWriteCostPerMillionTokens: z.number().exactOptional(),
                supportsToolCalling: z.boolean().exactOptional(),
                supportsReasoning: z.boolean().exactOptional(),
                supportsVision: z.boolean().exactOptional(),
              })
              .exactOptional(),
          }),
        ),
      }),
    ),
    defaultChoice: z
      .union([
        z.xor([
          z.strictObject({ type: z.literal('tier'), tierId: z.string() }),
          z.strictObject({
            type: z.literal('model'),
            provider: z.enum([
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
            providerConfigId: z.string(),
            modelId: z.string(),
          }),
        ]),
        z.null(),
      ])
      .exactOptional(),
    movedTiers: z.record(z.string(), z.string()),
    specificModelsHidden: z.boolean(),
  }),
})

export const postV1AiProvidersHandler = defineHandler({
  json: z.xor([
    z.object({
      displayName: z.string().min(1),
      provider: z.literal('openai'),
      config: z.object({}),
      auth: z.strictObject({ apiKey: z.string() }),
    }),
    z.object({
      displayName: z.string().min(1),
      provider: z.literal('openrouter'),
      config: z.object({}),
      auth: z.strictObject({ apiKey: z.string() }),
    }),
    z.object({
      displayName: z.string().min(1),
      provider: z.literal('anthropic'),
      config: z.object({}),
      auth: z.strictObject({ apiKey: z.string() }),
    }),
    z.object({
      displayName: z.string().min(1),
      provider: z.literal('azure'),
      config: z.object({ resourceName: z.string(), apiVersion: z.string().exactOptional() }),
      auth: z.strictObject({ apiKey: z.string() }),
    }),
    z.object({
      displayName: z.string().min(1),
      provider: z.literal('google'),
      config: z.object({}),
      auth: z.strictObject({ apiKey: z.string() }),
    }),
    z.object({
      displayName: z.string().min(1),
      provider: z.literal('cloudflare-gateway'),
      config: z.object({
        accountId: z.string(),
        gatewayId: z.string(),
        models: z.array(
          z.object({
            modelId: z.string(),
            modelName: z.string(),
            modelType: z.enum(['image', 'text']),
          }),
        ),
        vertexProject: z.string().exactOptional(),
        vertexRegion: z.string().exactOptional(),
      }),
      auth: z.strictObject({ apiKey: z.string() }),
    }),
    z.object({
      displayName: z.string().min(1),
      provider: z.literal('custom'),
      config: z.object({
        apiKeyHeader: z.string(),
        baseUrl: z.string(),
        models: z.array(
          z.object({
            modelId: z.string(),
            modelName: z.string(),
            modelType: z.enum(['image', 'text']),
          }),
        ),
        defaultHeaders: z.record(z.string(), z.string()).exactOptional(),
        apiStyle: z.enum(['chat', 'responses']).exactOptional(),
      }),
      auth: z.strictObject({ apiKey: z.string() }),
    }),
    z.object({
      displayName: z.string().min(1),
      provider: z.literal('activepieces'),
      config: z.object({}),
      auth: z.strictObject({ apiKey: z.string(), apiKeyHash: z.string() }),
    }),
    z.object({
      displayName: z.string().min(1),
      provider: z.literal('bedrock'),
      config: z.object({ region: z.string().min(1) }),
      auth: z.strictObject({
        accessKeyId: z.string().min(1),
        secretAccessKey: z.string().min(1),
        sessionToken: z.string().exactOptional(),
      }),
    }),
    z.object({
      displayName: z.string().min(1),
      provider: z.literal('vertex'),
      config: z.object({
        project: z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
        region: z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
        models: z.array(
          z.object({
            modelId: z.string(),
            modelName: z.string(),
            modelType: z.enum(['image', 'text']),
          }),
        ),
      }),
      auth: z.strictObject({ serviceAccountJson: z.string().min(1) }),
    }),
    z.object({
      displayName: z.string().min(1),
      provider: z.literal('mistral'),
      config: z.object({}),
      auth: z.strictObject({ apiKey: z.string() }),
    }),
    z.object({
      displayName: z.string().min(1),
      provider: z.literal('xai'),
      config: z.object({}),
      auth: z.strictObject({ apiKey: z.string() }),
    }),
    z.object({
      displayName: z.string().min(1),
      provider: z.literal('deepseek'),
      config: z.object({}),
      auth: z.strictObject({ apiKey: z.string() }),
    }),
    z.object({
      displayName: z.string().min(1),
      provider: z.literal('zai'),
      config: z.object({}),
      auth: z.strictObject({ apiKey: z.string() }),
    }),
    z.object({
      displayName: z.string().min(1),
      provider: z.literal('qwen'),
      config: z.object({}),
      auth: z.strictObject({ apiKey: z.string() }),
    }),
    z.object({
      displayName: z.string().min(1),
      provider: z.literal('minimax'),
      config: z.object({}),
      auth: z.strictObject({ apiKey: z.string() }),
    }),
    z.object({
      displayName: z.string().min(1),
      provider: z.literal('moonshot'),
      config: z.object({}),
      auth: z.strictObject({ apiKey: z.string() }),
    }),
    z.object({
      displayName: z.string().min(1),
      provider: z.literal('meta'),
      config: z.object({}),
      auth: z.strictObject({ apiKey: z.string() }),
    }),
    z.object({
      displayName: z.string().min(1),
      provider: z.literal('nvidia'),
      config: z.object({}),
      auth: z.strictObject({ apiKey: z.string() }),
    }),
  ]),
  response: z.object({
    id: z.string(),
    name: z.string(),
    provider: z.enum([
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
    config: z.union([
      z.object({
        apiKeyHeader: z.string(),
        baseUrl: z.string(),
        models: z.array(
          z.object({
            modelId: z.string(),
            modelName: z.string(),
            modelType: z.enum(['image', 'text']),
          }),
        ),
        defaultHeaders: z.record(z.string(), z.string()).exactOptional(),
        apiStyle: z.enum(['chat', 'responses']).exactOptional(),
      }),
      z.object({
        accountId: z.string(),
        gatewayId: z.string(),
        models: z.array(
          z.object({
            modelId: z.string(),
            modelName: z.string(),
            modelType: z.enum(['image', 'text']),
          }),
        ),
        vertexProject: z.string().exactOptional(),
        vertexRegion: z.string().exactOptional(),
      }),
      z.object({ resourceName: z.string(), apiVersion: z.string().exactOptional() }),
      z.object({
        project: z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
        region: z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
        models: z.array(
          z.object({
            modelId: z.string(),
            modelName: z.string(),
            modelType: z.enum(['image', 'text']),
          }),
        ),
      }),
      z.object({ region: z.string().min(1) }),
      z.object({}),
      z.object({}),
      z.object({}),
      z.object({}),
      z.object({}),
      z.object({}),
      z.object({}),
    ]),
    enabledForChat: z.boolean(),
    modelScope: z.enum(['all', 'selected']),
    modelIds: z.array(z.string()),
    projectScope: z.enum(['all', 'selected', 'except']),
    projectIds: z.array(z.string()),
    status: z.enum(['active', 'out_of_credits', 'rejected', 'unreachable']),
    statusReason: z.union([z.string(), z.null()]),
    statusUpdated: z.union([z.string(), z.null()]),
  }),
})

export const postV1AiProvidersIdRecheckHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: z.strictObject({
    status: z.enum(['active', 'out_of_credits', 'rejected', 'unreachable']),
  }),
})

export const postV1AiProvidersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    displayName: z.string().min(1),
    config: z
      .union([
        z.object({
          apiKeyHeader: z.string(),
          baseUrl: z.string(),
          models: z.array(
            z.object({
              modelId: z.string(),
              modelName: z.string(),
              modelType: z.enum(['image', 'text']),
            }),
          ),
          defaultHeaders: z.record(z.string(), z.string()).exactOptional(),
          apiStyle: z.enum(['chat', 'responses']).exactOptional(),
        }),
        z.object({
          accountId: z.string(),
          gatewayId: z.string(),
          models: z.array(
            z.object({
              modelId: z.string(),
              modelName: z.string(),
              modelType: z.enum(['image', 'text']),
            }),
          ),
          vertexProject: z.string().exactOptional(),
          vertexRegion: z.string().exactOptional(),
        }),
        z.object({ resourceName: z.string(), apiVersion: z.string().exactOptional() }),
        z.object({
          project: z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
          region: z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
          models: z.array(
            z.object({
              modelId: z.string(),
              modelName: z.string(),
              modelType: z.enum(['image', 'text']),
            }),
          ),
        }),
        z.object({ region: z.string().min(1) }),
        z.object({}),
        z.object({}),
        z.object({}),
        z.object({}),
        z.object({}),
        z.object({}),
        z.object({}),
      ])
      .exactOptional(),
    auth: z
      .union([
        z.strictObject({ apiKey: z.string() }),
        z.strictObject({ apiKey: z.string() }),
        z.strictObject({ apiKey: z.string() }),
        z.strictObject({ apiKey: z.string() }),
        z.strictObject({ apiKey: z.string() }),
        z.strictObject({ apiKey: z.string() }),
        z.strictObject({ apiKey: z.string() }),
        z.strictObject({ apiKey: z.string(), apiKeyHash: z.string() }),
        z.strictObject({
          accessKeyId: z.string().min(1),
          secretAccessKey: z.string().min(1),
          sessionToken: z.string().exactOptional(),
        }),
        z.strictObject({ serviceAccountJson: z.string().min(1) }),
        z.strictObject({ apiKey: z.string() }),
      ])
      .exactOptional(),
    enabledForChat: z.boolean().exactOptional(),
    modelScope: z.enum(['all', 'selected']).exactOptional(),
    modelIds: z.array(z.string()).exactOptional(),
    projectScope: z.enum(['all', 'selected', 'except']).exactOptional(),
    projectIds: z.array(z.string()).exactOptional(),
  }),
  response: z.object({
    id: z.string(),
    name: z.string(),
    provider: z.enum([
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
    config: z.union([
      z.object({
        apiKeyHeader: z.string(),
        baseUrl: z.string(),
        models: z.array(
          z.object({
            modelId: z.string(),
            modelName: z.string(),
            modelType: z.enum(['image', 'text']),
          }),
        ),
        defaultHeaders: z.record(z.string(), z.string()).exactOptional(),
        apiStyle: z.enum(['chat', 'responses']).exactOptional(),
      }),
      z.object({
        accountId: z.string(),
        gatewayId: z.string(),
        models: z.array(
          z.object({
            modelId: z.string(),
            modelName: z.string(),
            modelType: z.enum(['image', 'text']),
          }),
        ),
        vertexProject: z.string().exactOptional(),
        vertexRegion: z.string().exactOptional(),
      }),
      z.object({ resourceName: z.string(), apiVersion: z.string().exactOptional() }),
      z.object({
        project: z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
        region: z.string().regex(/^[a-z0-9][a-z0-9-]{0,62}$/),
        models: z.array(
          z.object({
            modelId: z.string(),
            modelName: z.string(),
            modelType: z.enum(['image', 'text']),
          }),
        ),
      }),
      z.object({ region: z.string().min(1) }),
      z.object({}),
      z.object({}),
      z.object({}),
      z.object({}),
      z.object({}),
      z.object({}),
      z.object({}),
    ]),
    enabledForChat: z.boolean(),
    modelScope: z.enum(['all', 'selected']),
    modelIds: z.array(z.string()),
    projectScope: z.enum(['all', 'selected', 'except']),
    projectIds: z.array(z.string()),
    status: z.enum(['active', 'out_of_credits', 'rejected', 'unreachable']),
    statusReason: z.union([z.string(), z.null()]),
    statusUpdated: z.union([z.string(), z.null()]),
  }),
})

export const deleteV1AiProvidersIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getV1PlatformModelTiersAdminHandler = defineHandler({
  response: z.array(
    z.strictObject({
      id: z.string(),
      created: z.string(),
      updated: z.string(),
      platformId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
      name: z.string(),
      emoji: z.string(),
      description: z.union([z.string(), z.null()]).exactOptional(),
      position: z.int().min(-9007199254740991).max(9007199254740991),
      entries: z.array(
        z.strictObject({
          configId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
          modelId: z.string().min(1).max(256),
        }),
      ),
      isDefault: z.boolean(),
      isFast: z.boolean(),
      thinkingBudget: z
        .union([z.int().min(-9007199254740991).max(9007199254740991), z.null()])
        .exactOptional(),
      deleted: z.union([z.string(), z.null()]).exactOptional(),
      replacedBy: z.union([z.string().regex(/^[0-9a-zA-Z]{21}$/), z.null()]).exactOptional(),
    }),
  ),
})

export const postV1PlatformModelTiersHandler = defineHandler({
  json: z.object({
    name: z.string().min(1).max(40),
    emoji: z
      .string()
      .regex(/^(\p{Extended_Pictographic}|\p{Regional_Indicator})/u)
      .min(1)
      .max(16),
    description: z.union([z.string().max(120), z.null()]).exactOptional(),
    entries: z
      .array(
        z.object({
          configId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
          modelId: z.string().min(1).max(256),
        }),
      )
      .min(1)
      .max(5),
    thinkingBudget: z.union([z.int().min(-9007199254740991).max(64000), z.null()]).exactOptional(),
  }),
  response: z.strictObject({
    id: z.string(),
    created: z.string(),
    updated: z.string(),
    platformId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
    name: z.string(),
    emoji: z.string(),
    description: z.union([z.string(), z.null()]).exactOptional(),
    position: z.int().min(-9007199254740991).max(9007199254740991),
    entries: z.array(
      z.strictObject({
        configId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        modelId: z.string().min(1).max(256),
      }),
    ),
    isDefault: z.boolean(),
    isFast: z.boolean(),
    thinkingBudget: z
      .union([z.int().min(-9007199254740991).max(9007199254740991), z.null()])
      .exactOptional(),
    deleted: z.union([z.string(), z.null()]).exactOptional(),
    replacedBy: z.union([z.string().regex(/^[0-9a-zA-Z]{21}$/), z.null()]).exactOptional(),
  }),
})

export const postV1PlatformModelTiersReorderHandler = defineHandler({
  json: z.object({ tierIds: z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)).min(1) }),
  response: z.array(
    z.strictObject({
      id: z.string(),
      created: z.string(),
      updated: z.string(),
      platformId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
      name: z.string(),
      emoji: z.string(),
      description: z.union([z.string(), z.null()]).exactOptional(),
      position: z.int().min(-9007199254740991).max(9007199254740991),
      entries: z.array(
        z.strictObject({
          configId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
          modelId: z.string().min(1).max(256),
        }),
      ),
      isDefault: z.boolean(),
      isFast: z.boolean(),
      thinkingBudget: z
        .union([z.int().min(-9007199254740991).max(9007199254740991), z.null()])
        .exactOptional(),
      deleted: z.union([z.string(), z.null()]).exactOptional(),
      replacedBy: z.union([z.string().regex(/^[0-9a-zA-Z]{21}$/), z.null()]).exactOptional(),
    }),
  ),
})

export const postV1PlatformModelTiersIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  json: z.object({
    name: z.string().min(1).max(40).exactOptional(),
    emoji: z
      .string()
      .regex(/^(\p{Extended_Pictographic}|\p{Regional_Indicator})/u)
      .min(1)
      .max(16)
      .exactOptional(),
    description: z.union([z.string().max(120), z.null()]).exactOptional(),
    entries: z
      .array(
        z.object({
          configId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
          modelId: z.string().min(1).max(256),
        }),
      )
      .min(1)
      .max(5)
      .exactOptional(),
    thinkingBudget: z.union([z.int().min(-9007199254740991).max(64000), z.null()]).exactOptional(),
    isDefault: z.literal(true).exactOptional(),
    isFast: z.literal(true).exactOptional(),
  }),
  response: z.strictObject({
    id: z.string(),
    created: z.string(),
    updated: z.string(),
    platformId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
    name: z.string(),
    emoji: z.string(),
    description: z.union([z.string(), z.null()]).exactOptional(),
    position: z.int().min(-9007199254740991).max(9007199254740991),
    entries: z.array(
      z.strictObject({
        configId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        modelId: z.string().min(1).max(256),
      }),
    ),
    isDefault: z.boolean(),
    isFast: z.boolean(),
    thinkingBudget: z
      .union([z.int().min(-9007199254740991).max(9007199254740991), z.null()])
      .exactOptional(),
    deleted: z.union([z.string(), z.null()]).exactOptional(),
    replacedBy: z.union([z.string().regex(/^[0-9a-zA-Z]{21}$/), z.null()]).exactOptional(),
  }),
})

export const deleteV1PlatformModelTiersIdHandler = defineHandler({
  param: z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) }),
  query: z.object({
    replacedBy: z
      .string()
      .regex(/^[0-9a-zA-Z]{21}$/)
      .exactOptional(),
  }),
})

export const getV1AiToolsHandler = defineHandler({
  response: z.array(
    z.strictObject({
      id: z.string(),
      capability: z.enum(['WEB_SEARCH', 'WEB_SCRAPING', 'IMAGE_GENERATION', 'EMBEDDINGS']),
      provider: z.enum(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']),
      config: z.union([z.record(z.string(), z.any()), z.null()]),
      enabled: z.boolean(),
      hasApiKey: z.boolean(),
    }),
  ),
})

export const postV1AiToolsHandler = defineHandler({
  json: z.object({
    capability: z.enum(['WEB_SEARCH', 'WEB_SCRAPING', 'IMAGE_GENERATION', 'EMBEDDINGS']),
    provider: z.enum(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']),
    auth: z.object({ apiKey: z.string().min(1) }).exactOptional(),
    config: z.record(z.string(), z.any()).exactOptional(),
    enabled: z.boolean().exactOptional(),
  }),
})

export const postV1AiToolsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  json: z.object({
    provider: z.enum(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']).exactOptional(),
    auth: z.object({ apiKey: z.string().min(1) }).exactOptional(),
    config: z.record(z.string(), z.any()).exactOptional(),
    enabled: z.boolean().exactOptional(),
  }),
})

export const deleteV1AiToolsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getV1AiUsageOverviewHandler = defineHandler({
  query: z.object({
    period: z.enum(['1h', '6h', '12h', '24h', '7d', '30d', '90d', 'this-month', 'last-month']),
    scope: z.enum(['all', 'production', 'testing']),
  }),
  response: z.strictObject({
    history: z.strictObject({
      trackingSince: z.union([z.string(), z.null()]),
      hasAnyUsage: z.boolean(),
      coveredDays: z.number(),
      periodDays: z.number(),
      currentCoverage: z.number(),
      comparable: z.boolean(),
    }),
    ranges: z.strictObject({
      current: z.strictObject({ start: z.string(), end: z.string() }),
      previous: z.strictObject({ start: z.string(), end: z.string() }),
    }),
    totals: z.strictObject({
      spendUsd: z.number(),
      previousSpendUsd: z.number(),
      calls: z.number(),
      previousCalls: z.number(),
      tokens: z.number(),
      previousTokens: z.number(),
      cacheShare: z.number(),
      managedCredits: z.number(),
    }),
    series: z.array(
      z.strictObject({
        label: z.string(),
        spendUsd: z.union([z.number(), z.null()]),
        calls: z.union([z.number(), z.null()]),
        tokens: z.union([z.number(), z.null()]),
        previousSpendUsd: z.union([z.number(), z.null()]),
        previousCalls: z.union([z.number(), z.null()]),
        previousTokens: z.union([z.number(), z.null()]),
      }),
    ),
    bySource: z.array(
      z.strictObject({
        source: z.enum(['flow-steps', 'agent-steps', 'agents', 'chat', 'knowledge-base']),
        spendUsd: z.number(),
      }),
    ),
    top: z
      .record(
        z.string(),
        z.array(
          z.strictObject({
            dimension: z.enum(['project', 'flow', 'agent', 'user', 'key', 'model']),
            id: z.string(),
            name: z.union([z.string(), z.null()]),
            parent: z.string().exactOptional(),
            provider: z
              .enum([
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
              ])
              .exactOptional(),
            flowCount: z.number().exactOptional(),
            agentCount: z.number().exactOptional(),
            spendUsd: z.number(),
            previousSpendUsd: z.number(),
            calls: z.number(),
            tokens: z.number(),
            comparable: z.boolean(),
            sharedUsd: z.number().exactOptional(),
            inputPrice: z.number().exactOptional(),
            outputPrice: z.number().exactOptional(),
          }),
        ),
      )
      .refine((val) =>
        Object.keys(val).every((key) =>
          ['project', 'flow', 'agent', 'user', 'key', 'model'].includes(key),
        ),
      ),
  }),
})

export const getV1AiUsageItemsHandler = defineHandler({
  query: z.object({
    period: z.enum(['1h', '6h', '12h', '24h', '7d', '30d', '90d', 'this-month', 'last-month']),
    scope: z.enum(['all', 'production', 'testing']),
    dimension: z.enum(['project', 'flow', 'agent', 'user', 'key', 'model']),
  }),
  response: z.strictObject({
    history: z.strictObject({
      trackingSince: z.union([z.string(), z.null()]),
      hasAnyUsage: z.boolean(),
      coveredDays: z.number(),
      periodDays: z.number(),
      currentCoverage: z.number(),
      comparable: z.boolean(),
    }),
    ranges: z.strictObject({
      current: z.strictObject({ start: z.string(), end: z.string() }),
      previous: z.strictObject({ start: z.string(), end: z.string() }),
    }),
    items: z.array(
      z.strictObject({
        dimension: z.enum(['project', 'flow', 'agent', 'user', 'key', 'model']),
        id: z.string(),
        name: z.union([z.string(), z.null()]),
        parent: z.string().exactOptional(),
        provider: z
          .enum([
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
          ])
          .exactOptional(),
        flowCount: z.number().exactOptional(),
        agentCount: z.number().exactOptional(),
        spendUsd: z.number(),
        previousSpendUsd: z.number(),
        calls: z.number(),
        tokens: z.number(),
        comparable: z.boolean(),
        sharedUsd: z.number().exactOptional(),
        inputPrice: z.number().exactOptional(),
        outputPrice: z.number().exactOptional(),
      }),
    ),
    count: z.number(),
    itemsSpendUsd: z.number(),
    totalSpendUsd: z.number(),
    truncated: z.boolean(),
  }),
})

export const getV1AiUsageItemsDimensionIdHandler = defineHandler({
  param: z.object({
    dimension: z.enum(['project', 'flow', 'agent', 'user', 'key', 'model']),
    id: z.string().min(1).max(512),
  }),
  query: z.object({
    period: z.enum(['1h', '6h', '12h', '24h', '7d', '30d', '90d', 'this-month', 'last-month']),
    scope: z.enum(['all', 'production', 'testing']),
  }),
  response: z.strictObject({
    history: z.strictObject({
      trackingSince: z.union([z.string(), z.null()]),
      hasAnyUsage: z.boolean(),
      coveredDays: z.number(),
      periodDays: z.number(),
      currentCoverage: z.number(),
      comparable: z.boolean(),
    }),
    ranges: z.strictObject({
      current: z.strictObject({ start: z.string(), end: z.string() }),
      previous: z.strictObject({ start: z.string(), end: z.string() }),
    }),
    item: z.strictObject({
      dimension: z.enum(['project', 'flow', 'agent', 'user', 'key', 'model']),
      id: z.string(),
      name: z.union([z.string(), z.null()]),
      parent: z.string().exactOptional(),
      provider: z
        .enum([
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
        ])
        .exactOptional(),
      flowCount: z.number().exactOptional(),
      agentCount: z.number().exactOptional(),
      spendUsd: z.number(),
      previousSpendUsd: z.number(),
      calls: z.number(),
      tokens: z.number(),
      comparable: z.boolean(),
      sharedUsd: z.number().exactOptional(),
      inputPrice: z.number().exactOptional(),
      outputPrice: z.number().exactOptional(),
    }),
    series: z.array(
      z.strictObject({
        label: z.string(),
        spendUsd: z.union([z.number(), z.null()]),
        calls: z.union([z.number(), z.null()]),
        tokens: z.union([z.number(), z.null()]),
        previousSpendUsd: z.union([z.number(), z.null()]),
        previousCalls: z.union([z.number(), z.null()]),
        previousTokens: z.union([z.number(), z.null()]),
      }),
    ),
    related: z
      .record(
        z.string(),
        z.array(
          z.strictObject({
            dimension: z.enum(['project', 'flow', 'agent', 'user', 'key', 'model']),
            id: z.string(),
            name: z.union([z.string(), z.null()]),
            parent: z.string().exactOptional(),
            provider: z
              .enum([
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
              ])
              .exactOptional(),
            flowCount: z.number().exactOptional(),
            agentCount: z.number().exactOptional(),
            spendUsd: z.number(),
            previousSpendUsd: z.number(),
            calls: z.number(),
            tokens: z.number(),
            comparable: z.boolean(),
            sharedUsd: z.number().exactOptional(),
            inputPrice: z.number().exactOptional(),
            outputPrice: z.number().exactOptional(),
          }),
        ),
      )
      .refine((val) =>
        Object.keys(val).every((key) =>
          ['project', 'flow', 'agent', 'user', 'key', 'model'].includes(key),
        ),
      ),
    bySource: z
      .array(
        z.strictObject({
          source: z.enum(['flow-steps', 'agent-steps', 'agents', 'chat', 'knowledge-base']),
          spendUsd: z.number(),
        }),
      )
      .exactOptional(),
    runs: z.number().exactOptional(),
    reportedUsd: z.number().exactOptional(),
    estimatedUsd: z.number().exactOptional(),
  }),
})
