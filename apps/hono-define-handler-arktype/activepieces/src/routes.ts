import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const UserSchema = type({
  id: 'string',
  email: 'string',
  firstName: 'string',
  status: "'ACTIVE' | 'INACTIVE'",
  'externalId?': 'string | null',
  'platformId?': 'string | null',
  platformRole: "'ADMIN' | 'MEMBER' | 'OPERATOR'",
  lastName: 'string',
  created: 'string',
  updated: 'string',
  'lastActiveDate?': 'string | null',
  'imageUrl?': 'string | null',
  '+': 'reject',
})

export type User = typeof UserSchema.infer

export const AppConnectionSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  externalId: 'string',
  displayName: 'string',
  type: "'OAUTH2' | 'PLATFORM_OAUTH2' | 'CLOUD_OAUTH2' | 'SECRET_TEXT' | 'BASIC_AUTH' | 'CUSTOM_AUTH' | 'NO_AUTH'",
  pieceName: 'string',
  projectIds: type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array(),
  'platformId?': 'string | null',
  scope: "'PROJECT' | 'PLATFORM'",
  status: "'ACTIVE' | 'MISSING' | 'ERROR'",
  'ownerId?': 'string | null',
  'owner?': type(UserSchema).or('null'),
  'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'flowIds?': type(type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array()).or('null'),
  pieceVersion: 'string',
  preSelectForNewProjects: 'boolean',
  usingSecretManager: 'boolean',
  '+': 'reject',
})

export type AppConnection = typeof AppConnectionSchema.infer

export const GlobalConnectionSchema = AppConnectionSchema

export type GlobalConnection = typeof GlobalConnectionSchema.infer

export const FlowCreatedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.created'",
  data: type({
    flow: type({ id: 'string', externalId: 'string', created: 'string', updated: 'string' }),
    'project?': type({ displayName: 'string', 'externalId?': 'string | null' }),
  }),
})

export type FlowCreatedInput = typeof FlowCreatedInputSchema.infer

export const FlowUpdatedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.updated'",
  data: type({
    flow: type({ id: 'string', externalId: 'string', created: 'string', updated: 'string' }),
    flowVersion: type({
      id: 'string',
      displayName: 'string',
      flowId: 'string',
      created: 'string',
      updated: 'string',
    }),
    request: type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type({
                                                        type: "'MOVE_ACTION'",
                                                        request: type({
                                                          name: 'string',
                                                          newParentStep: 'string',
                                                          'stepLocationRelativeToNewParent?':
                                                            "'AFTER' | 'INSIDE_LOOP' | 'INSIDE_BATCH' | 'INSIDE_BRANCH' | 'INSIDE_ON_SUCCESS_BRANCH' | 'INSIDE_ON_FAILURE_BRANCH'",
                                                          'branchIndex?': 'number',
                                                        }),
                                                      }).describe('Move Action'),
                                                    ).or(
                                                      type({
                                                        type: "'CHANGE_STATUS'",
                                                        request: type({
                                                          status: "'ENABLED' | 'DISABLED'",
                                                        }),
                                                      }).describe('Change Status'),
                                                    ),
                                                  ).or(
                                                    type({
                                                      type: "'LOCK_AND_PUBLISH'",
                                                      request: type({
                                                        'status?': "'ENABLED' | 'DISABLED'",
                                                      }),
                                                    }).describe('Lock and Publish'),
                                                  ),
                                                ).or(
                                                  type({
                                                    type: "'USE_AS_DRAFT'",
                                                    request: type({ versionId: 'string' }),
                                                  }).describe('Copy as Draft'),
                                                ),
                                              ).or(
                                                type({
                                                  type: "'LOCK_FLOW'",
                                                  request: type({}),
                                                }).describe('Lock Flow'),
                                              ),
                                            ).or(
                                              type({
                                                type: "'IMPORT_FLOW'",
                                                request: type({
                                                  displayName: 'string',
                                                  trigger: type(
                                                    type({
                                                      name: type('string').and(
                                                        /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                      ),
                                                      valid: 'boolean',
                                                      displayName: 'string',
                                                      'nextAction?': 'unknown',
                                                      lastUpdatedDate: 'string',
                                                      type: "'PIECE_TRIGGER'",
                                                      settings: type({
                                                        'sampleData?': type({
                                                          'sampleDataFileId?': 'string',
                                                          'sampleDataInputFileId?': 'string',
                                                          'lastTestDate?': 'string',
                                                        }),
                                                        propertySettings: type({
                                                          '[string]': type({
                                                            type: "'MANUAL' | 'DYNAMIC'",
                                                            'schema?': 'unknown',
                                                          }),
                                                        }),
                                                        'customLogoUrl?': 'string',
                                                        pieceName: 'string',
                                                        pieceVersion: type('string').and(
                                                          /^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/,
                                                        ),
                                                        'triggerName?': 'string',
                                                        input: type({ '[string]': 'unknown' }),
                                                      }),
                                                    }),
                                                  ).or(
                                                    type({
                                                      name: type('string').and(
                                                        /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                      ),
                                                      valid: 'boolean',
                                                      displayName: 'string',
                                                      'nextAction?': 'unknown',
                                                      lastUpdatedDate: 'string',
                                                      type: "'EMPTY'",
                                                      settings: 'unknown',
                                                    }),
                                                  ),
                                                  'schemaVersion?': 'string | null',
                                                  'notes?': type(
                                                    type(
                                                      type({
                                                        id: 'string',
                                                        content: 'string',
                                                        'ownerId?': 'string | null',
                                                        color:
                                                          "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
                                                        position: type({
                                                          x: 'number',
                                                          y: 'number',
                                                        }),
                                                        size: type({
                                                          width: 'number',
                                                          height: 'number',
                                                        }),
                                                        createdAt: 'string',
                                                        updatedAt: 'string',
                                                      }),
                                                    ).array(),
                                                  ).or('null'),
                                                }),
                                              }).describe('Import Flow'),
                                            ),
                                          ).or(
                                            type({
                                              type: "'CHANGE_NAME'",
                                              request: type({ displayName: 'string' }),
                                            }).describe('Change Name'),
                                          ),
                                        ).or(
                                          type({
                                            type: "'DELETE_ACTION'",
                                            request: type({ names: 'string[]' }),
                                          }).describe('Delete Action'),
                                        ),
                                      ).or(
                                        type({
                                          type: "'UPDATE_ACTION'",
                                          request: type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type({
                                                        name: type('string').and(
                                                          /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                        ),
                                                        valid: 'boolean',
                                                        displayName: 'string',
                                                        'skip?': 'boolean',
                                                        type: "'CODE'",
                                                      }),
                                                    ).and(
                                                      type({
                                                        settings: type({
                                                          'customLogoUrl?': 'string',
                                                          sourceCode: type({
                                                            packageJson: 'string',
                                                            code: 'string',
                                                          }),
                                                          input: type({ '[string]': 'unknown' }),
                                                          'errorHandlingOptions?': type({
                                                            'continueOnFailure?': type({
                                                              'value?': 'boolean',
                                                            }),
                                                            'retryOnFailure?': type({
                                                              'value?': 'boolean',
                                                            }),
                                                          }),
                                                          'useDeno?': 'boolean',
                                                        }),
                                                      }),
                                                    ),
                                                  ).or(
                                                    type(
                                                      type({
                                                        name: type('string').and(
                                                          /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                        ),
                                                        valid: 'boolean',
                                                        displayName: 'string',
                                                        'skip?': 'boolean',
                                                        type: "'LOOP_ON_ITEMS'",
                                                      }),
                                                    ).and(
                                                      type({
                                                        settings: type({
                                                          'customLogoUrl?': 'string',
                                                          items: 'string',
                                                        }),
                                                      }),
                                                    ),
                                                  ),
                                                ).or(
                                                  type(
                                                    type({
                                                      name: type('string').and(
                                                        /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                      ),
                                                      valid: 'boolean',
                                                      displayName: 'string',
                                                      'skip?': 'boolean',
                                                      type: "'PROCESS_IN_BATCHES'",
                                                    }),
                                                  ).and(
                                                    type({
                                                      settings: type({
                                                        'customLogoUrl?': 'string',
                                                        items: 'string',
                                                        'batchSize?': 'number',
                                                        'timeoutSeconds?': 'number',
                                                        'errorHandlingOptions?': type({
                                                          'continueOnFailure?': type({
                                                            'value?': 'boolean',
                                                          }),
                                                          'retryOnFailure?': type({
                                                            'value?': 'boolean',
                                                          }),
                                                        }),
                                                      }),
                                                    }),
                                                  ),
                                                ),
                                              ).or(
                                                type(
                                                  type({
                                                    name: type('string').and(
                                                      /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                    ),
                                                    valid: 'boolean',
                                                    displayName: 'string',
                                                    'skip?': 'boolean',
                                                    type: "'PIECE'",
                                                  }),
                                                ).and(
                                                  type({
                                                    settings: type({
                                                      'customLogoUrl?': 'string',
                                                      propertySettings: type({
                                                        '[string]': type({
                                                          type: "'MANUAL' | 'DYNAMIC'",
                                                          'schema?': 'unknown',
                                                        }),
                                                      }),
                                                      pieceName: 'string',
                                                      pieceVersion: type('string').and(
                                                        /^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/,
                                                      ),
                                                      'actionName?': 'string',
                                                      input: type({ '[string]': 'unknown' }),
                                                      'errorHandlingOptions?': type({
                                                        'continueOnFailure?': type({
                                                          'value?': 'boolean',
                                                        }),
                                                        'retryOnFailure?': type({
                                                          'value?': 'boolean',
                                                        }),
                                                      }),
                                                    }),
                                                  }),
                                                ),
                                              ),
                                            ).or(
                                              type(
                                                type({
                                                  name: type('string').and(
                                                    /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                  ),
                                                  valid: 'boolean',
                                                  displayName: 'string',
                                                  'skip?': 'boolean',
                                                  type: "'ROUTER'",
                                                }),
                                              ).and(
                                                type({
                                                  settings: type({
                                                    'customLogoUrl?': 'string',
                                                    branches: type(
                                                      type(
                                                        type({
                                                          conditions: type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type({
                                                                      firstValue: 'string',
                                                                      secondValue: 'string',
                                                                      'caseSensitive?': 'boolean',
                                                                      'operator?':
                                                                        "'TEXT_CONTAINS' | 'TEXT_DOES_NOT_CONTAIN' | 'TEXT_EXACTLY_MATCHES' | 'TEXT_DOES_NOT_EXACTLY_MATCH' | 'TEXT_START_WITH' | 'TEXT_DOES_NOT_START_WITH' | 'TEXT_ENDS_WITH' | 'TEXT_DOES_NOT_END_WITH' | 'LIST_CONTAINS' | 'LIST_DOES_NOT_CONTAIN'",
                                                                    }),
                                                                  ).or(
                                                                    type({
                                                                      firstValue: 'string',
                                                                      secondValue: 'string',
                                                                      'operator?':
                                                                        "'NUMBER_IS_GREATER_THAN' | 'NUMBER_IS_LESS_THAN' | 'NUMBER_IS_EQUAL_TO'",
                                                                    }),
                                                                  ),
                                                                ).or(
                                                                  type({
                                                                    firstValue: 'string',
                                                                    secondValue: 'string',
                                                                    'operator?':
                                                                      "'DATE_IS_BEFORE' | 'DATE_IS_EQUAL' | 'DATE_IS_AFTER'",
                                                                  }),
                                                                ),
                                                              ).or(
                                                                type({
                                                                  firstValue: 'string',
                                                                  'operator?':
                                                                    "'EXISTS' | 'DOES_NOT_EXIST' | 'BOOLEAN_IS_TRUE' | 'BOOLEAN_IS_FALSE' | 'LIST_IS_EMPTY' | 'LIST_IS_NOT_EMPTY'",
                                                                }),
                                                              ),
                                                            ).array(),
                                                          ).array(),
                                                          branchType: "'CONDITION'",
                                                          branchName: 'string',
                                                        }),
                                                      ).or(
                                                        type({
                                                          branchType: "'FALLBACK'",
                                                          branchName: 'string',
                                                        }),
                                                      ),
                                                    ).array(),
                                                    executionType:
                                                      "'EXECUTE_ALL_MATCH' | 'EXECUTE_FIRST_MATCH'",
                                                  }),
                                                }),
                                              ),
                                            ),
                                          ).or(
                                            type(
                                              type({
                                                name: type('string').and(
                                                  /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                ),
                                                valid: 'boolean',
                                                displayName: 'string',
                                                'skip?': 'boolean',
                                                type: "'AI_ROUTER'",
                                              }),
                                            ).and(
                                              type({
                                                settings: type({
                                                  'customLogoUrl?': 'string',
                                                  text: 'string',
                                                  question: 'string',
                                                  branches: type(
                                                    type(
                                                      type({
                                                        branchType: "'CONDITION'",
                                                        branchName: 'string',
                                                        'description?': 'string',
                                                      }),
                                                    ).or(
                                                      type({
                                                        branchType: "'FALLBACK'",
                                                        branchName: 'string',
                                                        'description?': 'string',
                                                      }),
                                                    ),
                                                  ).array(),
                                                  'matchMode?': "'BEST_MATCH' | 'ALL_MATCHES'",
                                                  'minConfidence?': 'number >= 0 & number <= 1',
                                                  'model?': 'string',
                                                }),
                                              }),
                                            ),
                                          ),
                                        }).describe('Update Action'),
                                      ),
                                    ).or(
                                      type({
                                        type: "'ADD_ACTION'",
                                        request: type({
                                          parentStep: 'string',
                                          'stepLocationRelativeToParent?':
                                            "'AFTER' | 'INSIDE_LOOP' | 'INSIDE_BATCH' | 'INSIDE_BRANCH' | 'INSIDE_ON_SUCCESS_BRANCH' | 'INSIDE_ON_FAILURE_BRANCH'",
                                          'branchIndex?': 'number',
                                          action: type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type({
                                                        name: type('string').and(
                                                          /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                        ),
                                                        valid: 'boolean',
                                                        displayName: 'string',
                                                        'skip?': 'boolean',
                                                        type: "'CODE'",
                                                      }),
                                                    ).and(
                                                      type({
                                                        settings: type({
                                                          'customLogoUrl?': 'string',
                                                          sourceCode: type({
                                                            packageJson: 'string',
                                                            code: 'string',
                                                          }),
                                                          input: type({ '[string]': 'unknown' }),
                                                          'errorHandlingOptions?': type({
                                                            'continueOnFailure?': type({
                                                              'value?': 'boolean',
                                                            }),
                                                            'retryOnFailure?': type({
                                                              'value?': 'boolean',
                                                            }),
                                                          }),
                                                          'useDeno?': 'boolean',
                                                        }),
                                                      }),
                                                    ),
                                                  ).or(
                                                    type(
                                                      type({
                                                        name: type('string').and(
                                                          /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                        ),
                                                        valid: 'boolean',
                                                        displayName: 'string',
                                                        'skip?': 'boolean',
                                                        type: "'LOOP_ON_ITEMS'",
                                                      }),
                                                    ).and(
                                                      type({
                                                        settings: type({
                                                          'customLogoUrl?': 'string',
                                                          items: 'string',
                                                        }),
                                                      }),
                                                    ),
                                                  ),
                                                ).or(
                                                  type(
                                                    type({
                                                      name: type('string').and(
                                                        /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                      ),
                                                      valid: 'boolean',
                                                      displayName: 'string',
                                                      'skip?': 'boolean',
                                                      type: "'PROCESS_IN_BATCHES'",
                                                    }),
                                                  ).and(
                                                    type({
                                                      settings: type({
                                                        'customLogoUrl?': 'string',
                                                        items: 'string',
                                                        'batchSize?': 'number',
                                                        'timeoutSeconds?': 'number',
                                                        'errorHandlingOptions?': type({
                                                          'continueOnFailure?': type({
                                                            'value?': 'boolean',
                                                          }),
                                                          'retryOnFailure?': type({
                                                            'value?': 'boolean',
                                                          }),
                                                        }),
                                                      }),
                                                    }),
                                                  ),
                                                ),
                                              ).or(
                                                type(
                                                  type({
                                                    name: type('string').and(
                                                      /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                    ),
                                                    valid: 'boolean',
                                                    displayName: 'string',
                                                    'skip?': 'boolean',
                                                    type: "'PIECE'",
                                                  }),
                                                ).and(
                                                  type({
                                                    settings: type({
                                                      'customLogoUrl?': 'string',
                                                      propertySettings: type({
                                                        '[string]': type({
                                                          type: "'MANUAL' | 'DYNAMIC'",
                                                          'schema?': 'unknown',
                                                        }),
                                                      }),
                                                      pieceName: 'string',
                                                      pieceVersion: type('string').and(
                                                        /^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/,
                                                      ),
                                                      'actionName?': 'string',
                                                      input: type({ '[string]': 'unknown' }),
                                                      'errorHandlingOptions?': type({
                                                        'continueOnFailure?': type({
                                                          'value?': 'boolean',
                                                        }),
                                                        'retryOnFailure?': type({
                                                          'value?': 'boolean',
                                                        }),
                                                      }),
                                                    }),
                                                  }),
                                                ),
                                              ),
                                            ).or(
                                              type(
                                                type({
                                                  name: type('string').and(
                                                    /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                  ),
                                                  valid: 'boolean',
                                                  displayName: 'string',
                                                  'skip?': 'boolean',
                                                  type: "'ROUTER'",
                                                }),
                                              ).and(
                                                type({
                                                  settings: type({
                                                    'customLogoUrl?': 'string',
                                                    branches: type(
                                                      type(
                                                        type({
                                                          conditions: type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type({
                                                                      firstValue: 'string',
                                                                      secondValue: 'string',
                                                                      'caseSensitive?': 'boolean',
                                                                      'operator?':
                                                                        "'TEXT_CONTAINS' | 'TEXT_DOES_NOT_CONTAIN' | 'TEXT_EXACTLY_MATCHES' | 'TEXT_DOES_NOT_EXACTLY_MATCH' | 'TEXT_START_WITH' | 'TEXT_DOES_NOT_START_WITH' | 'TEXT_ENDS_WITH' | 'TEXT_DOES_NOT_END_WITH' | 'LIST_CONTAINS' | 'LIST_DOES_NOT_CONTAIN'",
                                                                    }),
                                                                  ).or(
                                                                    type({
                                                                      firstValue: 'string',
                                                                      secondValue: 'string',
                                                                      'operator?':
                                                                        "'NUMBER_IS_GREATER_THAN' | 'NUMBER_IS_LESS_THAN' | 'NUMBER_IS_EQUAL_TO'",
                                                                    }),
                                                                  ),
                                                                ).or(
                                                                  type({
                                                                    firstValue: 'string',
                                                                    secondValue: 'string',
                                                                    'operator?':
                                                                      "'DATE_IS_BEFORE' | 'DATE_IS_EQUAL' | 'DATE_IS_AFTER'",
                                                                  }),
                                                                ),
                                                              ).or(
                                                                type({
                                                                  firstValue: 'string',
                                                                  'operator?':
                                                                    "'EXISTS' | 'DOES_NOT_EXIST' | 'BOOLEAN_IS_TRUE' | 'BOOLEAN_IS_FALSE' | 'LIST_IS_EMPTY' | 'LIST_IS_NOT_EMPTY'",
                                                                }),
                                                              ),
                                                            ).array(),
                                                          ).array(),
                                                          branchType: "'CONDITION'",
                                                          branchName: 'string',
                                                        }),
                                                      ).or(
                                                        type({
                                                          branchType: "'FALLBACK'",
                                                          branchName: 'string',
                                                        }),
                                                      ),
                                                    ).array(),
                                                    executionType:
                                                      "'EXECUTE_ALL_MATCH' | 'EXECUTE_FIRST_MATCH'",
                                                  }),
                                                }),
                                              ),
                                            ),
                                          ).or(
                                            type(
                                              type({
                                                name: type('string').and(
                                                  /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                ),
                                                valid: 'boolean',
                                                displayName: 'string',
                                                'skip?': 'boolean',
                                                type: "'AI_ROUTER'",
                                              }),
                                            ).and(
                                              type({
                                                settings: type({
                                                  'customLogoUrl?': 'string',
                                                  text: 'string',
                                                  question: 'string',
                                                  branches: type(
                                                    type(
                                                      type({
                                                        branchType: "'CONDITION'",
                                                        branchName: 'string',
                                                        'description?': 'string',
                                                      }),
                                                    ).or(
                                                      type({
                                                        branchType: "'FALLBACK'",
                                                        branchName: 'string',
                                                        'description?': 'string',
                                                      }),
                                                    ),
                                                  ).array(),
                                                  'matchMode?': "'BEST_MATCH' | 'ALL_MATCHES'",
                                                  'minConfidence?': 'number >= 0 & number <= 1',
                                                  'model?': 'string',
                                                }),
                                              }),
                                            ),
                                          ),
                                        }),
                                      }).describe('Add Action'),
                                    ),
                                  ).or(
                                    type({
                                      type: "'UPDATE_TRIGGER'",
                                      request: type(
                                        type({
                                          name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                                          valid: 'boolean',
                                          displayName: 'string',
                                          'nextAction?': 'unknown',
                                          type: "'EMPTY'",
                                          settings: 'unknown',
                                        }),
                                      ).or(
                                        type(
                                          type({
                                            name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                                            valid: 'boolean',
                                            displayName: 'string',
                                            'nextAction?': 'unknown',
                                            type: "'PIECE_TRIGGER'",
                                          }),
                                        ).and(
                                          type({
                                            settings: type({
                                              propertySettings: type({
                                                '[string]': type({
                                                  type: "'MANUAL' | 'DYNAMIC'",
                                                  'schema?': 'unknown',
                                                }),
                                              }),
                                              'customLogoUrl?': 'string',
                                              pieceName: 'string',
                                              pieceVersion: type('string').and(
                                                /^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/,
                                              ),
                                              'triggerName?': 'string',
                                              input: type({ '[string]': 'unknown' }),
                                            }),
                                          }),
                                        ),
                                      ),
                                    }).describe('Update Trigger'),
                                  ),
                                ).or(
                                  type({
                                    type: "'CHANGE_FOLDER'",
                                    request: type({ 'folderId?': 'string | null' }),
                                  }).describe('Change Folder'),
                                ),
                              ).or(
                                type({
                                  type: "'DUPLICATE_ACTION'",
                                  request: type({ stepName: 'string' }),
                                }).describe('Duplicate Action'),
                              ),
                            ).or(
                              type({
                                type: "'DELETE_BRANCH'",
                                request: type({ branchIndex: 'number', stepName: 'string' }),
                              }).describe('Delete Branch'),
                            ),
                          ).or(
                            type({
                              type: "'ADD_BRANCH'",
                              request: type({
                                branchIndex: 'number',
                                stepName: 'string',
                                'conditions?': type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type({
                                            firstValue: 'string',
                                            secondValue: 'string',
                                            'caseSensitive?': 'boolean',
                                            'operator?':
                                              "'TEXT_CONTAINS' | 'TEXT_DOES_NOT_CONTAIN' | 'TEXT_EXACTLY_MATCHES' | 'TEXT_DOES_NOT_EXACTLY_MATCH' | 'TEXT_START_WITH' | 'TEXT_DOES_NOT_START_WITH' | 'TEXT_ENDS_WITH' | 'TEXT_DOES_NOT_END_WITH' | 'LIST_CONTAINS' | 'LIST_DOES_NOT_CONTAIN'",
                                          }),
                                        ).or(
                                          type({
                                            firstValue: 'string',
                                            secondValue: 'string',
                                            'operator?':
                                              "'NUMBER_IS_GREATER_THAN' | 'NUMBER_IS_LESS_THAN' | 'NUMBER_IS_EQUAL_TO'",
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          firstValue: 'string',
                                          secondValue: 'string',
                                          'operator?':
                                            "'DATE_IS_BEFORE' | 'DATE_IS_EQUAL' | 'DATE_IS_AFTER'",
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        firstValue: 'string',
                                        'operator?':
                                          "'EXISTS' | 'DOES_NOT_EXIST' | 'BOOLEAN_IS_TRUE' | 'BOOLEAN_IS_FALSE' | 'LIST_IS_EMPTY' | 'LIST_IS_NOT_EMPTY'",
                                      }),
                                    ),
                                  ).array(),
                                ).array(),
                                'description?': 'string',
                                branchName: 'string',
                              }),
                            }).describe('Add Branch'),
                          ),
                        ).or(
                          type({
                            type: "'DUPLICATE_BRANCH'",
                            request: type({ branchIndex: 'number', stepName: 'string' }),
                          }).describe('Duplicate Branch'),
                        ),
                      ).or(
                        type({
                          type: "'SET_SKIP_ACTION'",
                          request: type({ names: 'string[]', skip: 'boolean' }),
                        }).describe('Skip Action'),
                      ),
                    ).or(
                      type({
                        type: "'UPDATE_METADATA'",
                        request: type({
                          'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
                        }),
                      }).describe('Update Metadata'),
                    ),
                  ).or(
                    type({
                      type: "'MOVE_BRANCH'",
                      request: type({
                        sourceBranchIndex: 'number',
                        targetBranchIndex: 'number',
                        stepName: 'string',
                      }),
                    }),
                  ),
                ).or(
                  type({
                    type: "'SAVE_SAMPLE_DATA'",
                    request: type({
                      stepName: 'string',
                      payload: 'unknown',
                      type: "'INPUT' | 'OUTPUT'",
                    }),
                  }),
                ),
              ).or(
                type({
                  type: "'UPDATE_MINUTES_SAVED'",
                  request: type({ 'timeSavedPerRun?': 'number | null' }),
                }).describe('Update Minutes Saved'),
              ),
            ).or(
              type({ type: "'UPDATE_OWNER'", request: type({ ownerId: 'string' }) }).describe(
                'Update Owner',
              ),
            ),
          ).or(
            type({
              type: "'UPDATE_NOTE'",
              request: type({
                id: 'string',
                content: 'string',
                'ownerId?': 'string | null',
                color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
                position: type({ x: 'number', y: 'number' }),
                size: type({ width: 'number', height: 'number' }),
              }),
            }).describe('Update Note'),
          ),
        ).or(
          type({ type: "'DELETE_NOTE'", request: type({ id: 'string' }) }).describe('Delete Note'),
        ),
      ).or(
        type({
          type: "'ADD_NOTE'",
          request: type({
            id: 'string',
            content: 'string',
            color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
            position: type({ x: 'number', y: 'number' }),
            size: type({ width: 'number', height: 'number' }),
          }),
        }).describe('Add Note'),
      ),
    ).or(
      type({
        type: "'UPDATE_SAMPLE_DATA_INFO'",
        request: type({
          stepName: 'string',
          'sampleDataSettings?': type(
            type({ 'sampleDataFileId?': 'string', 'sampleDataInputFileId?': 'string' }),
          ).or('null'),
        }),
      }).describe('Update Sample Data Info'),
    ),
    'reason?': 'string',
    'project?': type({ displayName: 'string', 'externalId?': 'string | null' }),
  }),
})

export type FlowUpdatedInput = typeof FlowUpdatedInputSchema.infer

export const FlowDeletedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.deleted'",
  data: type({
    flow: type({ id: 'string', externalId: 'string', created: 'string', updated: 'string' }),
    flowVersion: type({
      id: 'string',
      displayName: 'string',
      flowId: 'string',
      created: 'string',
      updated: 'string',
    }),
    'project?': type({ displayName: 'string', 'externalId?': 'string | null' }),
  }),
})

export type FlowDeletedInput = typeof FlowDeletedInputSchema.infer

export const FlowPublishedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.published'",
  data: type({
    flow: type({ id: 'string', externalId: 'string', created: 'string', updated: 'string' }),
    flowVersion: type({
      id: 'string',
      displayName: 'string',
      flowId: 'string',
      created: 'string',
      updated: 'string',
    }),
    'project?': type({ displayName: 'string', 'externalId?': 'string | null' }),
  }),
})

export type FlowPublishedInput = typeof FlowPublishedInputSchema.infer

export const FlowActivatedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.activated'",
  data: type({
    flow: type({ id: 'string', externalId: 'string', created: 'string', updated: 'string' }),
    flowVersion: type({
      id: 'string',
      displayName: 'string',
      flowId: 'string',
      created: 'string',
      updated: 'string',
    }),
    'project?': type({ displayName: 'string', 'externalId?': 'string | null' }),
  }),
})

export type FlowActivatedInput = typeof FlowActivatedInputSchema.infer

export const FlowDeactivatedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.deactivated'",
  data: type({
    flow: type({ id: 'string', externalId: 'string', created: 'string', updated: 'string' }),
    flowVersion: type({
      id: 'string',
      displayName: 'string',
      flowId: 'string',
      created: 'string',
      updated: 'string',
    }),
    'project?': type({ displayName: 'string', 'externalId?': 'string | null' }),
  }),
})

export type FlowDeactivatedInput = typeof FlowDeactivatedInputSchema.infer

export const ConnectionUpsertedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'connection.upserted'",
  data: type({
    connection: type({
      displayName: 'string',
      externalId: 'string',
      pieceName: 'string',
      status: 'string',
      type: 'string',
      id: 'string',
      created: 'string',
      updated: 'string',
    }),
    'project?': type({ displayName: 'string' }),
  }),
})

export type ConnectionUpsertedInput = typeof ConnectionUpsertedInputSchema.infer

export const ConnectionDeletedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'connection.deleted'",
  data: type({
    connection: type({
      displayName: 'string',
      externalId: 'string',
      pieceName: 'string',
      status: 'string',
      type: 'string',
      id: 'string',
      created: 'string',
      updated: 'string',
    }),
    'project?': type({ displayName: 'string' }),
  }),
})

export type ConnectionDeletedInput = typeof ConnectionDeletedInputSchema.infer

export const FolderCreatedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'folder.created'",
  data: type({
    folder: type({ id: 'string', displayName: 'string', created: 'string', updated: 'string' }),
    'project?': type({ displayName: 'string' }),
  }),
})

export type FolderCreatedInput = typeof FolderCreatedInputSchema.infer

export const FolderUpdatedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'folder.updated'",
  data: type({
    folder: type({ id: 'string', displayName: 'string', created: 'string', updated: 'string' }),
    'project?': type({ displayName: 'string' }),
  }),
})

export type FolderUpdatedInput = typeof FolderUpdatedInputSchema.infer

export const FolderDeletedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'folder.deleted'",
  data: type({
    folder: type({ id: 'string', displayName: 'string', created: 'string', updated: 'string' }),
    'project?': type({ displayName: 'string' }),
  }),
})

export type FolderDeletedInput = typeof FolderDeletedInputSchema.infer

export const FlowRunStartedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.run.started'",
  data: type({
    flowRun: type({
      id: 'string',
      'startTime?': 'string | null',
      'finishTime?': 'string | null',
      'duration?': 'number',
      'triggeredBy?': 'string',
      environment: 'string',
      flowId: 'string',
      flowVersionId: 'string',
      'stepNameToTest?': 'string | null',
      'flowDisplayName?': 'string',
      status: 'string',
    }),
    'project?': type({ displayName: 'string' }),
  }),
})

export type FlowRunStartedInput = typeof FlowRunStartedInputSchema.infer

export const FlowRunFinishedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.run.finished'",
  data: type({
    flowRun: type({
      id: 'string',
      'startTime?': 'string | null',
      'finishTime?': 'string | null',
      'duration?': 'number',
      'triggeredBy?': 'string',
      environment: 'string',
      flowId: 'string',
      flowVersionId: 'string',
      'stepNameToTest?': 'string | null',
      'flowDisplayName?': 'string',
      status: 'string',
    }),
    'project?': type({ displayName: 'string' }),
  }),
})

export type FlowRunFinishedInput = typeof FlowRunFinishedInputSchema.infer

export const FlowRunRetriedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.run.retried'",
  data: type({
    flowRun: type({
      id: 'string',
      'startTime?': 'string | null',
      'finishTime?': 'string | null',
      'duration?': 'number',
      'triggeredBy?': 'string',
      environment: 'string',
      flowId: 'string',
      flowVersionId: 'string',
      'stepNameToTest?': 'string | null',
      'flowDisplayName?': 'string',
      status: 'string',
    }),
    'project?': type({ displayName: 'string' }),
  }),
})

export type FlowRunRetriedInput = typeof FlowRunRetriedInputSchema.infer

export const AgentActionExecutedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'agent.action.executed'",
  data: type({
    source: "'CHAT' | 'FLOW_STEP' | 'AGENT' | 'AGENT_BUILDER'",
    'conversation?': type({
      id: 'string',
      source: "'CHAT' | 'FLOW_STEP' | 'AGENT' | 'AGENT_BUILDER'",
    }),
    'agent?': type({ id: 'string', 'displayName?': 'string' }),
    'flow?': type({ id: 'string', runId: 'string' }),
    action: type(
      type({
        kind: "'PIECE'",
        pieceName: 'string',
        pieceDisplayName: 'string',
        actionName: 'string',
        displayName: 'string',
      }),
    ).or(type({ kind: "'FLOW'", flowId: 'string', displayName: 'string' })),
    'outcome?': "'SUCCEEDED' | 'FAILED'",
    'connection?': type({ externalId: 'string', 'label?': 'string' }),
  }),
})

export type AgentActionExecutedInput = typeof AgentActionExecutedInputSchema.infer

export const UserSignedUpInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'user.signed.up'",
  data: type({
    'source?': "'credentials' | 'sso' | 'managed'",
    'method?': "'EMAIL' | 'GOOGLE' | 'SAML' | 'JWT'",
    'user?': type({ email: 'string', id: 'string', firstName: 'string', lastName: 'string' }),
  }),
})

export type UserSignedUpInput = typeof UserSignedUpInputSchema.infer

export const UserSignedInInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'user.signed.in'",
  data: type({
    'user?': type({ email: 'string', id: 'string', firstName: 'string', lastName: 'string' }),
    'method?': "'EMAIL' | 'GOOGLE' | 'SAML' | 'JWT'",
  }),
})

export type UserSignedInInput = typeof UserSignedInInputSchema.infer

export const UserPasswordResetInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'user.password.reset'",
  data: type({
    'user?': type({ email: 'string', id: 'string', firstName: 'string', lastName: 'string' }),
  }),
})

export type UserPasswordResetInput = typeof UserPasswordResetInputSchema.infer

export const UserInvitationSentInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'user.invitation.sent'",
  data: type({
    invitation: type({
      id: 'string',
      email: 'string',
      type: "'PLATFORM' | 'PROJECT'",
      'platformRole?': "'ADMIN' | 'MEMBER' | 'OPERATOR' | null",
      'projectId?': 'string | null',
    }),
    'projectRole?': type(type({ id: 'string', name: 'string' })).or('null'),
  }),
})

export type UserInvitationSentInput = typeof UserInvitationSentInputSchema.infer

export const UserInvitationAcceptedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'user.invitation.accepted'",
  data: type({
    invitation: type({
      id: 'string',
      email: 'string',
      type: "'PLATFORM' | 'PROJECT'",
      'platformRole?': "'ADMIN' | 'MEMBER' | 'OPERATOR' | null",
      'projectId?': 'string | null',
    }),
    'projectRole?': type(type({ id: 'string', name: 'string' })).or('null'),
  }),
})

export type UserInvitationAcceptedInput = typeof UserInvitationAcceptedInputSchema.infer

export const UserInvitationDeletedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'user.invitation.deleted'",
  data: type({
    invitation: type({
      id: 'string',
      email: 'string',
      type: "'PLATFORM' | 'PROJECT'",
      'platformRole?': "'ADMIN' | 'MEMBER' | 'OPERATOR' | null",
      'projectId?': 'string | null',
    }),
    'projectRole?': type(type({ id: 'string', name: 'string' })).or('null'),
  }),
})

export type UserInvitationDeletedInput = typeof UserInvitationDeletedInputSchema.infer

export const UserEmailVerifiedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'user.email.verified'",
  data: type({
    'user?': type({ email: 'string', id: 'string', firstName: 'string', lastName: 'string' }),
  }),
})

export type UserEmailVerifiedInput = typeof UserEmailVerifiedInputSchema.infer

export const SigningKeyCreatedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'signing.key.created'",
  data: type({
    signingKey: type({ id: 'string', created: 'string', updated: 'string', displayName: 'string' }),
  }),
})

export type SigningKeyCreatedInput = typeof SigningKeyCreatedInputSchema.infer

export const ProjectRoleCreatedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'project.role.created' | 'project.role.updated' | 'project.role.deleted'",
  data: type({
    projectRole: type({
      id: 'string',
      created: 'string',
      updated: 'string',
      name: 'string',
      permissions: 'string[]',
      'platformId?': 'string | null',
    }),
  }),
})

export type ProjectRoleCreatedInput = typeof ProjectRoleCreatedInputSchema.infer

export const ProjectReleaseCreatedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'project.release.created'",
  data: type({
    release: type({
      name: 'string',
      'description?': 'string | null',
      type: 'string',
      projectId: 'string',
      'importedByUser?': type({
        id: 'string',
        email: 'string',
        firstName: 'string',
        status: 'string',
        'externalId?': 'string | null',
        'platformId?': 'string | null',
        platformRole: 'string',
        lastName: 'string',
        created: 'string',
        updated: 'string',
        'lastActiveDate?': 'string | null',
        'imageUrl?': 'string | null',
      }),
    }),
  }),
})

export type ProjectReleaseCreatedInput = typeof ProjectReleaseCreatedInputSchema.infer

export const TemplateInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  name: 'string',
  type: "'OFFICIAL' | 'SHARED' | 'CUSTOM'",
  summary: 'string',
  description: 'string',
  tags: type(
    type({ title: 'string', color: type('string').and(/^#[0-9A-Fa-f]{6}$/), 'icon?': 'string' }),
  ).array(),
  'blogUrl?': 'string | null',
  'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
  author: 'string',
  categories: 'string[]',
  pieces: 'string[]',
  'platformId?': 'string | null',
  'flows?': type(
    type({
      displayName: 'string',
      trigger: type(
        type({
          name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
          valid: 'boolean',
          displayName: 'string',
          'nextAction?': 'unknown',
          lastUpdatedDate: 'string',
          type: "'PIECE_TRIGGER'",
          settings: type({
            'sampleData?': type({
              'sampleDataFileId?': 'string',
              'sampleDataInputFileId?': 'string',
              'lastTestDate?': 'string',
            }),
            propertySettings: type({
              '[string]': type({ type: "'MANUAL' | 'DYNAMIC'", 'schema?': 'unknown' }),
            }),
            'customLogoUrl?': 'string',
            pieceName: 'string',
            pieceVersion: type('string').and(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
            'triggerName?': 'string',
            input: type({ '[string]': 'unknown' }),
          }),
        }),
      ).or(
        type({
          name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
          valid: 'boolean',
          displayName: 'string',
          'nextAction?': 'unknown',
          lastUpdatedDate: 'string',
          type: "'EMPTY'",
          settings: 'unknown',
        }),
      ),
      valid: 'boolean',
      'schemaVersion?': 'string | null',
      'description?': 'string',
      'notes?': type(
        type({
          id: 'string',
          content: 'string',
          'ownerId?': 'string | null',
          color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
          position: type({ x: 'number', y: 'number' }),
          size: type({ width: 'number', height: 'number' }),
          createdAt: 'string',
          updatedAt: 'string',
        }),
      ).array(),
    }),
  ).array(),
  'tables?': type(
    type({
      name: 'string',
      externalId: 'string',
      fields: type(
        type({
          name: 'string',
          type: 'string',
          'data?': type(type({ options: type(type({ value: 'string' })).array() })).or('null'),
          externalId: 'string',
        }),
      ).array(),
      'status?': 'string | null',
      'trigger?': 'string | null',
      'data?': type(
        type({
          type: "'CSV'",
          rows: type(type(type({ fieldId: 'string', value: 'string' })).array()).array(),
        }),
      ).or('null'),
    }),
  ).array(),
  status: "'PUBLISHED' | 'ARCHIVED'",
})

export type TemplateInput = typeof TemplateInputSchema.infer

export const FolderInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  projectId: 'string',
  displayName: 'string',
  displayOrder: 'number',
})

export type FolderInput = typeof FolderInputSchema.infer

export const UserInputSchema = type({
  id: 'string',
  email: 'string',
  firstName: 'string',
  status: "'ACTIVE' | 'INACTIVE'",
  'externalId?': 'string | null',
  'platformId?': 'string | null',
  platformRole: "'ADMIN' | 'MEMBER' | 'OPERATOR'",
  lastName: 'string',
  created: 'string',
  updated: 'string',
  'lastActiveDate?': 'string | null',
  'imageUrl?': 'string | null',
})

export type UserInput = typeof UserInputSchema.infer

export const UserInvitationInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  email: 'string',
  status: "'PENDING' | 'ACCEPTED'",
  type: "'PLATFORM' | 'PROJECT'",
  platformId: 'string',
  'platformRole?': "'ADMIN' | 'MEMBER' | 'OPERATOR' | null",
  'projectId?': 'string | null',
  'projectRoleId?': 'string | null',
  'projectRole?': type(
    type({
      id: 'string',
      created: 'string',
      updated: 'string',
      name: 'string',
      permissions: 'string[]',
      'platformId?': 'string | null',
      type: 'string',
      'userCount?': 'number',
    }),
  ).or('null'),
})

export type UserInvitationInput = typeof UserInvitationInputSchema.infer

export const ProjectMemberInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: type('string').and(/^[0-9a-zA-Z]{21}$/),
  userId: type('string').and(/^[0-9a-zA-Z]{21}$/),
  projectId: 'string',
  projectRoleId: type('string').and(/^[0-9a-zA-Z]{21}$/),
})

export type ProjectMemberInput = typeof ProjectMemberInputSchema.infer

export const ProjectInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  ownerId: 'string',
  displayName: 'string',
  platformId: type('string').and(/^[0-9a-zA-Z]{21}$/),
  'maxConcurrentJobs?': 'number | null',
  type: "'TEAM' | 'PERSONAL'",
  icon: type({
    color:
      "'RED' | 'BLUE' | 'YELLOW' | 'PURPLE' | 'GREEN' | 'PINK' | 'VIOLET' | 'ORANGE' | 'DARK_GREEN' | 'CYAN' | 'LAVENDER' | 'DEEP_ORANGE'",
  }),
  'externalId?': 'string | null',
  releasesEnabled: 'boolean',
  'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'poolId?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).or('null'),
  plan: type({
    id: 'string',
    created: 'string',
    updated: 'string',
    projectId: 'string',
    'locked?': 'boolean',
    name: 'string',
    piecesFilterType: "'NONE' | 'ALLOWED'",
    pieces: 'string[]',
  }),
  analytics: type({
    totalUsers: 'number',
    activeUsers: 'number',
    totalFlows: 'number',
    activeFlows: 'number',
  }),
})

export type ProjectInput = typeof ProjectInputSchema.infer

export const FlowInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  projectId: 'string',
  externalId: 'string',
  'ownerId?': 'string | null',
  'folderId?': 'string | null',
  status: "'ENABLED' | 'DISABLED'",
  'publishedVersionId?': 'string | null',
  'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
  operationStatus: "'NONE' | 'DELETING' | 'ENABLING' | 'DISABLING'",
  'timeSavedPerRun?': 'number | null',
  'templateId?': 'string | null',
})

export type FlowInput = typeof FlowInputSchema.infer

export const FlowRunInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  projectId: 'string',
  flowId: 'string',
  'parentRunId?': 'string',
  failParentOnFailure: 'boolean',
  'triggeredBy?': 'string',
  'tags?': 'string[]',
  flowVersionId: 'string',
  'flowVersion?': type({ 'displayName?': 'string' }),
  'logsFileId?': 'string | null',
  status:
    "'FAILED' | 'QUOTA_EXCEEDED' | 'INTERNAL_ERROR' | 'PAUSED' | 'QUEUED' | 'RUNNING' | 'SUCCEEDED' | 'MEMORY_LIMIT_EXCEEDED' | 'TIMEOUT' | 'CANCELED' | 'LOG_SIZE_EXCEEDED'",
  'startTime?': 'string | null',
  'finishTime?': 'string | null',
  environment: "'PRODUCTION' | 'TESTING'",
  'steps?': type(type({ '[string]': 'unknown' })).or('null'),
  'failedStep?': type({ name: 'string', displayName: 'string' }),
  'stepNameToTest?': 'string',
  'archivedAt?': 'string | null',
  'stepsCount?': 'number',
})

export type FlowRunInput = typeof FlowRunInputSchema.infer

export const AppConnectionInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  externalId: 'string',
  displayName: 'string',
  type: "'OAUTH2' | 'PLATFORM_OAUTH2' | 'CLOUD_OAUTH2' | 'SECRET_TEXT' | 'BASIC_AUTH' | 'CUSTOM_AUTH' | 'NO_AUTH'",
  pieceName: 'string',
  projectIds: type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array(),
  'platformId?': 'string | null',
  scope: "'PROJECT' | 'PLATFORM'",
  status: "'ACTIVE' | 'MISSING' | 'ERROR'",
  'ownerId?': 'string | null',
  'owner?': type(UserInputSchema).or('null'),
  'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'flowIds?': type(type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array()).or('null'),
  pieceVersion: 'string',
  preSelectForNewProjects: 'boolean',
  usingSecretManager: 'boolean',
})

export type AppConnectionInput = typeof AppConnectionInputSchema.infer

export const PieceInputSchema = type({
  'id?': 'string',
  name: 'string',
  displayName: 'string',
  logoUrl: 'string',
  description: 'string',
  authors: 'string[]',
  'platformId?': 'string',
  'directoryPath?': 'string',
  'auth?': type(
    type(
      type(
        type(
          type({
            displayName: 'string',
            'description?': 'string',
            username: type({ displayName: 'string', 'description?': 'string' }),
            password: type({ displayName: 'string', 'description?': 'string' }),
            type: "'BASIC_AUTH'",
            required: 'boolean',
            'defaultValue?': 'unknown',
          }),
        ).or(
          type({
            displayName: 'string',
            'description?': 'string',
            props: type({
              '[string]': type(
                type(
                  type(
                    type(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        type: "'SHORT_TEXT'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                      }),
                    ).or(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        type: "'LONG_TEXT'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                      }),
                    ),
                  ).or(
                    type({
                      displayName: 'string',
                      'description?': 'string',
                      type: "'NUMBER'",
                      required: 'boolean',
                      'defaultValue?': 'unknown',
                    }),
                  ),
                ).or(
                  type({
                    displayName: 'string',
                    'description?': 'string',
                    type: "'CHECKBOX'",
                    required: 'boolean',
                    'defaultValue?': 'unknown',
                  }),
                ),
              ).or(
                type({
                  displayName: 'string',
                  'description?': 'string',
                  options: type({
                    'disabled?': 'boolean',
                    'placeholder?': 'string',
                    options: type(type({ label: 'string', value: 'unknown' })).array(),
                  }),
                  type: "'STATIC_DROPDOWN'",
                  required: 'boolean',
                  'defaultValue?': 'unknown',
                }),
              ),
            }),
            type: "'CUSTOM_AUTH'",
            required: 'boolean',
            'defaultValue?': 'unknown',
          }),
        ),
      ).or(
        type({
          displayName: 'string',
          'description?': 'string',
          'props?': type({
            '[string]': type(
              type(
                type({
                  displayName: 'string',
                  'description?': 'string',
                  type: "'SHORT_TEXT'",
                  required: 'boolean',
                  'defaultValue?': 'unknown',
                }),
              ).or(
                type({
                  displayName: 'string',
                  'description?': 'string',
                  type: "'SECRET_TEXT'",
                  required: 'boolean',
                  'defaultValue?': 'unknown',
                }),
              ),
            ).or(
              type({
                displayName: 'string',
                'description?': 'string',
                options: type({
                  'disabled?': 'boolean',
                  'placeholder?': 'string',
                  options: type(type({ label: 'string', value: 'unknown' })).array(),
                }),
                type: "'STATIC_DROPDOWN'",
                required: 'boolean',
                'defaultValue?': 'unknown',
              }),
            ),
          }),
          authUrl: 'string',
          tokenUrl: 'string',
          scope: 'string[]',
          'prompt?': "'none' | 'consent' | 'login' | 'omit'",
          'pkce?': 'boolean',
          'pkceMethod?': "'plain' | 'S256'",
          'authorizationMethod?': "'HEADER' | 'BODY'",
          'grantType?':
            "'authorization_code' | 'client_credentials' | 'both_client_credentials_and_authorization_code'",
          'extra?': type({ '[string]': 'string' }),
          type: "'OAUTH2'",
          required: 'boolean',
          'defaultValue?': 'unknown',
        }),
      ),
    ).or(
      type({
        displayName: 'string',
        'description?': 'string',
        type: "'SECRET_TEXT'",
        required: 'boolean',
        'defaultValue?': 'unknown',
      }),
    ),
  ).or(
    type(
      type(
        type(
          type(
            type({
              displayName: 'string',
              'description?': 'string',
              username: type({ displayName: 'string', 'description?': 'string' }),
              password: type({ displayName: 'string', 'description?': 'string' }),
              type: "'BASIC_AUTH'",
              required: 'boolean',
              'defaultValue?': 'unknown',
            }),
          ).or(
            type({
              displayName: 'string',
              'description?': 'string',
              props: type({
                '[string]': type(
                  type(
                    type(
                      type(
                        type({
                          displayName: 'string',
                          'description?': 'string',
                          type: "'SHORT_TEXT'",
                          required: 'boolean',
                          'defaultValue?': 'unknown',
                        }),
                      ).or(
                        type({
                          displayName: 'string',
                          'description?': 'string',
                          type: "'LONG_TEXT'",
                          required: 'boolean',
                          'defaultValue?': 'unknown',
                        }),
                      ),
                    ).or(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        type: "'NUMBER'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                      }),
                    ),
                  ).or(
                    type({
                      displayName: 'string',
                      'description?': 'string',
                      type: "'CHECKBOX'",
                      required: 'boolean',
                      'defaultValue?': 'unknown',
                    }),
                  ),
                ).or(
                  type({
                    displayName: 'string',
                    'description?': 'string',
                    options: type({
                      'disabled?': 'boolean',
                      'placeholder?': 'string',
                      options: type(type({ label: 'string', value: 'unknown' })).array(),
                    }),
                    type: "'STATIC_DROPDOWN'",
                    required: 'boolean',
                    'defaultValue?': 'unknown',
                  }),
                ),
              }),
              type: "'CUSTOM_AUTH'",
              required: 'boolean',
              'defaultValue?': 'unknown',
            }),
          ),
        ).or(
          type({
            displayName: 'string',
            'description?': 'string',
            'props?': type({
              '[string]': type(
                type(
                  type({
                    displayName: 'string',
                    'description?': 'string',
                    type: "'SHORT_TEXT'",
                    required: 'boolean',
                    'defaultValue?': 'unknown',
                  }),
                ).or(
                  type({
                    displayName: 'string',
                    'description?': 'string',
                    type: "'SECRET_TEXT'",
                    required: 'boolean',
                    'defaultValue?': 'unknown',
                  }),
                ),
              ).or(
                type({
                  displayName: 'string',
                  'description?': 'string',
                  options: type({
                    'disabled?': 'boolean',
                    'placeholder?': 'string',
                    options: type(type({ label: 'string', value: 'unknown' })).array(),
                  }),
                  type: "'STATIC_DROPDOWN'",
                  required: 'boolean',
                  'defaultValue?': 'unknown',
                }),
              ),
            }),
            authUrl: 'string',
            tokenUrl: 'string',
            scope: 'string[]',
            'prompt?': "'none' | 'consent' | 'login' | 'omit'",
            'pkce?': 'boolean',
            'pkceMethod?': "'plain' | 'S256'",
            'authorizationMethod?': "'HEADER' | 'BODY'",
            'grantType?':
              "'authorization_code' | 'client_credentials' | 'both_client_credentials_and_authorization_code'",
            'extra?': type({ '[string]': 'string' }),
            type: "'OAUTH2'",
            required: 'boolean',
            'defaultValue?': 'unknown',
          }),
        ),
      ).or(
        type({
          displayName: 'string',
          'description?': 'string',
          type: "'SECRET_TEXT'",
          required: 'boolean',
          'defaultValue?': 'unknown',
        }),
      ),
    ).array(),
  ),
  version: 'string',
  'categories?': type(
    type.enumerated(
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
    ),
  ).array(),
  'minimumSupportedRelease?': 'string',
  'maximumSupportedRelease?': 'string',
  'i18n?': type({ '[string]': type({ '[string]': 'string' }) }),
  actions: type({
    '[string]': type({
      name: 'string',
      displayName: 'string',
      description: 'string',
      props: type({
        '[string]': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type({
                                          displayName: 'string',
                                          'description?': 'string',
                                          type: "'SHORT_TEXT'",
                                          required: 'boolean',
                                          'defaultValue?': 'unknown',
                                        }),
                                      ).or(
                                        type({
                                          displayName: 'string',
                                          'description?': 'string',
                                          type: "'LONG_TEXT'",
                                          required: 'boolean',
                                          'defaultValue?': 'unknown',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        displayName: 'string',
                                        'description?': 'string',
                                        type: "'MARKDOWN'",
                                        required: 'boolean',
                                        'defaultValue?': 'unknown',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      displayName: 'string',
                                      'description?': 'string',
                                      type: "'CHECKBOX'",
                                      required: 'boolean',
                                      'defaultValue?': 'unknown',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    displayName: 'string',
                                    'description?': 'string',
                                    options: type({
                                      'disabled?': 'boolean',
                                      'placeholder?': 'string',
                                      options: type(
                                        type({ label: 'string', value: 'unknown' }),
                                      ).array(),
                                    }),
                                    type: "'STATIC_DROPDOWN'",
                                    required: 'boolean',
                                    'defaultValue?': 'unknown',
                                  }),
                                ),
                              ).or(
                                type({
                                  displayName: 'string',
                                  'description?': 'string',
                                  options: type({
                                    'disabled?': 'boolean',
                                    'placeholder?': 'string',
                                    options: type(
                                      type({ label: 'string', value: 'unknown' }),
                                    ).array(),
                                  }),
                                  type: "'STATIC_MULTI_SELECT_DROPDOWN'",
                                  required: 'boolean',
                                  'defaultValue?': 'unknown',
                                }),
                              ),
                            ).or(
                              type({
                                displayName: 'string',
                                'description?': 'string',
                                type: "'DROPDOWN'",
                                required: 'boolean',
                                'defaultValue?': 'unknown',
                                refreshers: 'string[]',
                              }),
                            ),
                          ).or(
                            type({
                              displayName: 'string',
                              'description?': 'string',
                              type: "'MULTI_SELECT_DROPDOWN'",
                              required: 'boolean',
                              'defaultValue?': 'unknown',
                              refreshers: 'string[]',
                            }),
                          ),
                        ).or(
                          type({
                            refreshers: 'string[]',
                            displayName: 'string',
                            'description?': 'string',
                            type: "'DYNAMIC'",
                            required: 'boolean',
                            'defaultValue?': 'unknown',
                          }),
                        ),
                      ).or(
                        type({
                          displayName: 'string',
                          'description?': 'string',
                          type: "'NUMBER'",
                          required: 'boolean',
                          'defaultValue?': 'unknown',
                        }),
                      ),
                    ).or(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        properties: type({
                          '[string]': type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type({
                                            displayName: 'string',
                                            'description?': 'string',
                                            type: "'SHORT_TEXT'",
                                            required: 'boolean',
                                            'defaultValue?': 'unknown',
                                          }),
                                        ).or(
                                          type({
                                            displayName: 'string',
                                            'description?': 'string',
                                            type: "'LONG_TEXT'",
                                            required: 'boolean',
                                            'defaultValue?': 'unknown',
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          displayName: 'string',
                                          'description?': 'string',
                                          options: type({
                                            'disabled?': 'boolean',
                                            'placeholder?': 'string',
                                            options: type(
                                              type({ label: 'string', value: 'unknown' }),
                                            ).array(),
                                          }),
                                          type: "'STATIC_DROPDOWN'",
                                          required: 'boolean',
                                          'defaultValue?': 'unknown',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        displayName: 'string',
                                        'description?': 'string',
                                        type: "'MULTI_SELECT_DROPDOWN'",
                                        required: 'boolean',
                                        'defaultValue?': 'unknown',
                                        refreshers: 'string[]',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      displayName: 'string',
                                      'description?': 'string',
                                      options: type({
                                        'disabled?': 'boolean',
                                        'placeholder?': 'string',
                                        options: type(
                                          type({ label: 'string', value: 'unknown' }),
                                        ).array(),
                                      }),
                                      type: "'STATIC_MULTI_SELECT_DROPDOWN'",
                                      required: 'boolean',
                                      'defaultValue?': 'unknown',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    displayName: 'string',
                                    'description?': 'string',
                                    type: "'CHECKBOX'",
                                    required: 'boolean',
                                    'defaultValue?': 'unknown',
                                  }),
                                ),
                              ).or(
                                type({
                                  displayName: 'string',
                                  'description?': 'string',
                                  type: "'NUMBER'",
                                  required: 'boolean',
                                  'defaultValue?': 'unknown',
                                }),
                              ),
                            ).or(
                              type({
                                displayName: 'string',
                                'description?': 'string',
                                type: "'FILE'",
                                required: 'boolean',
                                'defaultValue?': 'unknown',
                              }),
                            ),
                          ).or(
                            type({
                              displayName: 'string',
                              'description?': 'string',
                              type: "'DATE_TIME'",
                              required: 'boolean',
                              'defaultValue?': 'unknown',
                            }),
                          ),
                        }),
                        type: "'ARRAY'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                      }),
                    ),
                  ).or(
                    type({
                      displayName: 'string',
                      'description?': 'string',
                      type: "'OBJECT'",
                      required: 'boolean',
                      'defaultValue?': 'unknown',
                    }),
                  ),
                ).or(
                  type({
                    displayName: 'string',
                    'description?': 'string',
                    type: "'JSON'",
                    required: 'boolean',
                    'defaultValue?': 'unknown',
                  }),
                ),
              ).or(
                type({
                  displayName: 'string',
                  'description?': 'string',
                  type: "'DATE_TIME'",
                  required: 'boolean',
                  'defaultValue?': 'unknown',
                }),
              ),
            ).or(
              type({
                displayName: 'string',
                'description?': 'string',
                type: "'FILE'",
                required: 'boolean',
                'defaultValue?': 'unknown',
              }),
            ),
          ).or(
            type({
              displayName: 'string',
              'description?': 'string',
              type: "'COLOR'",
              required: 'boolean',
              'defaultValue?': 'unknown',
            }),
          ),
        ).or(
          type(
            type(
              type(
                type({
                  displayName: 'string',
                  'description?': 'string',
                  username: type({ displayName: 'string', 'description?': 'string' }),
                  password: type({ displayName: 'string', 'description?': 'string' }),
                  type: "'BASIC_AUTH'",
                  required: 'boolean',
                  'defaultValue?': 'unknown',
                }),
              ).or(
                type({
                  displayName: 'string',
                  'description?': 'string',
                  props: type({
                    '[string]': type(
                      type(
                        type(
                          type(
                            type({
                              displayName: 'string',
                              'description?': 'string',
                              type: "'SHORT_TEXT'",
                              required: 'boolean',
                              'defaultValue?': 'unknown',
                            }),
                          ).or(
                            type({
                              displayName: 'string',
                              'description?': 'string',
                              type: "'LONG_TEXT'",
                              required: 'boolean',
                              'defaultValue?': 'unknown',
                            }),
                          ),
                        ).or(
                          type({
                            displayName: 'string',
                            'description?': 'string',
                            type: "'NUMBER'",
                            required: 'boolean',
                            'defaultValue?': 'unknown',
                          }),
                        ),
                      ).or(
                        type({
                          displayName: 'string',
                          'description?': 'string',
                          type: "'CHECKBOX'",
                          required: 'boolean',
                          'defaultValue?': 'unknown',
                        }),
                      ),
                    ).or(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        options: type({
                          'disabled?': 'boolean',
                          'placeholder?': 'string',
                          options: type(type({ label: 'string', value: 'unknown' })).array(),
                        }),
                        type: "'STATIC_DROPDOWN'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                      }),
                    ),
                  }),
                  type: "'CUSTOM_AUTH'",
                  required: 'boolean',
                  'defaultValue?': 'unknown',
                }),
              ),
            ).or(
              type({
                displayName: 'string',
                'description?': 'string',
                'props?': type({
                  '[string]': type(
                    type(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        type: "'SHORT_TEXT'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                      }),
                    ).or(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        type: "'SECRET_TEXT'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                      }),
                    ),
                  ).or(
                    type({
                      displayName: 'string',
                      'description?': 'string',
                      options: type({
                        'disabled?': 'boolean',
                        'placeholder?': 'string',
                        options: type(type({ label: 'string', value: 'unknown' })).array(),
                      }),
                      type: "'STATIC_DROPDOWN'",
                      required: 'boolean',
                      'defaultValue?': 'unknown',
                    }),
                  ),
                }),
                authUrl: 'string',
                tokenUrl: 'string',
                scope: 'string[]',
                'prompt?': "'none' | 'consent' | 'login' | 'omit'",
                'pkce?': 'boolean',
                'pkceMethod?': "'plain' | 'S256'",
                'authorizationMethod?': "'HEADER' | 'BODY'",
                'grantType?':
                  "'authorization_code' | 'client_credentials' | 'both_client_credentials_and_authorization_code'",
                'extra?': type({ '[string]': 'string' }),
                type: "'OAUTH2'",
                required: 'boolean',
                'defaultValue?': 'unknown',
              }),
            ),
          ).or(
            type({
              displayName: 'string',
              'description?': 'string',
              type: "'SECRET_TEXT'",
              required: 'boolean',
              'defaultValue?': 'unknown',
            }),
          ),
        ),
      }),
      requireAuth: 'boolean',
      'errorHandlingOptions?': type({
        retryOnFailure: type({ 'defaultValue?': 'boolean', 'hide?': 'boolean' }),
        continueOnFailure: type({ 'defaultValue?': 'boolean', 'hide?': 'boolean' }),
      }),
    }),
  }),
  triggers: type({
    '[string]': type({
      name: 'string',
      displayName: 'string',
      description: 'string',
      props: type({
        '[string]': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type({
                                          displayName: 'string',
                                          'description?': 'string',
                                          type: "'SHORT_TEXT'",
                                          required: 'boolean',
                                          'defaultValue?': 'unknown',
                                        }),
                                      ).or(
                                        type({
                                          displayName: 'string',
                                          'description?': 'string',
                                          type: "'LONG_TEXT'",
                                          required: 'boolean',
                                          'defaultValue?': 'unknown',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        displayName: 'string',
                                        'description?': 'string',
                                        type: "'MARKDOWN'",
                                        required: 'boolean',
                                        'defaultValue?': 'unknown',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      displayName: 'string',
                                      'description?': 'string',
                                      type: "'CHECKBOX'",
                                      required: 'boolean',
                                      'defaultValue?': 'unknown',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    displayName: 'string',
                                    'description?': 'string',
                                    options: type({
                                      'disabled?': 'boolean',
                                      'placeholder?': 'string',
                                      options: type(
                                        type({ label: 'string', value: 'unknown' }),
                                      ).array(),
                                    }),
                                    type: "'STATIC_DROPDOWN'",
                                    required: 'boolean',
                                    'defaultValue?': 'unknown',
                                  }),
                                ),
                              ).or(
                                type({
                                  displayName: 'string',
                                  'description?': 'string',
                                  options: type({
                                    'disabled?': 'boolean',
                                    'placeholder?': 'string',
                                    options: type(
                                      type({ label: 'string', value: 'unknown' }),
                                    ).array(),
                                  }),
                                  type: "'STATIC_MULTI_SELECT_DROPDOWN'",
                                  required: 'boolean',
                                  'defaultValue?': 'unknown',
                                }),
                              ),
                            ).or(
                              type({
                                displayName: 'string',
                                'description?': 'string',
                                type: "'DROPDOWN'",
                                required: 'boolean',
                                'defaultValue?': 'unknown',
                                refreshers: 'string[]',
                              }),
                            ),
                          ).or(
                            type({
                              displayName: 'string',
                              'description?': 'string',
                              type: "'MULTI_SELECT_DROPDOWN'",
                              required: 'boolean',
                              'defaultValue?': 'unknown',
                              refreshers: 'string[]',
                            }),
                          ),
                        ).or(
                          type({
                            refreshers: 'string[]',
                            displayName: 'string',
                            'description?': 'string',
                            type: "'DYNAMIC'",
                            required: 'boolean',
                            'defaultValue?': 'unknown',
                          }),
                        ),
                      ).or(
                        type({
                          displayName: 'string',
                          'description?': 'string',
                          type: "'NUMBER'",
                          required: 'boolean',
                          'defaultValue?': 'unknown',
                        }),
                      ),
                    ).or(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        properties: type({
                          '[string]': type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type({
                                            displayName: 'string',
                                            'description?': 'string',
                                            type: "'SHORT_TEXT'",
                                            required: 'boolean',
                                            'defaultValue?': 'unknown',
                                          }),
                                        ).or(
                                          type({
                                            displayName: 'string',
                                            'description?': 'string',
                                            type: "'LONG_TEXT'",
                                            required: 'boolean',
                                            'defaultValue?': 'unknown',
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          displayName: 'string',
                                          'description?': 'string',
                                          options: type({
                                            'disabled?': 'boolean',
                                            'placeholder?': 'string',
                                            options: type(
                                              type({ label: 'string', value: 'unknown' }),
                                            ).array(),
                                          }),
                                          type: "'STATIC_DROPDOWN'",
                                          required: 'boolean',
                                          'defaultValue?': 'unknown',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        displayName: 'string',
                                        'description?': 'string',
                                        type: "'MULTI_SELECT_DROPDOWN'",
                                        required: 'boolean',
                                        'defaultValue?': 'unknown',
                                        refreshers: 'string[]',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      displayName: 'string',
                                      'description?': 'string',
                                      options: type({
                                        'disabled?': 'boolean',
                                        'placeholder?': 'string',
                                        options: type(
                                          type({ label: 'string', value: 'unknown' }),
                                        ).array(),
                                      }),
                                      type: "'STATIC_MULTI_SELECT_DROPDOWN'",
                                      required: 'boolean',
                                      'defaultValue?': 'unknown',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    displayName: 'string',
                                    'description?': 'string',
                                    type: "'CHECKBOX'",
                                    required: 'boolean',
                                    'defaultValue?': 'unknown',
                                  }),
                                ),
                              ).or(
                                type({
                                  displayName: 'string',
                                  'description?': 'string',
                                  type: "'NUMBER'",
                                  required: 'boolean',
                                  'defaultValue?': 'unknown',
                                }),
                              ),
                            ).or(
                              type({
                                displayName: 'string',
                                'description?': 'string',
                                type: "'FILE'",
                                required: 'boolean',
                                'defaultValue?': 'unknown',
                              }),
                            ),
                          ).or(
                            type({
                              displayName: 'string',
                              'description?': 'string',
                              type: "'DATE_TIME'",
                              required: 'boolean',
                              'defaultValue?': 'unknown',
                            }),
                          ),
                        }),
                        type: "'ARRAY'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                      }),
                    ),
                  ).or(
                    type({
                      displayName: 'string',
                      'description?': 'string',
                      type: "'OBJECT'",
                      required: 'boolean',
                      'defaultValue?': 'unknown',
                    }),
                  ),
                ).or(
                  type({
                    displayName: 'string',
                    'description?': 'string',
                    type: "'JSON'",
                    required: 'boolean',
                    'defaultValue?': 'unknown',
                  }),
                ),
              ).or(
                type({
                  displayName: 'string',
                  'description?': 'string',
                  type: "'DATE_TIME'",
                  required: 'boolean',
                  'defaultValue?': 'unknown',
                }),
              ),
            ).or(
              type({
                displayName: 'string',
                'description?': 'string',
                type: "'FILE'",
                required: 'boolean',
                'defaultValue?': 'unknown',
              }),
            ),
          ).or(
            type({
              displayName: 'string',
              'description?': 'string',
              type: "'COLOR'",
              required: 'boolean',
              'defaultValue?': 'unknown',
            }),
          ),
        ).or(
          type(
            type(
              type(
                type({
                  displayName: 'string',
                  'description?': 'string',
                  username: type({ displayName: 'string', 'description?': 'string' }),
                  password: type({ displayName: 'string', 'description?': 'string' }),
                  type: "'BASIC_AUTH'",
                  required: 'boolean',
                  'defaultValue?': 'unknown',
                }),
              ).or(
                type({
                  displayName: 'string',
                  'description?': 'string',
                  props: type({
                    '[string]': type(
                      type(
                        type(
                          type(
                            type({
                              displayName: 'string',
                              'description?': 'string',
                              type: "'SHORT_TEXT'",
                              required: 'boolean',
                              'defaultValue?': 'unknown',
                            }),
                          ).or(
                            type({
                              displayName: 'string',
                              'description?': 'string',
                              type: "'LONG_TEXT'",
                              required: 'boolean',
                              'defaultValue?': 'unknown',
                            }),
                          ),
                        ).or(
                          type({
                            displayName: 'string',
                            'description?': 'string',
                            type: "'NUMBER'",
                            required: 'boolean',
                            'defaultValue?': 'unknown',
                          }),
                        ),
                      ).or(
                        type({
                          displayName: 'string',
                          'description?': 'string',
                          type: "'CHECKBOX'",
                          required: 'boolean',
                          'defaultValue?': 'unknown',
                        }),
                      ),
                    ).or(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        options: type({
                          'disabled?': 'boolean',
                          'placeholder?': 'string',
                          options: type(type({ label: 'string', value: 'unknown' })).array(),
                        }),
                        type: "'STATIC_DROPDOWN'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                      }),
                    ),
                  }),
                  type: "'CUSTOM_AUTH'",
                  required: 'boolean',
                  'defaultValue?': 'unknown',
                }),
              ),
            ).or(
              type({
                displayName: 'string',
                'description?': 'string',
                'props?': type({
                  '[string]': type(
                    type(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        type: "'SHORT_TEXT'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                      }),
                    ).or(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        type: "'SECRET_TEXT'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                      }),
                    ),
                  ).or(
                    type({
                      displayName: 'string',
                      'description?': 'string',
                      options: type({
                        'disabled?': 'boolean',
                        'placeholder?': 'string',
                        options: type(type({ label: 'string', value: 'unknown' })).array(),
                      }),
                      type: "'STATIC_DROPDOWN'",
                      required: 'boolean',
                      'defaultValue?': 'unknown',
                    }),
                  ),
                }),
                authUrl: 'string',
                tokenUrl: 'string',
                scope: 'string[]',
                'prompt?': "'none' | 'consent' | 'login' | 'omit'",
                'pkce?': 'boolean',
                'pkceMethod?': "'plain' | 'S256'",
                'authorizationMethod?': "'HEADER' | 'BODY'",
                'grantType?':
                  "'authorization_code' | 'client_credentials' | 'both_client_credentials_and_authorization_code'",
                'extra?': type({ '[string]': 'string' }),
                type: "'OAUTH2'",
                required: 'boolean',
                'defaultValue?': 'unknown',
              }),
            ),
          ).or(
            type({
              displayName: 'string',
              'description?': 'string',
              type: "'SECRET_TEXT'",
              required: 'boolean',
              'defaultValue?': 'unknown',
            }),
          ),
        ),
      }),
      'errorHandlingOptions?': type({
        retryOnFailure: type({ 'defaultValue?': 'boolean', 'hide?': 'boolean' }),
        continueOnFailure: type({ 'defaultValue?': 'boolean', 'hide?': 'boolean' }),
      }),
      type: "'POLLING' | 'WEBHOOK' | 'APP_WEBHOOK' | 'MANUAL'",
      sampleData: 'unknown',
      'handshakeConfiguration?': 'unknown',
      'renewConfiguration?': type(type({ strategy: "'CRON'", cronExpression: 'string' })).or(
        type({ strategy: "'NONE'" }),
      ),
      testStrategy: "'SIMULATION' | 'TEST_FUNCTION'",
    }),
  }),
})

export type PieceInput = typeof PieceInputSchema.infer

export const GitRepoInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  remoteUrl: 'string',
  branch: 'string',
  branchType: "'PRODUCTION' | 'DEVELOPMENT'",
  projectId: 'string',
  slug: 'string',
})

export type GitRepoInput = typeof GitRepoInputSchema.infer

export const ProjectReleaseInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  projectId: 'string',
  name: 'string',
  'description?': 'string | null',
  'importedBy?': 'string | null',
  fileId: 'string',
  type: "'GIT' | 'PROJECT' | 'ROLLBACK'",
  'importedByUser?': UserInputSchema,
})

export type ProjectReleaseInput = typeof ProjectReleaseInputSchema.infer

export const EmbeddingInputSchema = type({
  allowedEmbedOrigins: type(
    type(
      type('string.url').narrow(
        (data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'),
      ),
    ).array(),
  ).and(type('1 <= unknown[] <= 50')),
})

export type EmbeddingInput = typeof EmbeddingInputSchema.infer

export const FlowCreatedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.created'",
  data: type({
    flow: type({
      id: 'string',
      externalId: 'string',
      created: 'string',
      updated: 'string',
      '+': 'reject',
    }),
    'project?': type({ displayName: 'string', 'externalId?': 'string | null', '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type FlowCreated = typeof FlowCreatedSchema.infer

export const FlowUpdatedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.updated'",
  data: type({
    flow: type({
      id: 'string',
      externalId: 'string',
      created: 'string',
      updated: 'string',
      '+': 'reject',
    }),
    flowVersion: type({
      id: 'string',
      displayName: 'string',
      flowId: 'string',
      created: 'string',
      updated: 'string',
      '+': 'reject',
    }),
    request: type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type({
                                                        type: "'MOVE_ACTION'",
                                                        request: type({
                                                          name: 'string',
                                                          newParentStep: 'string',
                                                          'stepLocationRelativeToNewParent?':
                                                            "'AFTER' | 'INSIDE_LOOP' | 'INSIDE_BATCH' | 'INSIDE_BRANCH' | 'INSIDE_ON_SUCCESS_BRANCH' | 'INSIDE_ON_FAILURE_BRANCH'",
                                                          'branchIndex?': 'number',
                                                          '+': 'reject',
                                                        }),
                                                        '+': 'reject',
                                                      }).describe('Move Action'),
                                                    ).or(
                                                      type({
                                                        type: "'CHANGE_STATUS'",
                                                        request: type({
                                                          status: "'ENABLED' | 'DISABLED'",
                                                          '+': 'reject',
                                                        }),
                                                        '+': 'reject',
                                                      }).describe('Change Status'),
                                                    ),
                                                  ).or(
                                                    type({
                                                      type: "'LOCK_AND_PUBLISH'",
                                                      request: type({
                                                        'status?': "'ENABLED' | 'DISABLED'",
                                                        '+': 'reject',
                                                      }),
                                                      '+': 'reject',
                                                    }).describe('Lock and Publish'),
                                                  ),
                                                ).or(
                                                  type({
                                                    type: "'USE_AS_DRAFT'",
                                                    request: type({
                                                      versionId: 'string',
                                                      '+': 'reject',
                                                    }),
                                                    '+': 'reject',
                                                  }).describe('Copy as Draft'),
                                                ),
                                              ).or(
                                                type({
                                                  type: "'LOCK_FLOW'",
                                                  request: type({ '+': 'reject' }),
                                                  '+': 'reject',
                                                }).describe('Lock Flow'),
                                              ),
                                            ).or(
                                              type({
                                                type: "'IMPORT_FLOW'",
                                                request: type({
                                                  displayName: 'string',
                                                  trigger: type(
                                                    type({
                                                      name: type('string').and(
                                                        /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                      ),
                                                      valid: 'boolean',
                                                      displayName: 'string',
                                                      'nextAction?': 'unknown',
                                                      lastUpdatedDate: 'string',
                                                      type: "'PIECE_TRIGGER'",
                                                      settings: type({
                                                        'sampleData?': type({
                                                          'sampleDataFileId?': 'string',
                                                          'sampleDataInputFileId?': 'string',
                                                          'lastTestDate?': 'string',
                                                          '+': 'reject',
                                                        }),
                                                        propertySettings: type({
                                                          '[string]': type({
                                                            type: "'MANUAL' | 'DYNAMIC'",
                                                            'schema?': 'unknown',
                                                            '+': 'reject',
                                                          }),
                                                        }),
                                                        'customLogoUrl?': 'string',
                                                        pieceName: 'string',
                                                        pieceVersion: type('string').and(
                                                          /^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/,
                                                        ),
                                                        'triggerName?': 'string',
                                                        input: type({ '[string]': 'unknown' }),
                                                        '+': 'reject',
                                                      }),
                                                      '+': 'reject',
                                                    }),
                                                  ).or(
                                                    type({
                                                      name: type('string').and(
                                                        /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                      ),
                                                      valid: 'boolean',
                                                      displayName: 'string',
                                                      'nextAction?': 'unknown',
                                                      lastUpdatedDate: 'string',
                                                      type: "'EMPTY'",
                                                      settings: 'unknown',
                                                      '+': 'reject',
                                                    }),
                                                  ),
                                                  'schemaVersion?': 'string | null',
                                                  'notes?': type(
                                                    type(
                                                      type({
                                                        id: 'string',
                                                        content: 'string',
                                                        'ownerId?': 'string | null',
                                                        color:
                                                          "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
                                                        position: type({
                                                          x: 'number',
                                                          y: 'number',
                                                          '+': 'reject',
                                                        }),
                                                        size: type({
                                                          width: 'number',
                                                          height: 'number',
                                                          '+': 'reject',
                                                        }),
                                                        createdAt: 'string',
                                                        updatedAt: 'string',
                                                        '+': 'reject',
                                                      }),
                                                    ).array(),
                                                  ).or('null'),
                                                  '+': 'reject',
                                                }),
                                                '+': 'reject',
                                              }).describe('Import Flow'),
                                            ),
                                          ).or(
                                            type({
                                              type: "'CHANGE_NAME'",
                                              request: type({
                                                displayName: 'string',
                                                '+': 'reject',
                                              }),
                                              '+': 'reject',
                                            }).describe('Change Name'),
                                          ),
                                        ).or(
                                          type({
                                            type: "'DELETE_ACTION'",
                                            request: type({ names: 'string[]', '+': 'reject' }),
                                            '+': 'reject',
                                          }).describe('Delete Action'),
                                        ),
                                      ).or(
                                        type({
                                          type: "'UPDATE_ACTION'",
                                          request: type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type({
                                                        name: type('string').and(
                                                          /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                        ),
                                                        valid: 'boolean',
                                                        displayName: 'string',
                                                        'skip?': 'boolean',
                                                        type: "'CODE'",
                                                        '+': 'reject',
                                                      }),
                                                    ).and(
                                                      type({
                                                        settings: type({
                                                          'customLogoUrl?': 'string',
                                                          sourceCode: type({
                                                            packageJson: 'string',
                                                            code: 'string',
                                                            '+': 'reject',
                                                          }),
                                                          input: type({ '[string]': 'unknown' }),
                                                          'errorHandlingOptions?': type({
                                                            'continueOnFailure?': type({
                                                              'value?': 'boolean',
                                                              '+': 'reject',
                                                            }),
                                                            'retryOnFailure?': type({
                                                              'value?': 'boolean',
                                                              '+': 'reject',
                                                            }),
                                                            '+': 'reject',
                                                          }),
                                                          'useDeno?': 'boolean',
                                                          '+': 'reject',
                                                        }),
                                                        '+': 'reject',
                                                      }),
                                                    ),
                                                  ).or(
                                                    type(
                                                      type({
                                                        name: type('string').and(
                                                          /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                        ),
                                                        valid: 'boolean',
                                                        displayName: 'string',
                                                        'skip?': 'boolean',
                                                        type: "'LOOP_ON_ITEMS'",
                                                        '+': 'reject',
                                                      }),
                                                    ).and(
                                                      type({
                                                        settings: type({
                                                          'customLogoUrl?': 'string',
                                                          items: 'string',
                                                          '+': 'reject',
                                                        }),
                                                        '+': 'reject',
                                                      }),
                                                    ),
                                                  ),
                                                ).or(
                                                  type(
                                                    type({
                                                      name: type('string').and(
                                                        /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                      ),
                                                      valid: 'boolean',
                                                      displayName: 'string',
                                                      'skip?': 'boolean',
                                                      type: "'PROCESS_IN_BATCHES'",
                                                      '+': 'reject',
                                                    }),
                                                  ).and(
                                                    type({
                                                      settings: type({
                                                        'customLogoUrl?': 'string',
                                                        items: 'string',
                                                        batchSize: 'number',
                                                        'timeoutSeconds?': 'number',
                                                        'errorHandlingOptions?': type({
                                                          'continueOnFailure?': type({
                                                            'value?': 'boolean',
                                                            '+': 'reject',
                                                          }),
                                                          'retryOnFailure?': type({
                                                            'value?': 'boolean',
                                                            '+': 'reject',
                                                          }),
                                                          '+': 'reject',
                                                        }),
                                                        '+': 'reject',
                                                      }),
                                                      '+': 'reject',
                                                    }),
                                                  ),
                                                ),
                                              ).or(
                                                type(
                                                  type({
                                                    name: type('string').and(
                                                      /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                    ),
                                                    valid: 'boolean',
                                                    displayName: 'string',
                                                    'skip?': 'boolean',
                                                    type: "'PIECE'",
                                                    '+': 'reject',
                                                  }),
                                                ).and(
                                                  type({
                                                    settings: type({
                                                      'customLogoUrl?': 'string',
                                                      propertySettings: type({
                                                        '[string]': type({
                                                          type: "'MANUAL' | 'DYNAMIC'",
                                                          'schema?': 'unknown',
                                                          '+': 'reject',
                                                        }),
                                                      }),
                                                      pieceName: 'string',
                                                      pieceVersion: type('string').and(
                                                        /^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/,
                                                      ),
                                                      'actionName?': 'string',
                                                      input: type({ '[string]': 'unknown' }),
                                                      'errorHandlingOptions?': type({
                                                        'continueOnFailure?': type({
                                                          'value?': 'boolean',
                                                          '+': 'reject',
                                                        }),
                                                        'retryOnFailure?': type({
                                                          'value?': 'boolean',
                                                          '+': 'reject',
                                                        }),
                                                        '+': 'reject',
                                                      }),
                                                      '+': 'reject',
                                                    }),
                                                    '+': 'reject',
                                                  }),
                                                ),
                                              ),
                                            ).or(
                                              type(
                                                type({
                                                  name: type('string').and(
                                                    /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                  ),
                                                  valid: 'boolean',
                                                  displayName: 'string',
                                                  'skip?': 'boolean',
                                                  type: "'ROUTER'",
                                                  '+': 'reject',
                                                }),
                                              ).and(
                                                type({
                                                  settings: type({
                                                    'customLogoUrl?': 'string',
                                                    branches: type(
                                                      type(
                                                        type({
                                                          conditions: type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type({
                                                                      firstValue: 'string',
                                                                      secondValue: 'string',
                                                                      'caseSensitive?': 'boolean',
                                                                      'operator?':
                                                                        "'TEXT_CONTAINS' | 'TEXT_DOES_NOT_CONTAIN' | 'TEXT_EXACTLY_MATCHES' | 'TEXT_DOES_NOT_EXACTLY_MATCH' | 'TEXT_START_WITH' | 'TEXT_DOES_NOT_START_WITH' | 'TEXT_ENDS_WITH' | 'TEXT_DOES_NOT_END_WITH' | 'LIST_CONTAINS' | 'LIST_DOES_NOT_CONTAIN'",
                                                                      '+': 'reject',
                                                                    }),
                                                                  ).or(
                                                                    type({
                                                                      firstValue: 'string',
                                                                      secondValue: 'string',
                                                                      'operator?':
                                                                        "'NUMBER_IS_GREATER_THAN' | 'NUMBER_IS_LESS_THAN' | 'NUMBER_IS_EQUAL_TO'",
                                                                      '+': 'reject',
                                                                    }),
                                                                  ),
                                                                ).or(
                                                                  type({
                                                                    firstValue: 'string',
                                                                    secondValue: 'string',
                                                                    'operator?':
                                                                      "'DATE_IS_BEFORE' | 'DATE_IS_EQUAL' | 'DATE_IS_AFTER'",
                                                                    '+': 'reject',
                                                                  }),
                                                                ),
                                                              ).or(
                                                                type({
                                                                  firstValue: 'string',
                                                                  'operator?':
                                                                    "'EXISTS' | 'DOES_NOT_EXIST' | 'BOOLEAN_IS_TRUE' | 'BOOLEAN_IS_FALSE' | 'LIST_IS_EMPTY' | 'LIST_IS_NOT_EMPTY'",
                                                                  '+': 'reject',
                                                                }),
                                                              ),
                                                            ).array(),
                                                          ).array(),
                                                          branchType: "'CONDITION'",
                                                          branchName: 'string',
                                                          '+': 'reject',
                                                        }),
                                                      ).or(
                                                        type({
                                                          branchType: "'FALLBACK'",
                                                          branchName: 'string',
                                                          '+': 'reject',
                                                        }),
                                                      ),
                                                    ).array(),
                                                    executionType:
                                                      "'EXECUTE_ALL_MATCH' | 'EXECUTE_FIRST_MATCH'",
                                                    '+': 'reject',
                                                  }),
                                                  '+': 'reject',
                                                }),
                                              ),
                                            ),
                                          ).or(
                                            type(
                                              type({
                                                name: type('string').and(
                                                  /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                ),
                                                valid: 'boolean',
                                                displayName: 'string',
                                                'skip?': 'boolean',
                                                type: "'AI_ROUTER'",
                                                '+': 'reject',
                                              }),
                                            ).and(
                                              type({
                                                settings: type({
                                                  'customLogoUrl?': 'string',
                                                  text: 'string',
                                                  question: 'string',
                                                  branches: type(
                                                    type(
                                                      type({
                                                        branchType: "'CONDITION'",
                                                        branchName: 'string',
                                                        'description?': 'string',
                                                        '+': 'reject',
                                                      }),
                                                    ).or(
                                                      type({
                                                        branchType: "'FALLBACK'",
                                                        branchName: 'string',
                                                        'description?': 'string',
                                                        '+': 'reject',
                                                      }),
                                                    ),
                                                  ).array(),
                                                  'matchMode?': "'BEST_MATCH' | 'ALL_MATCHES'",
                                                  'minConfidence?': 'number >= 0 & number <= 1',
                                                  'model?': 'string',
                                                  '+': 'reject',
                                                }),
                                                '+': 'reject',
                                              }),
                                            ),
                                          ),
                                          '+': 'reject',
                                        }).describe('Update Action'),
                                      ),
                                    ).or(
                                      type({
                                        type: "'ADD_ACTION'",
                                        request: type({
                                          parentStep: 'string',
                                          'stepLocationRelativeToParent?':
                                            "'AFTER' | 'INSIDE_LOOP' | 'INSIDE_BATCH' | 'INSIDE_BRANCH' | 'INSIDE_ON_SUCCESS_BRANCH' | 'INSIDE_ON_FAILURE_BRANCH'",
                                          'branchIndex?': 'number',
                                          action: type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type({
                                                        name: type('string').and(
                                                          /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                        ),
                                                        valid: 'boolean',
                                                        displayName: 'string',
                                                        'skip?': 'boolean',
                                                        type: "'CODE'",
                                                        '+': 'reject',
                                                      }),
                                                    ).and(
                                                      type({
                                                        settings: type({
                                                          'customLogoUrl?': 'string',
                                                          sourceCode: type({
                                                            packageJson: 'string',
                                                            code: 'string',
                                                            '+': 'reject',
                                                          }),
                                                          input: type({ '[string]': 'unknown' }),
                                                          'errorHandlingOptions?': type({
                                                            'continueOnFailure?': type({
                                                              'value?': 'boolean',
                                                              '+': 'reject',
                                                            }),
                                                            'retryOnFailure?': type({
                                                              'value?': 'boolean',
                                                              '+': 'reject',
                                                            }),
                                                            '+': 'reject',
                                                          }),
                                                          'useDeno?': 'boolean',
                                                          '+': 'reject',
                                                        }),
                                                        '+': 'reject',
                                                      }),
                                                    ),
                                                  ).or(
                                                    type(
                                                      type({
                                                        name: type('string').and(
                                                          /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                        ),
                                                        valid: 'boolean',
                                                        displayName: 'string',
                                                        'skip?': 'boolean',
                                                        type: "'LOOP_ON_ITEMS'",
                                                        '+': 'reject',
                                                      }),
                                                    ).and(
                                                      type({
                                                        settings: type({
                                                          'customLogoUrl?': 'string',
                                                          items: 'string',
                                                          '+': 'reject',
                                                        }),
                                                        '+': 'reject',
                                                      }),
                                                    ),
                                                  ),
                                                ).or(
                                                  type(
                                                    type({
                                                      name: type('string').and(
                                                        /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                      ),
                                                      valid: 'boolean',
                                                      displayName: 'string',
                                                      'skip?': 'boolean',
                                                      type: "'PROCESS_IN_BATCHES'",
                                                      '+': 'reject',
                                                    }),
                                                  ).and(
                                                    type({
                                                      settings: type({
                                                        'customLogoUrl?': 'string',
                                                        items: 'string',
                                                        batchSize: 'number',
                                                        'timeoutSeconds?': 'number',
                                                        'errorHandlingOptions?': type({
                                                          'continueOnFailure?': type({
                                                            'value?': 'boolean',
                                                            '+': 'reject',
                                                          }),
                                                          'retryOnFailure?': type({
                                                            'value?': 'boolean',
                                                            '+': 'reject',
                                                          }),
                                                          '+': 'reject',
                                                        }),
                                                        '+': 'reject',
                                                      }),
                                                      '+': 'reject',
                                                    }),
                                                  ),
                                                ),
                                              ).or(
                                                type(
                                                  type({
                                                    name: type('string').and(
                                                      /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                    ),
                                                    valid: 'boolean',
                                                    displayName: 'string',
                                                    'skip?': 'boolean',
                                                    type: "'PIECE'",
                                                    '+': 'reject',
                                                  }),
                                                ).and(
                                                  type({
                                                    settings: type({
                                                      'customLogoUrl?': 'string',
                                                      propertySettings: type({
                                                        '[string]': type({
                                                          type: "'MANUAL' | 'DYNAMIC'",
                                                          'schema?': 'unknown',
                                                          '+': 'reject',
                                                        }),
                                                      }),
                                                      pieceName: 'string',
                                                      pieceVersion: type('string').and(
                                                        /^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/,
                                                      ),
                                                      'actionName?': 'string',
                                                      input: type({ '[string]': 'unknown' }),
                                                      'errorHandlingOptions?': type({
                                                        'continueOnFailure?': type({
                                                          'value?': 'boolean',
                                                          '+': 'reject',
                                                        }),
                                                        'retryOnFailure?': type({
                                                          'value?': 'boolean',
                                                          '+': 'reject',
                                                        }),
                                                        '+': 'reject',
                                                      }),
                                                      '+': 'reject',
                                                    }),
                                                    '+': 'reject',
                                                  }),
                                                ),
                                              ),
                                            ).or(
                                              type(
                                                type({
                                                  name: type('string').and(
                                                    /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                  ),
                                                  valid: 'boolean',
                                                  displayName: 'string',
                                                  'skip?': 'boolean',
                                                  type: "'ROUTER'",
                                                  '+': 'reject',
                                                }),
                                              ).and(
                                                type({
                                                  settings: type({
                                                    'customLogoUrl?': 'string',
                                                    branches: type(
                                                      type(
                                                        type({
                                                          conditions: type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type(
                                                                    type({
                                                                      firstValue: 'string',
                                                                      secondValue: 'string',
                                                                      'caseSensitive?': 'boolean',
                                                                      'operator?':
                                                                        "'TEXT_CONTAINS' | 'TEXT_DOES_NOT_CONTAIN' | 'TEXT_EXACTLY_MATCHES' | 'TEXT_DOES_NOT_EXACTLY_MATCH' | 'TEXT_START_WITH' | 'TEXT_DOES_NOT_START_WITH' | 'TEXT_ENDS_WITH' | 'TEXT_DOES_NOT_END_WITH' | 'LIST_CONTAINS' | 'LIST_DOES_NOT_CONTAIN'",
                                                                      '+': 'reject',
                                                                    }),
                                                                  ).or(
                                                                    type({
                                                                      firstValue: 'string',
                                                                      secondValue: 'string',
                                                                      'operator?':
                                                                        "'NUMBER_IS_GREATER_THAN' | 'NUMBER_IS_LESS_THAN' | 'NUMBER_IS_EQUAL_TO'",
                                                                      '+': 'reject',
                                                                    }),
                                                                  ),
                                                                ).or(
                                                                  type({
                                                                    firstValue: 'string',
                                                                    secondValue: 'string',
                                                                    'operator?':
                                                                      "'DATE_IS_BEFORE' | 'DATE_IS_EQUAL' | 'DATE_IS_AFTER'",
                                                                    '+': 'reject',
                                                                  }),
                                                                ),
                                                              ).or(
                                                                type({
                                                                  firstValue: 'string',
                                                                  'operator?':
                                                                    "'EXISTS' | 'DOES_NOT_EXIST' | 'BOOLEAN_IS_TRUE' | 'BOOLEAN_IS_FALSE' | 'LIST_IS_EMPTY' | 'LIST_IS_NOT_EMPTY'",
                                                                  '+': 'reject',
                                                                }),
                                                              ),
                                                            ).array(),
                                                          ).array(),
                                                          branchType: "'CONDITION'",
                                                          branchName: 'string',
                                                          '+': 'reject',
                                                        }),
                                                      ).or(
                                                        type({
                                                          branchType: "'FALLBACK'",
                                                          branchName: 'string',
                                                          '+': 'reject',
                                                        }),
                                                      ),
                                                    ).array(),
                                                    executionType:
                                                      "'EXECUTE_ALL_MATCH' | 'EXECUTE_FIRST_MATCH'",
                                                    '+': 'reject',
                                                  }),
                                                  '+': 'reject',
                                                }),
                                              ),
                                            ),
                                          ).or(
                                            type(
                                              type({
                                                name: type('string').and(
                                                  /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                ),
                                                valid: 'boolean',
                                                displayName: 'string',
                                                'skip?': 'boolean',
                                                type: "'AI_ROUTER'",
                                                '+': 'reject',
                                              }),
                                            ).and(
                                              type({
                                                settings: type({
                                                  'customLogoUrl?': 'string',
                                                  text: 'string',
                                                  question: 'string',
                                                  branches: type(
                                                    type(
                                                      type({
                                                        branchType: "'CONDITION'",
                                                        branchName: 'string',
                                                        'description?': 'string',
                                                        '+': 'reject',
                                                      }),
                                                    ).or(
                                                      type({
                                                        branchType: "'FALLBACK'",
                                                        branchName: 'string',
                                                        'description?': 'string',
                                                        '+': 'reject',
                                                      }),
                                                    ),
                                                  ).array(),
                                                  'matchMode?': "'BEST_MATCH' | 'ALL_MATCHES'",
                                                  'minConfidence?': 'number >= 0 & number <= 1',
                                                  'model?': 'string',
                                                  '+': 'reject',
                                                }),
                                                '+': 'reject',
                                              }),
                                            ),
                                          ),
                                          '+': 'reject',
                                        }),
                                        '+': 'reject',
                                      }).describe('Add Action'),
                                    ),
                                  ).or(
                                    type({
                                      type: "'UPDATE_TRIGGER'",
                                      request: type(
                                        type({
                                          name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                                          valid: 'boolean',
                                          displayName: 'string',
                                          'nextAction?': 'unknown',
                                          type: "'EMPTY'",
                                          settings: 'unknown',
                                          '+': 'reject',
                                        }),
                                      ).or(
                                        type(
                                          type({
                                            name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                                            valid: 'boolean',
                                            displayName: 'string',
                                            'nextAction?': 'unknown',
                                            type: "'PIECE_TRIGGER'",
                                            '+': 'reject',
                                          }),
                                        ).and(
                                          type({
                                            settings: type({
                                              propertySettings: type({
                                                '[string]': type({
                                                  type: "'MANUAL' | 'DYNAMIC'",
                                                  'schema?': 'unknown',
                                                  '+': 'reject',
                                                }),
                                              }),
                                              'customLogoUrl?': 'string',
                                              pieceName: 'string',
                                              pieceVersion: type('string').and(
                                                /^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/,
                                              ),
                                              'triggerName?': 'string',
                                              input: type({ '[string]': 'unknown' }),
                                              '+': 'reject',
                                            }),
                                            '+': 'reject',
                                          }),
                                        ),
                                      ),
                                      '+': 'reject',
                                    }).describe('Update Trigger'),
                                  ),
                                ).or(
                                  type({
                                    type: "'CHANGE_FOLDER'",
                                    request: type({ 'folderId?': 'string | null', '+': 'reject' }),
                                    '+': 'reject',
                                  }).describe('Change Folder'),
                                ),
                              ).or(
                                type({
                                  type: "'DUPLICATE_ACTION'",
                                  request: type({ stepName: 'string', '+': 'reject' }),
                                  '+': 'reject',
                                }).describe('Duplicate Action'),
                              ),
                            ).or(
                              type({
                                type: "'DELETE_BRANCH'",
                                request: type({
                                  branchIndex: 'number',
                                  stepName: 'string',
                                  '+': 'reject',
                                }),
                                '+': 'reject',
                              }).describe('Delete Branch'),
                            ),
                          ).or(
                            type({
                              type: "'ADD_BRANCH'",
                              request: type({
                                branchIndex: 'number',
                                stepName: 'string',
                                'conditions?': type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type({
                                            firstValue: 'string',
                                            secondValue: 'string',
                                            'caseSensitive?': 'boolean',
                                            'operator?':
                                              "'TEXT_CONTAINS' | 'TEXT_DOES_NOT_CONTAIN' | 'TEXT_EXACTLY_MATCHES' | 'TEXT_DOES_NOT_EXACTLY_MATCH' | 'TEXT_START_WITH' | 'TEXT_DOES_NOT_START_WITH' | 'TEXT_ENDS_WITH' | 'TEXT_DOES_NOT_END_WITH' | 'LIST_CONTAINS' | 'LIST_DOES_NOT_CONTAIN'",
                                            '+': 'reject',
                                          }),
                                        ).or(
                                          type({
                                            firstValue: 'string',
                                            secondValue: 'string',
                                            'operator?':
                                              "'NUMBER_IS_GREATER_THAN' | 'NUMBER_IS_LESS_THAN' | 'NUMBER_IS_EQUAL_TO'",
                                            '+': 'reject',
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          firstValue: 'string',
                                          secondValue: 'string',
                                          'operator?':
                                            "'DATE_IS_BEFORE' | 'DATE_IS_EQUAL' | 'DATE_IS_AFTER'",
                                          '+': 'reject',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        firstValue: 'string',
                                        'operator?':
                                          "'EXISTS' | 'DOES_NOT_EXIST' | 'BOOLEAN_IS_TRUE' | 'BOOLEAN_IS_FALSE' | 'LIST_IS_EMPTY' | 'LIST_IS_NOT_EMPTY'",
                                        '+': 'reject',
                                      }),
                                    ),
                                  ).array(),
                                ).array(),
                                'description?': 'string',
                                branchName: 'string',
                                '+': 'reject',
                              }),
                              '+': 'reject',
                            }).describe('Add Branch'),
                          ),
                        ).or(
                          type({
                            type: "'DUPLICATE_BRANCH'",
                            request: type({
                              branchIndex: 'number',
                              stepName: 'string',
                              '+': 'reject',
                            }),
                            '+': 'reject',
                          }).describe('Duplicate Branch'),
                        ),
                      ).or(
                        type({
                          type: "'SET_SKIP_ACTION'",
                          request: type({ names: 'string[]', skip: 'boolean', '+': 'reject' }),
                          '+': 'reject',
                        }).describe('Skip Action'),
                      ),
                    ).or(
                      type({
                        type: "'UPDATE_METADATA'",
                        request: type({
                          'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
                          '+': 'reject',
                        }),
                        '+': 'reject',
                      }).describe('Update Metadata'),
                    ),
                  ).or(
                    type({
                      type: "'MOVE_BRANCH'",
                      request: type({
                        sourceBranchIndex: 'number',
                        targetBranchIndex: 'number',
                        stepName: 'string',
                        '+': 'reject',
                      }),
                      '+': 'reject',
                    }),
                  ),
                ).or(
                  type({
                    type: "'SAVE_SAMPLE_DATA'",
                    request: type({
                      stepName: 'string',
                      payload: 'unknown',
                      type: "'INPUT' | 'OUTPUT'",
                      '+': 'reject',
                    }),
                    '+': 'reject',
                  }),
                ),
              ).or(
                type({
                  type: "'UPDATE_MINUTES_SAVED'",
                  request: type({ 'timeSavedPerRun?': 'number | null', '+': 'reject' }),
                  '+': 'reject',
                }).describe('Update Minutes Saved'),
              ),
            ).or(
              type({
                type: "'UPDATE_OWNER'",
                request: type({ ownerId: 'string', '+': 'reject' }),
                '+': 'reject',
              }).describe('Update Owner'),
            ),
          ).or(
            type({
              type: "'UPDATE_NOTE'",
              request: type({
                id: 'string',
                content: 'string',
                'ownerId?': 'string | null',
                color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
                position: type({ x: 'number', y: 'number', '+': 'reject' }),
                size: type({ width: 'number', height: 'number', '+': 'reject' }),
                '+': 'reject',
              }),
              '+': 'reject',
            }).describe('Update Note'),
          ),
        ).or(
          type({
            type: "'DELETE_NOTE'",
            request: type({ id: 'string', '+': 'reject' }),
            '+': 'reject',
          }).describe('Delete Note'),
        ),
      ).or(
        type({
          type: "'ADD_NOTE'",
          request: type({
            id: 'string',
            content: 'string',
            color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
            position: type({ x: 'number', y: 'number', '+': 'reject' }),
            size: type({ width: 'number', height: 'number', '+': 'reject' }),
            '+': 'reject',
          }),
          '+': 'reject',
        }).describe('Add Note'),
      ),
    ).or(
      type({
        type: "'UPDATE_SAMPLE_DATA_INFO'",
        request: type({
          stepName: 'string',
          'sampleDataSettings?': type(
            type({
              'sampleDataFileId?': 'string',
              'sampleDataInputFileId?': 'string',
              '+': 'reject',
            }),
          ).or('null'),
          '+': 'reject',
        }),
        '+': 'reject',
      }).describe('Update Sample Data Info'),
    ),
    'reason?': 'string',
    'project?': type({ displayName: 'string', 'externalId?': 'string | null', '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type FlowUpdated = typeof FlowUpdatedSchema.infer

export const FlowDeletedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.deleted'",
  data: type({
    flow: type({
      id: 'string',
      externalId: 'string',
      created: 'string',
      updated: 'string',
      '+': 'reject',
    }),
    flowVersion: type({
      id: 'string',
      displayName: 'string',
      flowId: 'string',
      created: 'string',
      updated: 'string',
      '+': 'reject',
    }),
    'project?': type({ displayName: 'string', 'externalId?': 'string | null', '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type FlowDeleted = typeof FlowDeletedSchema.infer

export const FlowPublishedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.published'",
  data: type({
    flow: type({
      id: 'string',
      externalId: 'string',
      created: 'string',
      updated: 'string',
      '+': 'reject',
    }),
    flowVersion: type({
      id: 'string',
      displayName: 'string',
      flowId: 'string',
      created: 'string',
      updated: 'string',
      '+': 'reject',
    }),
    'project?': type({ displayName: 'string', 'externalId?': 'string | null', '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type FlowPublished = typeof FlowPublishedSchema.infer

export const FlowActivatedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.activated'",
  data: type({
    flow: type({
      id: 'string',
      externalId: 'string',
      created: 'string',
      updated: 'string',
      '+': 'reject',
    }),
    flowVersion: type({
      id: 'string',
      displayName: 'string',
      flowId: 'string',
      created: 'string',
      updated: 'string',
      '+': 'reject',
    }),
    'project?': type({ displayName: 'string', 'externalId?': 'string | null', '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type FlowActivated = typeof FlowActivatedSchema.infer

export const FlowDeactivatedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.deactivated'",
  data: type({
    flow: type({
      id: 'string',
      externalId: 'string',
      created: 'string',
      updated: 'string',
      '+': 'reject',
    }),
    flowVersion: type({
      id: 'string',
      displayName: 'string',
      flowId: 'string',
      created: 'string',
      updated: 'string',
      '+': 'reject',
    }),
    'project?': type({ displayName: 'string', 'externalId?': 'string | null', '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type FlowDeactivated = typeof FlowDeactivatedSchema.infer

export const ConnectionUpsertedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'connection.upserted'",
  data: type({
    connection: type({
      displayName: 'string',
      externalId: 'string',
      pieceName: 'string',
      status: 'string',
      type: 'string',
      id: 'string',
      created: 'string',
      updated: 'string',
      '+': 'reject',
    }),
    'project?': type({ displayName: 'string', '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ConnectionUpserted = typeof ConnectionUpsertedSchema.infer

export const ConnectionDeletedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'connection.deleted'",
  data: type({
    connection: type({
      displayName: 'string',
      externalId: 'string',
      pieceName: 'string',
      status: 'string',
      type: 'string',
      id: 'string',
      created: 'string',
      updated: 'string',
      '+': 'reject',
    }),
    'project?': type({ displayName: 'string', '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ConnectionDeleted = typeof ConnectionDeletedSchema.infer

export const FolderCreatedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'folder.created'",
  data: type({
    folder: type({
      id: 'string',
      displayName: 'string',
      created: 'string',
      updated: 'string',
      '+': 'reject',
    }),
    'project?': type({ displayName: 'string', '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type FolderCreated = typeof FolderCreatedSchema.infer

export const FolderUpdatedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'folder.updated'",
  data: type({
    folder: type({
      id: 'string',
      displayName: 'string',
      created: 'string',
      updated: 'string',
      '+': 'reject',
    }),
    'project?': type({ displayName: 'string', '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type FolderUpdated = typeof FolderUpdatedSchema.infer

export const FolderDeletedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'folder.deleted'",
  data: type({
    folder: type({
      id: 'string',
      displayName: 'string',
      created: 'string',
      updated: 'string',
      '+': 'reject',
    }),
    'project?': type({ displayName: 'string', '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type FolderDeleted = typeof FolderDeletedSchema.infer

export const FlowRunStartedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.run.started'",
  data: type({
    flowRun: type({
      id: 'string',
      'startTime?': 'string | null',
      'finishTime?': 'string | null',
      'duration?': 'number',
      'triggeredBy?': 'string',
      environment: 'string',
      flowId: 'string',
      flowVersionId: 'string',
      'stepNameToTest?': 'string | null',
      'flowDisplayName?': 'string',
      status: 'string',
      '+': 'reject',
    }),
    'project?': type({ displayName: 'string', '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type FlowRunStarted = typeof FlowRunStartedSchema.infer

export const FlowRunFinishedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.run.finished'",
  data: type({
    flowRun: type({
      id: 'string',
      'startTime?': 'string | null',
      'finishTime?': 'string | null',
      'duration?': 'number',
      'triggeredBy?': 'string',
      environment: 'string',
      flowId: 'string',
      flowVersionId: 'string',
      'stepNameToTest?': 'string | null',
      'flowDisplayName?': 'string',
      status: 'string',
      '+': 'reject',
    }),
    'project?': type({ displayName: 'string', '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type FlowRunFinished = typeof FlowRunFinishedSchema.infer

export const FlowRunRetriedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.run.retried'",
  data: type({
    flowRun: type({
      id: 'string',
      'startTime?': 'string | null',
      'finishTime?': 'string | null',
      'duration?': 'number',
      'triggeredBy?': 'string',
      environment: 'string',
      flowId: 'string',
      flowVersionId: 'string',
      'stepNameToTest?': 'string | null',
      'flowDisplayName?': 'string',
      status: 'string',
      '+': 'reject',
    }),
    'project?': type({ displayName: 'string', '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type FlowRunRetried = typeof FlowRunRetriedSchema.infer

export const UserSignedUpSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'user.signed.up'",
  data: type({
    'source?': "'credentials' | 'sso' | 'managed'",
    'method?': "'EMAIL' | 'GOOGLE' | 'SAML' | 'JWT'",
    'user?': type({
      email: 'string',
      id: 'string',
      firstName: 'string',
      lastName: 'string',
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type UserSignedUp = typeof UserSignedUpSchema.infer

export const UserSignedInSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'user.signed.in'",
  data: type({
    'user?': type({
      email: 'string',
      id: 'string',
      firstName: 'string',
      lastName: 'string',
      '+': 'reject',
    }),
    'method?': "'EMAIL' | 'GOOGLE' | 'SAML' | 'JWT'",
    '+': 'reject',
  }),
  '+': 'reject',
})

export type UserSignedIn = typeof UserSignedInSchema.infer

export const UserPasswordResetSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'user.password.reset'",
  data: type({
    'user?': type({
      email: 'string',
      id: 'string',
      firstName: 'string',
      lastName: 'string',
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type UserPasswordReset = typeof UserPasswordResetSchema.infer

export const UserInvitationSentSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'user.invitation.sent'",
  data: type({
    invitation: type({
      id: 'string',
      email: 'string',
      type: "'PLATFORM' | 'PROJECT'",
      'platformRole?': "'ADMIN' | 'MEMBER' | 'OPERATOR' | null",
      'projectId?': 'string | null',
      '+': 'reject',
    }),
    'projectRole?': type(type({ id: 'string', name: 'string', '+': 'reject' })).or('null'),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type UserInvitationSent = typeof UserInvitationSentSchema.infer

export const UserInvitationAcceptedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'user.invitation.accepted'",
  data: type({
    invitation: type({
      id: 'string',
      email: 'string',
      type: "'PLATFORM' | 'PROJECT'",
      'platformRole?': "'ADMIN' | 'MEMBER' | 'OPERATOR' | null",
      'projectId?': 'string | null',
      '+': 'reject',
    }),
    'projectRole?': type(type({ id: 'string', name: 'string', '+': 'reject' })).or('null'),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type UserInvitationAccepted = typeof UserInvitationAcceptedSchema.infer

export const UserInvitationDeletedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'user.invitation.deleted'",
  data: type({
    invitation: type({
      id: 'string',
      email: 'string',
      type: "'PLATFORM' | 'PROJECT'",
      'platformRole?': "'ADMIN' | 'MEMBER' | 'OPERATOR' | null",
      'projectId?': 'string | null',
      '+': 'reject',
    }),
    'projectRole?': type(type({ id: 'string', name: 'string', '+': 'reject' })).or('null'),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type UserInvitationDeleted = typeof UserInvitationDeletedSchema.infer

export const UserEmailVerifiedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'user.email.verified'",
  data: type({
    'user?': type({
      email: 'string',
      id: 'string',
      firstName: 'string',
      lastName: 'string',
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type UserEmailVerified = typeof UserEmailVerifiedSchema.infer

export const SigningKeyCreatedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'signing.key.created'",
  data: type({
    signingKey: type({
      id: 'string',
      created: 'string',
      updated: 'string',
      displayName: 'string',
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type SigningKeyCreated = typeof SigningKeyCreatedSchema.infer

export const ProjectRoleCreatedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'project.role.created' | 'project.role.updated' | 'project.role.deleted'",
  data: type({
    projectRole: type({
      id: 'string',
      created: 'string',
      updated: 'string',
      name: 'string',
      permissions: 'string[]',
      'platformId?': 'string | null',
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ProjectRoleCreated = typeof ProjectRoleCreatedSchema.infer

export const ProjectReleaseCreatedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'project.release.created'",
  data: type({
    release: type({
      name: 'string',
      'description?': 'string | null',
      type: 'string',
      projectId: 'string',
      'importedByUser?': type({
        id: 'string',
        email: 'string',
        firstName: 'string',
        status: 'string',
        'externalId?': 'string | null',
        'platformId?': 'string | null',
        platformRole: 'string',
        lastName: 'string',
        created: 'string',
        updated: 'string',
        'lastActiveDate?': 'string | null',
        'imageUrl?': 'string | null',
        '+': 'reject',
      }),
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ProjectReleaseCreated = typeof ProjectReleaseCreatedSchema.infer

export const TemplateSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  name: 'string',
  type: "'OFFICIAL' | 'SHARED' | 'CUSTOM'",
  summary: 'string',
  description: 'string',
  tags: type(
    type({
      title: 'string',
      color: type('string').and(/^#[0-9A-Fa-f]{6}$/),
      'icon?': 'string',
      '+': 'reject',
    }),
  ).array(),
  'blogUrl?': 'string | null',
  'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
  author: 'string',
  categories: 'string[]',
  pieces: 'string[]',
  'platformId?': 'string | null',
  'flows?': type(
    type({
      displayName: 'string',
      trigger: type(
        type({
          name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
          valid: 'boolean',
          displayName: 'string',
          'nextAction?': 'unknown',
          lastUpdatedDate: 'string',
          type: "'PIECE_TRIGGER'",
          settings: type({
            'sampleData?': type({
              'sampleDataFileId?': 'string',
              'sampleDataInputFileId?': 'string',
              'lastTestDate?': 'string',
              '+': 'reject',
            }),
            propertySettings: type({
              '[string]': type({
                type: "'MANUAL' | 'DYNAMIC'",
                'schema?': 'unknown',
                '+': 'reject',
              }),
            }),
            'customLogoUrl?': 'string',
            pieceName: 'string',
            pieceVersion: type('string').and(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
            'triggerName?': 'string',
            input: type({ '[string]': 'unknown' }),
            '+': 'reject',
          }),
          '+': 'reject',
        }),
      ).or(
        type({
          name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
          valid: 'boolean',
          displayName: 'string',
          'nextAction?': 'unknown',
          lastUpdatedDate: 'string',
          type: "'EMPTY'",
          settings: 'unknown',
          '+': 'reject',
        }),
      ),
      valid: 'boolean',
      'schemaVersion?': 'string | null',
      'description?': 'string',
      'notes?': type(
        type({
          id: 'string',
          content: 'string',
          'ownerId?': 'string | null',
          color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
          position: type({ x: 'number', y: 'number', '+': 'reject' }),
          size: type({ width: 'number', height: 'number', '+': 'reject' }),
          createdAt: 'string',
          updatedAt: 'string',
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    }),
  ).array(),
  'tables?': type(
    type({
      name: 'string',
      externalId: 'string',
      fields: type(
        type({
          name: 'string',
          type: 'string',
          'data?': type(
            type({
              options: type(type({ value: 'string', '+': 'reject' })).array(),
              '+': 'reject',
            }),
          ).or('null'),
          externalId: 'string',
          '+': 'reject',
        }),
      ).array(),
      'status?': 'string | null',
      'trigger?': 'string | null',
      'data?': type(
        type({
          type: "'CSV'",
          rows: type(
            type(type({ fieldId: 'string', value: 'string', '+': 'reject' })).array(),
          ).array(),
          '+': 'reject',
        }),
      ).or('null'),
      '+': 'reject',
    }),
  ).array(),
  status: "'PUBLISHED' | 'ARCHIVED'",
  '+': 'reject',
})

export type Template = typeof TemplateSchema.infer

export const FolderSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  projectId: 'string',
  displayName: 'string',
  displayOrder: 'number',
  '+': 'reject',
})

export type Folder = typeof FolderSchema.infer

export const UserInvitationSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  email: 'string',
  status: "'PENDING' | 'ACCEPTED'",
  type: "'PLATFORM' | 'PROJECT'",
  platformId: 'string',
  'platformRole?': "'ADMIN' | 'MEMBER' | 'OPERATOR' | null",
  'projectId?': 'string | null',
  'projectRoleId?': 'string | null',
  'projectRole?': type(
    type({
      id: 'string',
      created: 'string',
      updated: 'string',
      name: 'string',
      permissions: 'string[]',
      'platformId?': 'string | null',
      type: 'string',
      'userCount?': 'number',
      '+': 'reject',
    }),
  ).or('null'),
  '+': 'reject',
})

export type UserInvitation = typeof UserInvitationSchema.infer

export const ProjectMemberSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: type('string').and(/^[0-9a-zA-Z]{21}$/),
  userId: type('string').and(/^[0-9a-zA-Z]{21}$/),
  projectId: 'string',
  projectRoleId: type('string').and(/^[0-9a-zA-Z]{21}$/),
  '+': 'reject',
})

export type ProjectMember = typeof ProjectMemberSchema.infer

export const ProjectSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  ownerId: 'string',
  displayName: 'string',
  platformId: type('string').and(/^[0-9a-zA-Z]{21}$/),
  'maxConcurrentJobs?': 'number | null',
  type: "'TEAM' | 'PERSONAL'",
  icon: type({
    color:
      "'RED' | 'BLUE' | 'YELLOW' | 'PURPLE' | 'GREEN' | 'PINK' | 'VIOLET' | 'ORANGE' | 'DARK_GREEN' | 'CYAN' | 'LAVENDER' | 'DEEP_ORANGE'",
    '+': 'reject',
  }),
  'externalId?': 'string | null',
  releasesEnabled: 'boolean',
  'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
  'poolId?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).or('null'),
  plan: type({
    id: 'string',
    created: 'string',
    updated: 'string',
    projectId: 'string',
    locked: 'boolean',
    name: 'string',
    piecesFilterType: "'NONE' | 'ALLOWED'",
    pieces: 'string[]',
    '+': 'reject',
  }),
  analytics: type({
    totalUsers: 'number',
    activeUsers: 'number',
    totalFlows: 'number',
    activeFlows: 'number',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type Project = typeof ProjectSchema.infer

export const FlowSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  projectId: 'string',
  externalId: 'string',
  'ownerId?': 'string | null',
  'folderId?': 'string | null',
  status: "'ENABLED' | 'DISABLED'",
  'publishedVersionId?': 'string | null',
  'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
  operationStatus: "'NONE' | 'DELETING' | 'ENABLING' | 'DISABLING'",
  'timeSavedPerRun?': 'number | null',
  'templateId?': 'string | null',
  '+': 'reject',
})

export type Flow = typeof FlowSchema.infer

export const FlowRunSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  projectId: 'string',
  flowId: 'string',
  'parentRunId?': 'string',
  failParentOnFailure: 'boolean',
  'triggeredBy?': 'string',
  'tags?': 'string[]',
  flowVersionId: 'string',
  'flowVersion?': type({ 'displayName?': 'string', '+': 'reject' }),
  'logsFileId?': 'string | null',
  status:
    "'FAILED' | 'QUOTA_EXCEEDED' | 'INTERNAL_ERROR' | 'PAUSED' | 'QUEUED' | 'RUNNING' | 'SUCCEEDED' | 'MEMORY_LIMIT_EXCEEDED' | 'TIMEOUT' | 'CANCELED' | 'LOG_SIZE_EXCEEDED'",
  'startTime?': 'string | null',
  'finishTime?': 'string | null',
  environment: "'PRODUCTION' | 'TESTING'",
  'steps?': type(type({ '[string]': 'unknown' })).or('null'),
  'failedStep?': type({ name: 'string', displayName: 'string', '+': 'reject' }),
  'stepNameToTest?': 'string',
  'archivedAt?': 'string | null',
  'stepsCount?': 'number',
  '+': 'reject',
})

export type FlowRun = typeof FlowRunSchema.infer

export const PieceSchema = type({
  'id?': 'string',
  name: 'string',
  displayName: 'string',
  logoUrl: 'string',
  description: 'string',
  authors: 'string[]',
  'platformId?': 'string',
  'directoryPath?': 'string',
  'auth?': type(
    type(
      type(
        type(
          type({
            displayName: 'string',
            'description?': 'string',
            username: type({ displayName: 'string', 'description?': 'string', '+': 'reject' }),
            password: type({ displayName: 'string', 'description?': 'string', '+': 'reject' }),
            type: "'BASIC_AUTH'",
            required: 'boolean',
            'defaultValue?': 'unknown',
            '+': 'reject',
          }),
        ).or(
          type({
            displayName: 'string',
            'description?': 'string',
            props: type({
              '[string]': type(
                type(
                  type(
                    type(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        type: "'SHORT_TEXT'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                        '+': 'reject',
                      }),
                    ).or(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        type: "'LONG_TEXT'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                        '+': 'reject',
                      }),
                    ),
                  ).or(
                    type({
                      displayName: 'string',
                      'description?': 'string',
                      type: "'NUMBER'",
                      required: 'boolean',
                      'defaultValue?': 'unknown',
                      '+': 'reject',
                    }),
                  ),
                ).or(
                  type({
                    displayName: 'string',
                    'description?': 'string',
                    type: "'CHECKBOX'",
                    required: 'boolean',
                    'defaultValue?': 'unknown',
                    '+': 'reject',
                  }),
                ),
              ).or(
                type({
                  displayName: 'string',
                  'description?': 'string',
                  options: type({
                    'disabled?': 'boolean',
                    'placeholder?': 'string',
                    options: type(
                      type({ label: 'string', value: 'unknown', '+': 'reject' }),
                    ).array(),
                    '+': 'reject',
                  }),
                  type: "'STATIC_DROPDOWN'",
                  required: 'boolean',
                  'defaultValue?': 'unknown',
                  '+': 'reject',
                }),
              ),
            }),
            type: "'CUSTOM_AUTH'",
            required: 'boolean',
            'defaultValue?': 'unknown',
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          displayName: 'string',
          'description?': 'string',
          'props?': type({
            '[string]': type(
              type(
                type({
                  displayName: 'string',
                  'description?': 'string',
                  type: "'SHORT_TEXT'",
                  required: 'boolean',
                  'defaultValue?': 'unknown',
                  '+': 'reject',
                }),
              ).or(
                type({
                  displayName: 'string',
                  'description?': 'string',
                  type: "'SECRET_TEXT'",
                  required: 'boolean',
                  'defaultValue?': 'unknown',
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                displayName: 'string',
                'description?': 'string',
                options: type({
                  'disabled?': 'boolean',
                  'placeholder?': 'string',
                  options: type(type({ label: 'string', value: 'unknown', '+': 'reject' })).array(),
                  '+': 'reject',
                }),
                type: "'STATIC_DROPDOWN'",
                required: 'boolean',
                'defaultValue?': 'unknown',
                '+': 'reject',
              }),
            ),
          }),
          authUrl: 'string',
          tokenUrl: 'string',
          scope: 'string[]',
          'prompt?': "'none' | 'consent' | 'login' | 'omit'",
          'pkce?': 'boolean',
          'pkceMethod?': "'plain' | 'S256'",
          'authorizationMethod?': "'HEADER' | 'BODY'",
          'grantType?':
            "'authorization_code' | 'client_credentials' | 'both_client_credentials_and_authorization_code'",
          'extra?': type({ '[string]': 'string' }),
          type: "'OAUTH2'",
          required: 'boolean',
          'defaultValue?': 'unknown',
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        displayName: 'string',
        'description?': 'string',
        type: "'SECRET_TEXT'",
        required: 'boolean',
        'defaultValue?': 'unknown',
        '+': 'reject',
      }),
    ),
  ).or(
    type(
      type(
        type(
          type(
            type({
              displayName: 'string',
              'description?': 'string',
              username: type({ displayName: 'string', 'description?': 'string', '+': 'reject' }),
              password: type({ displayName: 'string', 'description?': 'string', '+': 'reject' }),
              type: "'BASIC_AUTH'",
              required: 'boolean',
              'defaultValue?': 'unknown',
              '+': 'reject',
            }),
          ).or(
            type({
              displayName: 'string',
              'description?': 'string',
              props: type({
                '[string]': type(
                  type(
                    type(
                      type(
                        type({
                          displayName: 'string',
                          'description?': 'string',
                          type: "'SHORT_TEXT'",
                          required: 'boolean',
                          'defaultValue?': 'unknown',
                          '+': 'reject',
                        }),
                      ).or(
                        type({
                          displayName: 'string',
                          'description?': 'string',
                          type: "'LONG_TEXT'",
                          required: 'boolean',
                          'defaultValue?': 'unknown',
                          '+': 'reject',
                        }),
                      ),
                    ).or(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        type: "'NUMBER'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                        '+': 'reject',
                      }),
                    ),
                  ).or(
                    type({
                      displayName: 'string',
                      'description?': 'string',
                      type: "'CHECKBOX'",
                      required: 'boolean',
                      'defaultValue?': 'unknown',
                      '+': 'reject',
                    }),
                  ),
                ).or(
                  type({
                    displayName: 'string',
                    'description?': 'string',
                    options: type({
                      'disabled?': 'boolean',
                      'placeholder?': 'string',
                      options: type(
                        type({ label: 'string', value: 'unknown', '+': 'reject' }),
                      ).array(),
                      '+': 'reject',
                    }),
                    type: "'STATIC_DROPDOWN'",
                    required: 'boolean',
                    'defaultValue?': 'unknown',
                    '+': 'reject',
                  }),
                ),
              }),
              type: "'CUSTOM_AUTH'",
              required: 'boolean',
              'defaultValue?': 'unknown',
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            displayName: 'string',
            'description?': 'string',
            'props?': type({
              '[string]': type(
                type(
                  type({
                    displayName: 'string',
                    'description?': 'string',
                    type: "'SHORT_TEXT'",
                    required: 'boolean',
                    'defaultValue?': 'unknown',
                    '+': 'reject',
                  }),
                ).or(
                  type({
                    displayName: 'string',
                    'description?': 'string',
                    type: "'SECRET_TEXT'",
                    required: 'boolean',
                    'defaultValue?': 'unknown',
                    '+': 'reject',
                  }),
                ),
              ).or(
                type({
                  displayName: 'string',
                  'description?': 'string',
                  options: type({
                    'disabled?': 'boolean',
                    'placeholder?': 'string',
                    options: type(
                      type({ label: 'string', value: 'unknown', '+': 'reject' }),
                    ).array(),
                    '+': 'reject',
                  }),
                  type: "'STATIC_DROPDOWN'",
                  required: 'boolean',
                  'defaultValue?': 'unknown',
                  '+': 'reject',
                }),
              ),
            }),
            authUrl: 'string',
            tokenUrl: 'string',
            scope: 'string[]',
            'prompt?': "'none' | 'consent' | 'login' | 'omit'",
            'pkce?': 'boolean',
            'pkceMethod?': "'plain' | 'S256'",
            'authorizationMethod?': "'HEADER' | 'BODY'",
            'grantType?':
              "'authorization_code' | 'client_credentials' | 'both_client_credentials_and_authorization_code'",
            'extra?': type({ '[string]': 'string' }),
            type: "'OAUTH2'",
            required: 'boolean',
            'defaultValue?': 'unknown',
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          displayName: 'string',
          'description?': 'string',
          type: "'SECRET_TEXT'",
          required: 'boolean',
          'defaultValue?': 'unknown',
          '+': 'reject',
        }),
      ),
    ).array(),
  ),
  version: 'string',
  'categories?': type(
    type.enumerated(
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
    ),
  ).array(),
  'minimumSupportedRelease?': 'string',
  'maximumSupportedRelease?': 'string',
  'i18n?': type({ '[string]': type({ '[string]': 'string' }) }),
  actions: type({
    '[string]': type({
      name: 'string',
      displayName: 'string',
      description: 'string',
      props: type({
        '[string]': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type({
                                          displayName: 'string',
                                          'description?': 'string',
                                          type: "'SHORT_TEXT'",
                                          required: 'boolean',
                                          'defaultValue?': 'unknown',
                                          '+': 'reject',
                                        }),
                                      ).or(
                                        type({
                                          displayName: 'string',
                                          'description?': 'string',
                                          type: "'LONG_TEXT'",
                                          required: 'boolean',
                                          'defaultValue?': 'unknown',
                                          '+': 'reject',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        displayName: 'string',
                                        'description?': 'string',
                                        type: "'MARKDOWN'",
                                        required: 'boolean',
                                        'defaultValue?': 'unknown',
                                        '+': 'reject',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      displayName: 'string',
                                      'description?': 'string',
                                      type: "'CHECKBOX'",
                                      required: 'boolean',
                                      'defaultValue?': 'unknown',
                                      '+': 'reject',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    displayName: 'string',
                                    'description?': 'string',
                                    options: type({
                                      'disabled?': 'boolean',
                                      'placeholder?': 'string',
                                      options: type(
                                        type({ label: 'string', value: 'unknown', '+': 'reject' }),
                                      ).array(),
                                      '+': 'reject',
                                    }),
                                    type: "'STATIC_DROPDOWN'",
                                    required: 'boolean',
                                    'defaultValue?': 'unknown',
                                    '+': 'reject',
                                  }),
                                ),
                              ).or(
                                type({
                                  displayName: 'string',
                                  'description?': 'string',
                                  options: type({
                                    'disabled?': 'boolean',
                                    'placeholder?': 'string',
                                    options: type(
                                      type({ label: 'string', value: 'unknown', '+': 'reject' }),
                                    ).array(),
                                    '+': 'reject',
                                  }),
                                  type: "'STATIC_MULTI_SELECT_DROPDOWN'",
                                  required: 'boolean',
                                  'defaultValue?': 'unknown',
                                  '+': 'reject',
                                }),
                              ),
                            ).or(
                              type({
                                displayName: 'string',
                                'description?': 'string',
                                type: "'DROPDOWN'",
                                required: 'boolean',
                                'defaultValue?': 'unknown',
                                refreshers: 'string[]',
                                '+': 'reject',
                              }),
                            ),
                          ).or(
                            type({
                              displayName: 'string',
                              'description?': 'string',
                              type: "'MULTI_SELECT_DROPDOWN'",
                              required: 'boolean',
                              'defaultValue?': 'unknown',
                              refreshers: 'string[]',
                              '+': 'reject',
                            }),
                          ),
                        ).or(
                          type({
                            refreshers: 'string[]',
                            displayName: 'string',
                            'description?': 'string',
                            type: "'DYNAMIC'",
                            required: 'boolean',
                            'defaultValue?': 'unknown',
                            '+': 'reject',
                          }),
                        ),
                      ).or(
                        type({
                          displayName: 'string',
                          'description?': 'string',
                          type: "'NUMBER'",
                          required: 'boolean',
                          'defaultValue?': 'unknown',
                          '+': 'reject',
                        }),
                      ),
                    ).or(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        properties: type({
                          '[string]': type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type({
                                            displayName: 'string',
                                            'description?': 'string',
                                            type: "'SHORT_TEXT'",
                                            required: 'boolean',
                                            'defaultValue?': 'unknown',
                                            '+': 'reject',
                                          }),
                                        ).or(
                                          type({
                                            displayName: 'string',
                                            'description?': 'string',
                                            type: "'LONG_TEXT'",
                                            required: 'boolean',
                                            'defaultValue?': 'unknown',
                                            '+': 'reject',
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          displayName: 'string',
                                          'description?': 'string',
                                          options: type({
                                            'disabled?': 'boolean',
                                            'placeholder?': 'string',
                                            options: type(
                                              type({
                                                label: 'string',
                                                value: 'unknown',
                                                '+': 'reject',
                                              }),
                                            ).array(),
                                            '+': 'reject',
                                          }),
                                          type: "'STATIC_DROPDOWN'",
                                          required: 'boolean',
                                          'defaultValue?': 'unknown',
                                          '+': 'reject',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        displayName: 'string',
                                        'description?': 'string',
                                        type: "'MULTI_SELECT_DROPDOWN'",
                                        required: 'boolean',
                                        'defaultValue?': 'unknown',
                                        refreshers: 'string[]',
                                        '+': 'reject',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      displayName: 'string',
                                      'description?': 'string',
                                      options: type({
                                        'disabled?': 'boolean',
                                        'placeholder?': 'string',
                                        options: type(
                                          type({
                                            label: 'string',
                                            value: 'unknown',
                                            '+': 'reject',
                                          }),
                                        ).array(),
                                        '+': 'reject',
                                      }),
                                      type: "'STATIC_MULTI_SELECT_DROPDOWN'",
                                      required: 'boolean',
                                      'defaultValue?': 'unknown',
                                      '+': 'reject',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    displayName: 'string',
                                    'description?': 'string',
                                    type: "'CHECKBOX'",
                                    required: 'boolean',
                                    'defaultValue?': 'unknown',
                                    '+': 'reject',
                                  }),
                                ),
                              ).or(
                                type({
                                  displayName: 'string',
                                  'description?': 'string',
                                  type: "'NUMBER'",
                                  required: 'boolean',
                                  'defaultValue?': 'unknown',
                                  '+': 'reject',
                                }),
                              ),
                            ).or(
                              type({
                                displayName: 'string',
                                'description?': 'string',
                                type: "'FILE'",
                                required: 'boolean',
                                'defaultValue?': 'unknown',
                                '+': 'reject',
                              }),
                            ),
                          ).or(
                            type({
                              displayName: 'string',
                              'description?': 'string',
                              type: "'DATE_TIME'",
                              required: 'boolean',
                              'defaultValue?': 'unknown',
                              '+': 'reject',
                            }),
                          ),
                        }),
                        type: "'ARRAY'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                        '+': 'reject',
                      }),
                    ),
                  ).or(
                    type({
                      displayName: 'string',
                      'description?': 'string',
                      type: "'OBJECT'",
                      required: 'boolean',
                      'defaultValue?': 'unknown',
                      '+': 'reject',
                    }),
                  ),
                ).or(
                  type({
                    displayName: 'string',
                    'description?': 'string',
                    type: "'JSON'",
                    required: 'boolean',
                    'defaultValue?': 'unknown',
                    '+': 'reject',
                  }),
                ),
              ).or(
                type({
                  displayName: 'string',
                  'description?': 'string',
                  type: "'DATE_TIME'",
                  required: 'boolean',
                  'defaultValue?': 'unknown',
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                displayName: 'string',
                'description?': 'string',
                type: "'FILE'",
                required: 'boolean',
                'defaultValue?': 'unknown',
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              displayName: 'string',
              'description?': 'string',
              type: "'COLOR'",
              required: 'boolean',
              'defaultValue?': 'unknown',
              '+': 'reject',
            }),
          ),
        ).or(
          type(
            type(
              type(
                type({
                  displayName: 'string',
                  'description?': 'string',
                  username: type({
                    displayName: 'string',
                    'description?': 'string',
                    '+': 'reject',
                  }),
                  password: type({
                    displayName: 'string',
                    'description?': 'string',
                    '+': 'reject',
                  }),
                  type: "'BASIC_AUTH'",
                  required: 'boolean',
                  'defaultValue?': 'unknown',
                  '+': 'reject',
                }),
              ).or(
                type({
                  displayName: 'string',
                  'description?': 'string',
                  props: type({
                    '[string]': type(
                      type(
                        type(
                          type(
                            type({
                              displayName: 'string',
                              'description?': 'string',
                              type: "'SHORT_TEXT'",
                              required: 'boolean',
                              'defaultValue?': 'unknown',
                              '+': 'reject',
                            }),
                          ).or(
                            type({
                              displayName: 'string',
                              'description?': 'string',
                              type: "'LONG_TEXT'",
                              required: 'boolean',
                              'defaultValue?': 'unknown',
                              '+': 'reject',
                            }),
                          ),
                        ).or(
                          type({
                            displayName: 'string',
                            'description?': 'string',
                            type: "'NUMBER'",
                            required: 'boolean',
                            'defaultValue?': 'unknown',
                            '+': 'reject',
                          }),
                        ),
                      ).or(
                        type({
                          displayName: 'string',
                          'description?': 'string',
                          type: "'CHECKBOX'",
                          required: 'boolean',
                          'defaultValue?': 'unknown',
                          '+': 'reject',
                        }),
                      ),
                    ).or(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        options: type({
                          'disabled?': 'boolean',
                          'placeholder?': 'string',
                          options: type(
                            type({ label: 'string', value: 'unknown', '+': 'reject' }),
                          ).array(),
                          '+': 'reject',
                        }),
                        type: "'STATIC_DROPDOWN'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                        '+': 'reject',
                      }),
                    ),
                  }),
                  type: "'CUSTOM_AUTH'",
                  required: 'boolean',
                  'defaultValue?': 'unknown',
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                displayName: 'string',
                'description?': 'string',
                'props?': type({
                  '[string]': type(
                    type(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        type: "'SHORT_TEXT'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                        '+': 'reject',
                      }),
                    ).or(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        type: "'SECRET_TEXT'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                        '+': 'reject',
                      }),
                    ),
                  ).or(
                    type({
                      displayName: 'string',
                      'description?': 'string',
                      options: type({
                        'disabled?': 'boolean',
                        'placeholder?': 'string',
                        options: type(
                          type({ label: 'string', value: 'unknown', '+': 'reject' }),
                        ).array(),
                        '+': 'reject',
                      }),
                      type: "'STATIC_DROPDOWN'",
                      required: 'boolean',
                      'defaultValue?': 'unknown',
                      '+': 'reject',
                    }),
                  ),
                }),
                authUrl: 'string',
                tokenUrl: 'string',
                scope: 'string[]',
                'prompt?': "'none' | 'consent' | 'login' | 'omit'",
                'pkce?': 'boolean',
                'pkceMethod?': "'plain' | 'S256'",
                'authorizationMethod?': "'HEADER' | 'BODY'",
                'grantType?':
                  "'authorization_code' | 'client_credentials' | 'both_client_credentials_and_authorization_code'",
                'extra?': type({ '[string]': 'string' }),
                type: "'OAUTH2'",
                required: 'boolean',
                'defaultValue?': 'unknown',
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              displayName: 'string',
              'description?': 'string',
              type: "'SECRET_TEXT'",
              required: 'boolean',
              'defaultValue?': 'unknown',
              '+': 'reject',
            }),
          ),
        ),
      }),
      requireAuth: 'boolean',
      'errorHandlingOptions?': type({
        retryOnFailure: type({ 'defaultValue?': 'boolean', 'hide?': 'boolean', '+': 'reject' }),
        continueOnFailure: type({ 'defaultValue?': 'boolean', 'hide?': 'boolean', '+': 'reject' }),
        '+': 'reject',
      }),
      '+': 'reject',
    }),
  }),
  triggers: type({
    '[string]': type({
      name: 'string',
      displayName: 'string',
      description: 'string',
      props: type({
        '[string]': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type({
                                          displayName: 'string',
                                          'description?': 'string',
                                          type: "'SHORT_TEXT'",
                                          required: 'boolean',
                                          'defaultValue?': 'unknown',
                                          '+': 'reject',
                                        }),
                                      ).or(
                                        type({
                                          displayName: 'string',
                                          'description?': 'string',
                                          type: "'LONG_TEXT'",
                                          required: 'boolean',
                                          'defaultValue?': 'unknown',
                                          '+': 'reject',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        displayName: 'string',
                                        'description?': 'string',
                                        type: "'MARKDOWN'",
                                        required: 'boolean',
                                        'defaultValue?': 'unknown',
                                        '+': 'reject',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      displayName: 'string',
                                      'description?': 'string',
                                      type: "'CHECKBOX'",
                                      required: 'boolean',
                                      'defaultValue?': 'unknown',
                                      '+': 'reject',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    displayName: 'string',
                                    'description?': 'string',
                                    options: type({
                                      'disabled?': 'boolean',
                                      'placeholder?': 'string',
                                      options: type(
                                        type({ label: 'string', value: 'unknown', '+': 'reject' }),
                                      ).array(),
                                      '+': 'reject',
                                    }),
                                    type: "'STATIC_DROPDOWN'",
                                    required: 'boolean',
                                    'defaultValue?': 'unknown',
                                    '+': 'reject',
                                  }),
                                ),
                              ).or(
                                type({
                                  displayName: 'string',
                                  'description?': 'string',
                                  options: type({
                                    'disabled?': 'boolean',
                                    'placeholder?': 'string',
                                    options: type(
                                      type({ label: 'string', value: 'unknown', '+': 'reject' }),
                                    ).array(),
                                    '+': 'reject',
                                  }),
                                  type: "'STATIC_MULTI_SELECT_DROPDOWN'",
                                  required: 'boolean',
                                  'defaultValue?': 'unknown',
                                  '+': 'reject',
                                }),
                              ),
                            ).or(
                              type({
                                displayName: 'string',
                                'description?': 'string',
                                type: "'DROPDOWN'",
                                required: 'boolean',
                                'defaultValue?': 'unknown',
                                refreshers: 'string[]',
                                '+': 'reject',
                              }),
                            ),
                          ).or(
                            type({
                              displayName: 'string',
                              'description?': 'string',
                              type: "'MULTI_SELECT_DROPDOWN'",
                              required: 'boolean',
                              'defaultValue?': 'unknown',
                              refreshers: 'string[]',
                              '+': 'reject',
                            }),
                          ),
                        ).or(
                          type({
                            refreshers: 'string[]',
                            displayName: 'string',
                            'description?': 'string',
                            type: "'DYNAMIC'",
                            required: 'boolean',
                            'defaultValue?': 'unknown',
                            '+': 'reject',
                          }),
                        ),
                      ).or(
                        type({
                          displayName: 'string',
                          'description?': 'string',
                          type: "'NUMBER'",
                          required: 'boolean',
                          'defaultValue?': 'unknown',
                          '+': 'reject',
                        }),
                      ),
                    ).or(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        properties: type({
                          '[string]': type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type({
                                            displayName: 'string',
                                            'description?': 'string',
                                            type: "'SHORT_TEXT'",
                                            required: 'boolean',
                                            'defaultValue?': 'unknown',
                                            '+': 'reject',
                                          }),
                                        ).or(
                                          type({
                                            displayName: 'string',
                                            'description?': 'string',
                                            type: "'LONG_TEXT'",
                                            required: 'boolean',
                                            'defaultValue?': 'unknown',
                                            '+': 'reject',
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          displayName: 'string',
                                          'description?': 'string',
                                          options: type({
                                            'disabled?': 'boolean',
                                            'placeholder?': 'string',
                                            options: type(
                                              type({
                                                label: 'string',
                                                value: 'unknown',
                                                '+': 'reject',
                                              }),
                                            ).array(),
                                            '+': 'reject',
                                          }),
                                          type: "'STATIC_DROPDOWN'",
                                          required: 'boolean',
                                          'defaultValue?': 'unknown',
                                          '+': 'reject',
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        displayName: 'string',
                                        'description?': 'string',
                                        type: "'MULTI_SELECT_DROPDOWN'",
                                        required: 'boolean',
                                        'defaultValue?': 'unknown',
                                        refreshers: 'string[]',
                                        '+': 'reject',
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      displayName: 'string',
                                      'description?': 'string',
                                      options: type({
                                        'disabled?': 'boolean',
                                        'placeholder?': 'string',
                                        options: type(
                                          type({
                                            label: 'string',
                                            value: 'unknown',
                                            '+': 'reject',
                                          }),
                                        ).array(),
                                        '+': 'reject',
                                      }),
                                      type: "'STATIC_MULTI_SELECT_DROPDOWN'",
                                      required: 'boolean',
                                      'defaultValue?': 'unknown',
                                      '+': 'reject',
                                    }),
                                  ),
                                ).or(
                                  type({
                                    displayName: 'string',
                                    'description?': 'string',
                                    type: "'CHECKBOX'",
                                    required: 'boolean',
                                    'defaultValue?': 'unknown',
                                    '+': 'reject',
                                  }),
                                ),
                              ).or(
                                type({
                                  displayName: 'string',
                                  'description?': 'string',
                                  type: "'NUMBER'",
                                  required: 'boolean',
                                  'defaultValue?': 'unknown',
                                  '+': 'reject',
                                }),
                              ),
                            ).or(
                              type({
                                displayName: 'string',
                                'description?': 'string',
                                type: "'FILE'",
                                required: 'boolean',
                                'defaultValue?': 'unknown',
                                '+': 'reject',
                              }),
                            ),
                          ).or(
                            type({
                              displayName: 'string',
                              'description?': 'string',
                              type: "'DATE_TIME'",
                              required: 'boolean',
                              'defaultValue?': 'unknown',
                              '+': 'reject',
                            }),
                          ),
                        }),
                        type: "'ARRAY'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                        '+': 'reject',
                      }),
                    ),
                  ).or(
                    type({
                      displayName: 'string',
                      'description?': 'string',
                      type: "'OBJECT'",
                      required: 'boolean',
                      'defaultValue?': 'unknown',
                      '+': 'reject',
                    }),
                  ),
                ).or(
                  type({
                    displayName: 'string',
                    'description?': 'string',
                    type: "'JSON'",
                    required: 'boolean',
                    'defaultValue?': 'unknown',
                    '+': 'reject',
                  }),
                ),
              ).or(
                type({
                  displayName: 'string',
                  'description?': 'string',
                  type: "'DATE_TIME'",
                  required: 'boolean',
                  'defaultValue?': 'unknown',
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                displayName: 'string',
                'description?': 'string',
                type: "'FILE'",
                required: 'boolean',
                'defaultValue?': 'unknown',
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              displayName: 'string',
              'description?': 'string',
              type: "'COLOR'",
              required: 'boolean',
              'defaultValue?': 'unknown',
              '+': 'reject',
            }),
          ),
        ).or(
          type(
            type(
              type(
                type({
                  displayName: 'string',
                  'description?': 'string',
                  username: type({
                    displayName: 'string',
                    'description?': 'string',
                    '+': 'reject',
                  }),
                  password: type({
                    displayName: 'string',
                    'description?': 'string',
                    '+': 'reject',
                  }),
                  type: "'BASIC_AUTH'",
                  required: 'boolean',
                  'defaultValue?': 'unknown',
                  '+': 'reject',
                }),
              ).or(
                type({
                  displayName: 'string',
                  'description?': 'string',
                  props: type({
                    '[string]': type(
                      type(
                        type(
                          type(
                            type({
                              displayName: 'string',
                              'description?': 'string',
                              type: "'SHORT_TEXT'",
                              required: 'boolean',
                              'defaultValue?': 'unknown',
                              '+': 'reject',
                            }),
                          ).or(
                            type({
                              displayName: 'string',
                              'description?': 'string',
                              type: "'LONG_TEXT'",
                              required: 'boolean',
                              'defaultValue?': 'unknown',
                              '+': 'reject',
                            }),
                          ),
                        ).or(
                          type({
                            displayName: 'string',
                            'description?': 'string',
                            type: "'NUMBER'",
                            required: 'boolean',
                            'defaultValue?': 'unknown',
                            '+': 'reject',
                          }),
                        ),
                      ).or(
                        type({
                          displayName: 'string',
                          'description?': 'string',
                          type: "'CHECKBOX'",
                          required: 'boolean',
                          'defaultValue?': 'unknown',
                          '+': 'reject',
                        }),
                      ),
                    ).or(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        options: type({
                          'disabled?': 'boolean',
                          'placeholder?': 'string',
                          options: type(
                            type({ label: 'string', value: 'unknown', '+': 'reject' }),
                          ).array(),
                          '+': 'reject',
                        }),
                        type: "'STATIC_DROPDOWN'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                        '+': 'reject',
                      }),
                    ),
                  }),
                  type: "'CUSTOM_AUTH'",
                  required: 'boolean',
                  'defaultValue?': 'unknown',
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                displayName: 'string',
                'description?': 'string',
                'props?': type({
                  '[string]': type(
                    type(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        type: "'SHORT_TEXT'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                        '+': 'reject',
                      }),
                    ).or(
                      type({
                        displayName: 'string',
                        'description?': 'string',
                        type: "'SECRET_TEXT'",
                        required: 'boolean',
                        'defaultValue?': 'unknown',
                        '+': 'reject',
                      }),
                    ),
                  ).or(
                    type({
                      displayName: 'string',
                      'description?': 'string',
                      options: type({
                        'disabled?': 'boolean',
                        'placeholder?': 'string',
                        options: type(
                          type({ label: 'string', value: 'unknown', '+': 'reject' }),
                        ).array(),
                        '+': 'reject',
                      }),
                      type: "'STATIC_DROPDOWN'",
                      required: 'boolean',
                      'defaultValue?': 'unknown',
                      '+': 'reject',
                    }),
                  ),
                }),
                authUrl: 'string',
                tokenUrl: 'string',
                scope: 'string[]',
                'prompt?': "'none' | 'consent' | 'login' | 'omit'",
                'pkce?': 'boolean',
                'pkceMethod?': "'plain' | 'S256'",
                'authorizationMethod?': "'HEADER' | 'BODY'",
                'grantType?':
                  "'authorization_code' | 'client_credentials' | 'both_client_credentials_and_authorization_code'",
                'extra?': type({ '[string]': 'string' }),
                type: "'OAUTH2'",
                required: 'boolean',
                'defaultValue?': 'unknown',
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              displayName: 'string',
              'description?': 'string',
              type: "'SECRET_TEXT'",
              required: 'boolean',
              'defaultValue?': 'unknown',
              '+': 'reject',
            }),
          ),
        ),
      }),
      'errorHandlingOptions?': type({
        retryOnFailure: type({ 'defaultValue?': 'boolean', 'hide?': 'boolean', '+': 'reject' }),
        continueOnFailure: type({ 'defaultValue?': 'boolean', 'hide?': 'boolean', '+': 'reject' }),
        '+': 'reject',
      }),
      type: "'POLLING' | 'WEBHOOK' | 'APP_WEBHOOK' | 'MANUAL'",
      sampleData: 'unknown',
      'handshakeConfiguration?': 'unknown',
      'renewConfiguration?': type(
        type({ strategy: "'CRON'", cronExpression: 'string', '+': 'reject' }),
      ).or(type({ strategy: "'NONE'", '+': 'reject' })),
      testStrategy: "'SIMULATION' | 'TEST_FUNCTION'",
      '+': 'reject',
    }),
  }),
  '+': 'reject',
})

export type Piece = typeof PieceSchema.infer

export const GitRepoSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  remoteUrl: 'string',
  branch: 'string',
  branchType: "'PRODUCTION' | 'DEVELOPMENT'",
  projectId: 'string',
  slug: 'string',
  '+': 'reject',
})

export type GitRepo = typeof GitRepoSchema.infer

export const ProjectReleaseSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  projectId: 'string',
  name: 'string',
  'description?': 'string | null',
  'importedBy?': 'string | null',
  fileId: 'string',
  type: "'GIT' | 'PROJECT' | 'ROLLBACK'",
  'importedByUser?': UserSchema,
  '+': 'reject',
})

export type ProjectRelease = typeof ProjectReleaseSchema.infer

export const EmbeddingSchema = type({
  allowedEmbedOrigins: type(
    type(
      type('string.url').narrow(
        (data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'),
      ),
    ).array(),
  ).and(type('1 <= unknown[] <= 50')),
  '+': 'reject',
})

export type Embedding = typeof EmbeddingSchema.infer

export const VariableInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  name: 'string',
  projectId: 'string',
  platformId: 'string',
  'ownerId?': 'string | null',
  'owner?': type(UserInputSchema).or('null'),
  'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
})

export type VariableInput = typeof VariableInputSchema.infer

export const VariableSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  name: 'string',
  projectId: 'string',
  platformId: 'string',
  'ownerId?': 'string | null',
  'owner?': type(UserSchema).or('null'),
  'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
  '+': 'reject',
})

export type Variable = typeof VariableSchema.infer

export const AuditLogRetentionUpdatedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'audit.log.retention.updated'",
  data: type({
    previousRetentionDays: 'number | null',
    retentionDays: 'number | null',
    instanceLimitDays: 'number | null',
  }),
})

export type AuditLogRetentionUpdatedInput = typeof AuditLogRetentionUpdatedInputSchema.infer

export const AuditLogRetentionUpdatedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'audit.log.retention.updated'",
  data: type({
    previousRetentionDays: 'number | null',
    retentionDays: 'number | null',
    instanceLimitDays: 'number | null',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AuditLogRetentionUpdated = typeof AuditLogRetentionUpdatedSchema.infer

export const AuthenticationEmailEnabledInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'authentication.email.enabled'",
  data: type({}),
})

export type AuthenticationEmailEnabledInput = typeof AuthenticationEmailEnabledInputSchema.infer

export const AuthenticationEmailEnabledSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'authentication.email.enabled'",
  data: type({ '+': 'reject' }),
  '+': 'reject',
})

export type AuthenticationEmailEnabled = typeof AuthenticationEmailEnabledSchema.infer

export const AuthenticationEmailDisabledInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'authentication.email.disabled'",
  data: type({}),
})

export type AuthenticationEmailDisabledInput = typeof AuthenticationEmailDisabledInputSchema.infer

export const AuthenticationEmailDisabledSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'authentication.email.disabled'",
  data: type({ '+': 'reject' }),
  '+': 'reject',
})

export type AuthenticationEmailDisabled = typeof AuthenticationEmailDisabledSchema.infer

export const AuthenticationGoogleEnabledInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'authentication.google.enabled'",
  data: type({}),
})

export type AuthenticationGoogleEnabledInput = typeof AuthenticationGoogleEnabledInputSchema.infer

export const AuthenticationGoogleEnabledSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'authentication.google.enabled'",
  data: type({ '+': 'reject' }),
  '+': 'reject',
})

export type AuthenticationGoogleEnabled = typeof AuthenticationGoogleEnabledSchema.infer

export const AuthenticationGoogleDisabledInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'authentication.google.disabled'",
  data: type({}),
})

export type AuthenticationGoogleDisabledInput = typeof AuthenticationGoogleDisabledInputSchema.infer

export const AuthenticationGoogleDisabledSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'authentication.google.disabled'",
  data: type({ '+': 'reject' }),
  '+': 'reject',
})

export type AuthenticationGoogleDisabled = typeof AuthenticationGoogleDisabledSchema.infer

export const AuthenticationAllowedDomainAddedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'authentication.allowed.domain.added'",
  data: type({ domain: 'string' }),
})

export type AuthenticationAllowedDomainAddedInput =
  typeof AuthenticationAllowedDomainAddedInputSchema.infer

export const AuthenticationAllowedDomainAddedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'authentication.allowed.domain.added'",
  data: type({ domain: 'string', '+': 'reject' }),
  '+': 'reject',
})

export type AuthenticationAllowedDomainAdded = typeof AuthenticationAllowedDomainAddedSchema.infer

export const AuthenticationAllowedDomainRemovedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'authentication.allowed.domain.removed'",
  data: type({ domain: 'string' }),
})

export type AuthenticationAllowedDomainRemovedInput =
  typeof AuthenticationAllowedDomainRemovedInputSchema.infer

export const AuthenticationAllowedDomainRemovedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'authentication.allowed.domain.removed'",
  data: type({ domain: 'string', '+': 'reject' }),
  '+': 'reject',
})

export type AuthenticationAllowedDomainRemoved =
  typeof AuthenticationAllowedDomainRemovedSchema.infer

export const AuthenticationAllowedDomainEnforcementEnabledInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'authentication.allowed.domain.enforcement.enabled'",
  data: type({}),
})

export type AuthenticationAllowedDomainEnforcementEnabledInput =
  typeof AuthenticationAllowedDomainEnforcementEnabledInputSchema.infer

export const AuthenticationAllowedDomainEnforcementEnabledSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'authentication.allowed.domain.enforcement.enabled'",
  data: type({ '+': 'reject' }),
  '+': 'reject',
})

export type AuthenticationAllowedDomainEnforcementEnabled =
  typeof AuthenticationAllowedDomainEnforcementEnabledSchema.infer

export const AuthenticationAllowedDomainEnforcementDisabledInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'authentication.allowed.domain.enforcement.disabled'",
  data: type({}),
})

export type AuthenticationAllowedDomainEnforcementDisabledInput =
  typeof AuthenticationAllowedDomainEnforcementDisabledInputSchema.infer

export const AuthenticationAllowedDomainEnforcementDisabledSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'authentication.allowed.domain.enforcement.disabled'",
  data: type({ '+': 'reject' }),
  '+': 'reject',
})

export type AuthenticationAllowedDomainEnforcementDisabled =
  typeof AuthenticationAllowedDomainEnforcementDisabledSchema.infer

export const SsoDomainAddedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'sso.domain.added'",
  data: type({ domain: 'string' }),
})

export type SsoDomainAddedInput = typeof SsoDomainAddedInputSchema.infer

export const SsoDomainAddedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'sso.domain.added'",
  data: type({ domain: 'string', '+': 'reject' }),
  '+': 'reject',
})

export type SsoDomainAdded = typeof SsoDomainAddedSchema.infer

export const SsoDomainVerifiedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'sso.domain.verified'",
  data: type({ domain: 'string' }),
})

export type SsoDomainVerifiedInput = typeof SsoDomainVerifiedInputSchema.infer

export const SsoDomainVerifiedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'sso.domain.verified'",
  data: type({ domain: 'string', '+': 'reject' }),
  '+': 'reject',
})

export type SsoDomainVerified = typeof SsoDomainVerifiedSchema.infer

export const SsoDomainVerificationCancelledInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'sso.domain.verification.cancelled'",
  data: type({ domain: 'string' }),
})

export type SsoDomainVerificationCancelledInput =
  typeof SsoDomainVerificationCancelledInputSchema.infer

export const SsoDomainVerificationCancelledSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'sso.domain.verification.cancelled'",
  data: type({ domain: 'string', '+': 'reject' }),
  '+': 'reject',
})

export type SsoDomainVerificationCancelled = typeof SsoDomainVerificationCancelledSchema.infer

export const SsoDomainRemovedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'sso.domain.removed'",
  data: type({ domain: 'string' }),
})

export type SsoDomainRemovedInput = typeof SsoDomainRemovedInputSchema.infer

export const SsoDomainRemovedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'sso.domain.removed'",
  data: type({ domain: 'string', '+': 'reject' }),
  '+': 'reject',
})

export type SsoDomainRemoved = typeof SsoDomainRemovedSchema.infer

export const SsoDomainExpiredInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'sso.domain.expired'",
  data: type({ domain: 'string' }),
})

export type SsoDomainExpiredInput = typeof SsoDomainExpiredInputSchema.infer

export const SsoDomainExpiredSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'sso.domain.expired'",
  data: type({ domain: 'string', '+': 'reject' }),
  '+': 'reject',
})

export type SsoDomainExpired = typeof SsoDomainExpiredSchema.infer

export const SsoSamlConnectedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'sso.saml.connected'",
  data: type({}),
})

export type SsoSamlConnectedInput = typeof SsoSamlConnectedInputSchema.infer

export const SsoSamlConnectedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'sso.saml.connected'",
  data: type({ '+': 'reject' }),
  '+': 'reject',
})

export type SsoSamlConnected = typeof SsoSamlConnectedSchema.infer

export const SsoSamlReplacedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'sso.saml.replaced'",
  data: type({}),
})

export type SsoSamlReplacedInput = typeof SsoSamlReplacedInputSchema.infer

export const SsoSamlReplacedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'sso.saml.replaced'",
  data: type({ '+': 'reject' }),
  '+': 'reject',
})

export type SsoSamlReplaced = typeof SsoSamlReplacedSchema.infer

export const SsoSamlDisabledInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'sso.saml.disabled'",
  data: type({}),
})

export type SsoSamlDisabledInput = typeof SsoSamlDisabledInputSchema.infer

export const SsoSamlDisabledSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'sso.saml.disabled'",
  data: type({ '+': 'reject' }),
  '+': 'reject',
})

export type SsoSamlDisabled = typeof SsoSamlDisabledSchema.infer

export const SsoSamlEnabledSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'sso.saml.enabled'",
  data: type({ '+': 'reject' }),
  '+': 'reject',
})

export type SsoSamlEnabled = typeof SsoSamlEnabledSchema.infer

export const SsoSamlRemovedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'sso.saml.removed'",
  data: type({ '+': 'reject' }),
  '+': 'reject',
})

export type SsoSamlRemoved = typeof SsoSamlRemovedSchema.infer

export const AgentActionExecutedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'agent.action.executed'",
  data: type({
    source: "'CHAT' | 'FLOW_STEP' | 'AGENT' | 'AGENT_BUILDER'",
    'conversation?': type({
      id: 'string',
      source: "'CHAT' | 'FLOW_STEP' | 'AGENT' | 'AGENT_BUILDER'",
      '+': 'reject',
    }),
    'agent?': type({ id: 'string', 'displayName?': 'string', '+': 'reject' }),
    'flow?': type({ id: 'string', runId: 'string', '+': 'reject' }),
    action: type(
      type({
        kind: "'PIECE'",
        pieceName: 'string',
        pieceDisplayName: 'string',
        actionName: 'string',
        displayName: 'string',
        '+': 'reject',
      }),
    ).or(type({ kind: "'FLOW'", flowId: 'string', displayName: 'string', '+': 'reject' })),
    'outcome?': "'SUCCEEDED' | 'FAILED'",
    'connection?': type({ externalId: 'string', 'label?': 'string', '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AgentActionExecuted = typeof AgentActionExecutedSchema.infer

export const FlowApprovalRequestedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.approval.requested'",
  data: type({
    approvalRequestId: 'string',
    flowId: 'string',
    flowVersionId: 'string',
    'flowDisplayName?': 'string',
    'rejectionReason?': 'string | null',
  }),
})

export type FlowApprovalRequestedInput = typeof FlowApprovalRequestedInputSchema.infer

export const FlowApprovalRequestedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.approval.requested'",
  data: type({
    approvalRequestId: 'string',
    flowId: 'string',
    flowVersionId: 'string',
    'flowDisplayName?': 'string',
    'rejectionReason?': 'string | null',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type FlowApprovalRequested = typeof FlowApprovalRequestedSchema.infer

export const FlowApprovalGrantedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.approval.granted'",
  data: type({
    approvalRequestId: 'string',
    flowId: 'string',
    flowVersionId: 'string',
    'flowDisplayName?': 'string',
    'rejectionReason?': 'string | null',
  }),
})

export type FlowApprovalGrantedInput = typeof FlowApprovalGrantedInputSchema.infer

export const FlowApprovalGrantedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.approval.granted'",
  data: type({
    approvalRequestId: 'string',
    flowId: 'string',
    flowVersionId: 'string',
    'flowDisplayName?': 'string',
    'rejectionReason?': 'string | null',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type FlowApprovalGranted = typeof FlowApprovalGrantedSchema.infer

export const FlowApprovalRejectedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.approval.rejected'",
  data: type({
    approvalRequestId: 'string',
    flowId: 'string',
    flowVersionId: 'string',
    'flowDisplayName?': 'string',
    'rejectionReason?': 'string | null',
  }),
})

export type FlowApprovalRejectedInput = typeof FlowApprovalRejectedInputSchema.infer

export const FlowApprovalRejectedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.approval.rejected'",
  data: type({
    approvalRequestId: 'string',
    flowId: 'string',
    flowVersionId: 'string',
    'flowDisplayName?': 'string',
    'rejectionReason?': 'string | null',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type FlowApprovalRejected = typeof FlowApprovalRejectedSchema.infer

export const FlowApprovalWithdrawnInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.approval.withdrawn'",
  data: type({
    approvalRequestId: 'string',
    flowId: 'string',
    flowVersionId: 'string',
    'flowDisplayName?': 'string',
    'rejectionReason?': 'string | null',
  }),
})

export type FlowApprovalWithdrawnInput = typeof FlowApprovalWithdrawnInputSchema.infer

export const FlowApprovalWithdrawnSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.approval.withdrawn'",
  data: type({
    approvalRequestId: 'string',
    flowId: 'string',
    flowVersionId: 'string',
    'flowDisplayName?': 'string',
    'rejectionReason?': 'string | null',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type FlowApprovalWithdrawn = typeof FlowApprovalWithdrawnSchema.infer

export const FlowPiecesUpgradedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.pieces.upgraded'",
  data: type({
    flowId: 'string',
    flowVersionId: 'string',
    steps: type(
      type({
        stepName: 'string',
        actionOrTriggerName: 'string',
        decision: "'UPGRADED' | 'KEPT'",
        prevVersion: 'string',
        'newVersion?': 'string | null',
      }),
    ).array(),
  }),
})

export type FlowPiecesUpgradedInput = typeof FlowPiecesUpgradedInputSchema.infer

export const FlowPiecesUpgradedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.pieces.upgraded'",
  data: type({
    flowId: 'string',
    flowVersionId: 'string',
    steps: type(
      type({
        stepName: 'string',
        actionOrTriggerName: 'string',
        decision: "'UPGRADED' | 'KEPT'",
        prevVersion: 'string',
        'newVersion?': 'string | null',
        '+': 'reject',
      }),
    ).array(),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type FlowPiecesUpgraded = typeof FlowPiecesUpgradedSchema.infer

export const FlowPiecesRevertedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.pieces.reverted'",
  data: type({
    flowId: 'string',
    flowVersionId: 'string',
    steps: type(
      type({
        stepName: 'string',
        actionOrTriggerName: 'string',
        prevVersion: 'string',
        newVersion: 'string',
      }),
    ).array(),
  }),
})

export type FlowPiecesRevertedInput = typeof FlowPiecesRevertedInputSchema.infer

export const FlowPiecesRevertedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.pieces.reverted'",
  data: type({
    flowId: 'string',
    flowVersionId: 'string',
    steps: type(
      type({
        stepName: 'string',
        actionOrTriggerName: 'string',
        prevVersion: 'string',
        newVersion: 'string',
        '+': 'reject',
      }),
    ).array(),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type FlowPiecesReverted = typeof FlowPiecesRevertedSchema.infer

export const FlowRunResumedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.run.resumed'",
  data: type({
    flowRun: type({
      id: 'string',
      'startTime?': 'string | null',
      'finishTime?': 'string | null',
      'duration?': 'number',
      'triggeredBy?': 'string',
      environment: 'string',
      flowId: 'string',
      flowVersionId: 'string',
      'stepNameToTest?': 'string | null',
      'flowDisplayName?': 'string',
      status: 'string',
    }),
    'project?': type({ displayName: 'string' }),
  }),
})

export type FlowRunResumedInput = typeof FlowRunResumedInputSchema.infer

export const FlowRunResumedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'flow.run.resumed'",
  data: type({
    flowRun: type({
      id: 'string',
      'startTime?': 'string | null',
      'finishTime?': 'string | null',
      'duration?': 'number',
      'triggeredBy?': 'string',
      environment: 'string',
      flowId: 'string',
      flowVersionId: 'string',
      'stepNameToTest?': 'string | null',
      'flowDisplayName?': 'string',
      status: 'string',
      '+': 'reject',
    }),
    'project?': type({ displayName: 'string', '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type FlowRunResumed = typeof FlowRunResumedSchema.infer

export const AgentCreatedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'agent.created'",
  data: type({
    agent: type({
      id: 'string',
      displayName: 'string',
      'publishedDigest?': 'string',
      'publishedToolNames?': 'string[]',
    }),
  }),
})

export type AgentCreatedInput = typeof AgentCreatedInputSchema.infer

export const AgentCreatedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'agent.created'",
  data: type({
    agent: type({
      id: 'string',
      displayName: 'string',
      'publishedDigest?': 'string',
      'publishedToolNames?': 'string[]',
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AgentCreated = typeof AgentCreatedSchema.infer

export const AgentUpdatedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'agent.updated'",
  data: type({
    agent: type({
      id: 'string',
      displayName: 'string',
      'publishedDigest?': 'string',
      'publishedToolNames?': 'string[]',
    }),
  }),
})

export type AgentUpdatedInput = typeof AgentUpdatedInputSchema.infer

export const AgentUpdatedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'agent.updated'",
  data: type({
    agent: type({
      id: 'string',
      displayName: 'string',
      'publishedDigest?': 'string',
      'publishedToolNames?': 'string[]',
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AgentUpdated = typeof AgentUpdatedSchema.infer

export const AgentDeletedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'agent.deleted'",
  data: type({
    agent: type({
      id: 'string',
      displayName: 'string',
      'publishedDigest?': 'string',
      'publishedToolNames?': 'string[]',
    }),
  }),
})

export type AgentDeletedInput = typeof AgentDeletedInputSchema.infer

export const AgentDeletedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'agent.deleted'",
  data: type({
    agent: type({
      id: 'string',
      displayName: 'string',
      'publishedDigest?': 'string',
      'publishedToolNames?': 'string[]',
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AgentDeleted = typeof AgentDeletedSchema.infer

export const AgentPublishedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'agent.published'",
  data: type({
    agent: type({
      id: 'string',
      displayName: 'string',
      'publishedDigest?': 'string',
      'publishedToolNames?': 'string[]',
    }),
  }),
})

export type AgentPublishedInput = typeof AgentPublishedInputSchema.infer

export const AgentPublishedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'agent.published'",
  data: type({
    agent: type({
      id: 'string',
      displayName: 'string',
      'publishedDigest?': 'string',
      'publishedToolNames?': 'string[]',
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AgentPublished = typeof AgentPublishedSchema.infer

export const AgentUnpublishedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'agent.unpublished'",
  data: type({
    agent: type({
      id: 'string',
      displayName: 'string',
      'publishedDigest?': 'string',
      'publishedToolNames?': 'string[]',
    }),
  }),
})

export type AgentUnpublishedInput = typeof AgentUnpublishedInputSchema.infer

export const AgentUnpublishedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'agent.unpublished'",
  data: type({
    agent: type({
      id: 'string',
      displayName: 'string',
      'publishedDigest?': 'string',
      'publishedToolNames?': 'string[]',
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type AgentUnpublished = typeof AgentUnpublishedSchema.infer

export const VariableUpsertedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'variable.upserted'",
  data: type({
    variable: type({ id: 'string', name: 'string', created: 'string', updated: 'string' }),
    'project?': type({ displayName: 'string' }),
  }),
})

export type VariableUpsertedInput = typeof VariableUpsertedInputSchema.infer

export const VariableUpsertedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'variable.upserted'",
  data: type({
    variable: type({
      id: 'string',
      name: 'string',
      created: 'string',
      updated: 'string',
      '+': 'reject',
    }),
    'project?': type({ displayName: 'string', '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type VariableUpserted = typeof VariableUpsertedSchema.infer

export const VariableDeletedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'variable.deleted'",
  data: type({
    variable: type({ id: 'string', name: 'string', created: 'string', updated: 'string' }),
    'project?': type({ displayName: 'string' }),
  }),
})

export type VariableDeletedInput = typeof VariableDeletedInputSchema.infer

export const VariableDeletedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'variable.deleted'",
  data: type({
    variable: type({
      id: 'string',
      name: 'string',
      created: 'string',
      updated: 'string',
      '+': 'reject',
    }),
    'project?': type({ displayName: 'string', '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type VariableDeleted = typeof VariableDeletedSchema.infer

export const VariableValueRevealedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'variable.value.revealed'",
  data: type({
    variable: type({ id: 'string', name: 'string', created: 'string', updated: 'string' }),
    'project?': type({ displayName: 'string' }),
  }),
})

export type VariableValueRevealedInput = typeof VariableValueRevealedInputSchema.infer

export const VariableValueRevealedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'variable.value.revealed'",
  data: type({
    variable: type({
      id: 'string',
      name: 'string',
      created: 'string',
      updated: 'string',
      '+': 'reject',
    }),
    'project?': type({ displayName: 'string', '+': 'reject' }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type VariableValueRevealed = typeof VariableValueRevealedSchema.infer

export const ProjectRoleUpdatedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'project.role.updated'",
  data: type({
    projectRole: type({
      id: 'string',
      created: 'string',
      updated: 'string',
      name: 'string',
      permissions: 'string[]',
      'platformId?': 'string | null',
    }),
  }),
})

export type ProjectRoleUpdatedInput = typeof ProjectRoleUpdatedInputSchema.infer

export const ProjectRoleUpdatedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'project.role.updated'",
  data: type({
    projectRole: type({
      id: 'string',
      created: 'string',
      updated: 'string',
      name: 'string',
      permissions: 'string[]',
      'platformId?': 'string | null',
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ProjectRoleUpdated = typeof ProjectRoleUpdatedSchema.infer

export const ProjectRoleDeletedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'project.role.deleted'",
  data: type({
    projectRole: type({
      id: 'string',
      created: 'string',
      updated: 'string',
      name: 'string',
      permissions: 'string[]',
      'platformId?': 'string | null',
    }),
  }),
})

export type ProjectRoleDeletedInput = typeof ProjectRoleDeletedInputSchema.infer

export const ProjectRoleDeletedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'project.role.deleted'",
  data: type({
    projectRole: type({
      id: 'string',
      created: 'string',
      updated: 'string',
      name: 'string',
      permissions: 'string[]',
      'platformId?': 'string | null',
      '+': 'reject',
    }),
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ProjectRoleDeleted = typeof ProjectRoleDeletedSchema.infer

export const ProjectReplacedInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'project.replaced'",
  data: type({
    sourceActivepiecesVersion: 'string',
    applied: type({
      flowsCreated: 'number',
      flowsUpdated: 'number',
      flowsDeleted: 'number',
      flowsUnchanged: 'number',
      tablesCreated: 'number',
      tablesUpdated: 'number',
      tablesDeleted: 'number',
      tablesUnchanged: 'number',
      foldersCreated: 'number',
      foldersUpdated: 'number',
      foldersDeleted: 'number',
      foldersUnchanged: 'number',
      connectionsCreated: 'number',
      connectionsUpdated: 'number',
      connectionsUnchanged: 'number',
    }),
    failedCount: 'number',
    outcome: "'SUCCESS' | 'PARTIAL_FAILURE'",
    durationMs: 'number',
  }),
})

export type ProjectReplacedInput = typeof ProjectReplacedInputSchema.infer

export const ProjectReplacedSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: 'string',
  'projectId?': 'string',
  'projectDisplayName?': 'string',
  'userId?': 'string',
  'userEmail?': 'string',
  'ip?': 'string',
  action: "'project.replaced'",
  data: type({
    sourceActivepiecesVersion: 'string',
    applied: type({
      flowsCreated: 'number',
      flowsUpdated: 'number',
      flowsDeleted: 'number',
      flowsUnchanged: 'number',
      tablesCreated: 'number',
      tablesUpdated: 'number',
      tablesDeleted: 'number',
      tablesUnchanged: 'number',
      foldersCreated: 'number',
      foldersUpdated: 'number',
      foldersDeleted: 'number',
      foldersUnchanged: 'number',
      connectionsCreated: 'number',
      connectionsUpdated: 'number',
      connectionsUnchanged: 'number',
      '+': 'reject',
    }),
    failedCount: 'number',
    outcome: "'SUCCESS' | 'PARTIAL_FAILURE'",
    durationMs: 'number',
    '+': 'reject',
  }),
  '+': 'reject',
})

export type ProjectReplaced = typeof ProjectReplacedSchema.infer

export const ApiKeySecurityScheme = {
  type: 'http',
  description: 'Use your api key generated from the admin console',
  scheme: 'bearer',
}

export const getV1FoldersHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      projectId: 'string',
    })['~standard'],
  },
})

export const postV1FoldersHandler = defineHandler({
  json: { '~standard': type({ displayName: 'string', projectId: 'string' })['~standard'] },
})

export const getV1FoldersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postV1FoldersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: { '~standard': type({ displayName: 'string' })['~standard'] },
})

export const deleteV1FoldersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getV1FlowsHandler = defineHandler({
  query: {
    '~standard': type({
      'folderId?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'ENABLED' | 'DISABLED'").array(),
      ),
      projectId: 'string',
      'name?': 'string',
      'agentExternalIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'versionState?': "'LOCKED' | 'DRAFT'",
      'connectionExternalIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'externalIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        type({
          id: 'string',
          created: 'string',
          updated: 'string',
          projectId: 'string',
          externalId: 'string',
          'ownerId?': 'string | null',
          'folderId?': 'string | null',
          status: "'ENABLED' | 'DISABLED'",
          'publishedVersionId?': 'string | null',
          'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
          operationStatus: "'NONE' | 'DELETING' | 'ENABLING' | 'DISABLING'",
          'timeSavedPerRun?': 'number | null',
          'templateId?': 'string | null',
          version: type({
            id: 'string',
            created: 'string',
            updated: 'string',
            flowId: 'string',
            displayName: 'string',
            trigger: type(
              type({
                name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: 'boolean',
                displayName: 'string',
                'nextAction?': 'unknown',
                lastUpdatedDate: 'string',
                type: "'PIECE_TRIGGER'",
                settings: type({
                  'sampleData?': type({
                    'sampleDataFileId?': 'string',
                    'sampleDataInputFileId?': 'string',
                    'lastTestDate?': 'string',
                    '+': 'reject',
                  }),
                  propertySettings: type({
                    '[string]': type({
                      type: "'MANUAL' | 'DYNAMIC'",
                      'schema?': 'unknown',
                      '+': 'reject',
                    }),
                  }),
                  'customLogoUrl?': 'string',
                  pieceName: 'string',
                  pieceVersion: type('string').and(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                  'triggerName?': 'string',
                  input: type({ '[string]': 'unknown' }),
                  '+': 'reject',
                }),
                '+': 'reject',
              }),
            ).or(
              type({
                name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                valid: 'boolean',
                displayName: 'string',
                'nextAction?': 'unknown',
                lastUpdatedDate: 'string',
                type: "'EMPTY'",
                settings: 'unknown',
                '+': 'reject',
              }),
            ),
            'updatedBy?': 'string | null',
            valid: 'boolean',
            'schemaVersion?': 'string | null',
            agentIds: 'string[]',
            state: "'LOCKED' | 'DRAFT'",
            connectionIds: 'string[]',
            'backupFiles?': type(type({ '[string]': 'string' })).or('null'),
            notes: type(
              type({
                id: 'string',
                content: 'string',
                'ownerId?': 'string | null',
                color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
                position: type({ x: 'number', y: 'number', '+': 'reject' }),
                size: type({ width: 'number', height: 'number', '+': 'reject' }),
                createdAt: 'string',
                updatedAt: 'string',
                '+': 'reject',
              }),
            ).array(),
            '+': 'reject',
          }),
          'triggerSource?': type({
            'schedule?': type(
              type({
                type: "'CRON_EXPRESSION'",
                cronExpression: 'string',
                timezone: 'string',
                '+': 'reject',
              }),
            ).or('null'),
            '+': 'reject',
          }),
          '+': 'reject',
        }),
      ).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    })['~standard'],
  },
})

export const postV1FlowsHandler = defineHandler({
  json: {
    '~standard': type({
      displayName: 'string',
      'folderId?': 'string',
      'folderName?': 'string',
      projectId: 'string',
      'templateId?': 'string',
      'metadata?': type({ '[string]': 'unknown' }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: 'string',
      created: 'string',
      updated: 'string',
      projectId: 'string',
      externalId: 'string',
      'ownerId?': 'string | null',
      'folderId?': 'string | null',
      status: "'ENABLED' | 'DISABLED'",
      'publishedVersionId?': 'string | null',
      'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
      operationStatus: "'NONE' | 'DELETING' | 'ENABLING' | 'DISABLING'",
      'timeSavedPerRun?': 'number | null',
      'templateId?': 'string | null',
      version: type({
        id: 'string',
        created: 'string',
        updated: 'string',
        flowId: 'string',
        displayName: 'string',
        trigger: type(
          type({
            name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
            valid: 'boolean',
            displayName: 'string',
            'nextAction?': 'unknown',
            lastUpdatedDate: 'string',
            type: "'PIECE_TRIGGER'",
            settings: type({
              'sampleData?': type({
                'sampleDataFileId?': 'string',
                'sampleDataInputFileId?': 'string',
                'lastTestDate?': 'string',
                '+': 'reject',
              }),
              propertySettings: type({
                '[string]': type({
                  type: "'MANUAL' | 'DYNAMIC'",
                  'schema?': 'unknown',
                  '+': 'reject',
                }),
              }),
              'customLogoUrl?': 'string',
              pieceName: 'string',
              pieceVersion: type('string').and(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
              'triggerName?': 'string',
              input: type({ '[string]': 'unknown' }),
              '+': 'reject',
            }),
            '+': 'reject',
          }),
        ).or(
          type({
            name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
            valid: 'boolean',
            displayName: 'string',
            'nextAction?': 'unknown',
            lastUpdatedDate: 'string',
            type: "'EMPTY'",
            settings: 'unknown',
            '+': 'reject',
          }),
        ),
        'updatedBy?': 'string | null',
        valid: 'boolean',
        'schemaVersion?': 'string | null',
        agentIds: 'string[]',
        state: "'LOCKED' | 'DRAFT'",
        connectionIds: 'string[]',
        'backupFiles?': type(type({ '[string]': 'string' })).or('null'),
        notes: type(
          type({
            id: 'string',
            content: 'string',
            'ownerId?': 'string | null',
            color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
            position: type({ x: 'number', y: 'number', '+': 'reject' }),
            size: type({ width: 'number', height: 'number', '+': 'reject' }),
            createdAt: 'string',
            updatedAt: 'string',
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }),
      'triggerSource?': type({
        'schedule?': type(
          type({
            type: "'CRON_EXPRESSION'",
            cronExpression: 'string',
            timezone: 'string',
            '+': 'reject',
          }),
        ).or('null'),
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
})

export const getV1FlowsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  query: { '~standard': type({ 'versionId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      id: 'string',
      created: 'string',
      updated: 'string',
      projectId: 'string',
      externalId: 'string',
      'ownerId?': 'string | null',
      'folderId?': 'string | null',
      status: "'ENABLED' | 'DISABLED'",
      'publishedVersionId?': 'string | null',
      'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
      operationStatus: "'NONE' | 'DELETING' | 'ENABLING' | 'DISABLING'",
      'timeSavedPerRun?': 'number | null',
      'templateId?': 'string | null',
      version: type({
        id: 'string',
        created: 'string',
        updated: 'string',
        flowId: 'string',
        displayName: 'string',
        trigger: type(
          type({
            name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
            valid: 'boolean',
            displayName: 'string',
            'nextAction?': 'unknown',
            lastUpdatedDate: 'string',
            type: "'PIECE_TRIGGER'",
            settings: type({
              'sampleData?': type({
                'sampleDataFileId?': 'string',
                'sampleDataInputFileId?': 'string',
                'lastTestDate?': 'string',
                '+': 'reject',
              }),
              propertySettings: type({
                '[string]': type({
                  type: "'MANUAL' | 'DYNAMIC'",
                  'schema?': 'unknown',
                  '+': 'reject',
                }),
              }),
              'customLogoUrl?': 'string',
              pieceName: 'string',
              pieceVersion: type('string').and(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
              'triggerName?': 'string',
              input: type({ '[string]': 'unknown' }),
              '+': 'reject',
            }),
            '+': 'reject',
          }),
        ).or(
          type({
            name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
            valid: 'boolean',
            displayName: 'string',
            'nextAction?': 'unknown',
            lastUpdatedDate: 'string',
            type: "'EMPTY'",
            settings: 'unknown',
            '+': 'reject',
          }),
        ),
        'updatedBy?': 'string | null',
        valid: 'boolean',
        'schemaVersion?': 'string | null',
        agentIds: 'string[]',
        state: "'LOCKED' | 'DRAFT'",
        connectionIds: 'string[]',
        'backupFiles?': type(type({ '[string]': 'string' })).or('null'),
        notes: type(
          type({
            id: 'string',
            content: 'string',
            'ownerId?': 'string | null',
            color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
            position: type({ x: 'number', y: 'number', '+': 'reject' }),
            size: type({ width: 'number', height: 'number', '+': 'reject' }),
            createdAt: 'string',
            updatedAt: 'string',
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }),
      'triggerSource?': type({
        'schedule?': type(
          type({
            type: "'CRON_EXPRESSION'",
            cronExpression: 'string',
            timezone: 'string',
            '+': 'reject',
          }),
        ).or('null'),
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
})

export const postV1FlowsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  json: {
    '~standard': type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type(
                                            type(
                                              type(
                                                type(
                                                  type(
                                                    type(
                                                      type({
                                                        type: "'MOVE_ACTION'",
                                                        request: type({
                                                          name: 'string',
                                                          newParentStep: 'string',
                                                          'stepLocationRelativeToNewParent?':
                                                            "'AFTER' | 'INSIDE_LOOP' | 'INSIDE_BRANCH'",
                                                          'branchIndex?': 'number',
                                                        }),
                                                      }).describe('Move Action'),
                                                    ).or(
                                                      type({
                                                        type: "'CHANGE_STATUS'",
                                                        request: type({
                                                          status: "'ENABLED' | 'DISABLED'",
                                                        }),
                                                      }).describe('Change Status'),
                                                    ),
                                                  ).or(
                                                    type({
                                                      type: "'LOCK_AND_PUBLISH'",
                                                      request: type({
                                                        'status?': "'ENABLED' | 'DISABLED'",
                                                      }),
                                                    }).describe('Lock and Publish'),
                                                  ),
                                                ).or(
                                                  type({
                                                    type: "'USE_AS_DRAFT'",
                                                    request: type({ versionId: 'string' }),
                                                  }).describe('Copy as Draft'),
                                                ),
                                              ).or(
                                                type({
                                                  type: "'LOCK_FLOW'",
                                                  request: type({}),
                                                }).describe('Lock Flow'),
                                              ),
                                            ).or(
                                              type({
                                                type: "'IMPORT_FLOW'",
                                                request: type({
                                                  displayName: 'string',
                                                  trigger: type(
                                                    type({
                                                      name: type('string').and(
                                                        /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                      ),
                                                      valid: 'boolean',
                                                      displayName: 'string',
                                                      'nextAction?': 'unknown',
                                                      lastUpdatedDate: 'string',
                                                      type: "'PIECE_TRIGGER'",
                                                      settings: type({
                                                        'sampleData?': type({
                                                          'sampleDataFileId?': 'string',
                                                          'sampleDataInputFileId?': 'string',
                                                          'lastTestDate?': 'string',
                                                        }),
                                                        propertySettings: type({
                                                          '[string]': type({
                                                            type: "'MANUAL' | 'DYNAMIC'",
                                                            'schema?': 'unknown',
                                                          }),
                                                        }),
                                                        'customLogoUrl?': 'string',
                                                        pieceName: 'string',
                                                        pieceVersion: type('string').and(
                                                          /^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/,
                                                        ),
                                                        'triggerName?': 'string',
                                                        input: type({ '[string]': 'unknown' }),
                                                      }),
                                                    }),
                                                  ).or(
                                                    type({
                                                      name: type('string').and(
                                                        /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                      ),
                                                      valid: 'boolean',
                                                      displayName: 'string',
                                                      'nextAction?': 'unknown',
                                                      lastUpdatedDate: 'string',
                                                      type: "'EMPTY'",
                                                      settings: 'unknown',
                                                    }),
                                                  ),
                                                  'schemaVersion?': 'string | null',
                                                  'notes?': type(
                                                    type(
                                                      type({
                                                        id: 'string',
                                                        content: 'string',
                                                        'ownerId?': 'string | null',
                                                        color:
                                                          "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
                                                        position: type({
                                                          x: 'number',
                                                          y: 'number',
                                                        }),
                                                        size: type({
                                                          width: 'number',
                                                          height: 'number',
                                                        }),
                                                        createdAt: 'string',
                                                        updatedAt: 'string',
                                                      }),
                                                    ).array(),
                                                  ).or('null'),
                                                }),
                                              }).describe('Import Flow'),
                                            ),
                                          ).or(
                                            type({
                                              type: "'CHANGE_NAME'",
                                              request: type({ displayName: 'string' }),
                                            }).describe('Change Name'),
                                          ),
                                        ).or(
                                          type({
                                            type: "'DELETE_ACTION'",
                                            request: type({ names: 'string[]' }),
                                          }).describe('Delete Action'),
                                        ),
                                      ).or(
                                        type({
                                          type: "'UPDATE_ACTION'",
                                          request: type(
                                            type(
                                              type(
                                                type(
                                                  type({
                                                    name: type('string').and(
                                                      /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                    ),
                                                    valid: 'boolean',
                                                    displayName: 'string',
                                                    'skip?': 'boolean',
                                                    type: "'CODE'",
                                                  }),
                                                ).and(
                                                  type({
                                                    settings: type({
                                                      'customLogoUrl?': 'string',
                                                      sourceCode: type({
                                                        packageJson: 'string',
                                                        code: 'string',
                                                      }),
                                                      input: type({ '[string]': 'unknown' }),
                                                      'errorHandlingOptions?': type({
                                                        'continueOnFailure?': type({
                                                          'value?': 'boolean',
                                                        }),
                                                        'retryOnFailure?': type({
                                                          'value?': 'boolean',
                                                        }),
                                                      }),
                                                    }),
                                                  }),
                                                ),
                                              ).or(
                                                type(
                                                  type({
                                                    name: type('string').and(
                                                      /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                    ),
                                                    valid: 'boolean',
                                                    displayName: 'string',
                                                    'skip?': 'boolean',
                                                    type: "'LOOP_ON_ITEMS'",
                                                  }),
                                                ).and(
                                                  type({
                                                    settings: type({
                                                      'customLogoUrl?': 'string',
                                                      items: 'string',
                                                    }),
                                                  }),
                                                ),
                                              ),
                                            ).or(
                                              type(
                                                type({
                                                  name: type('string').and(
                                                    /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                  ),
                                                  valid: 'boolean',
                                                  displayName: 'string',
                                                  'skip?': 'boolean',
                                                  type: "'PIECE'",
                                                }),
                                              ).and(
                                                type({
                                                  settings: type({
                                                    'customLogoUrl?': 'string',
                                                    propertySettings: type({
                                                      '[string]': type({
                                                        type: "'MANUAL' | 'DYNAMIC'",
                                                        'schema?': 'unknown',
                                                      }),
                                                    }),
                                                    pieceName: 'string',
                                                    pieceVersion: type('string').and(
                                                      /^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/,
                                                    ),
                                                    'actionName?': 'string',
                                                    input: type({ '[string]': 'unknown' }),
                                                    'errorHandlingOptions?': type({
                                                      'continueOnFailure?': type({
                                                        'value?': 'boolean',
                                                      }),
                                                      'retryOnFailure?': type({
                                                        'value?': 'boolean',
                                                      }),
                                                    }),
                                                  }),
                                                }),
                                              ),
                                            ),
                                          ).or(
                                            type(
                                              type({
                                                name: type('string').and(
                                                  /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                ),
                                                valid: 'boolean',
                                                displayName: 'string',
                                                'skip?': 'boolean',
                                                type: "'ROUTER'",
                                              }),
                                            ).and(
                                              type({
                                                settings: type({
                                                  'customLogoUrl?': 'string',
                                                  branches: type(
                                                    type(
                                                      type({
                                                        conditions: type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type({
                                                                    firstValue: 'string',
                                                                    secondValue: 'string',
                                                                    'caseSensitive?': 'boolean',
                                                                    'operator?':
                                                                      "'TEXT_CONTAINS' | 'TEXT_DOES_NOT_CONTAIN' | 'TEXT_EXACTLY_MATCHES' | 'TEXT_DOES_NOT_EXACTLY_MATCH' | 'TEXT_START_WITH' | 'TEXT_DOES_NOT_START_WITH' | 'TEXT_ENDS_WITH' | 'TEXT_DOES_NOT_END_WITH' | 'LIST_CONTAINS' | 'LIST_DOES_NOT_CONTAIN'",
                                                                  }),
                                                                ).or(
                                                                  type({
                                                                    firstValue: 'string',
                                                                    secondValue: 'string',
                                                                    'operator?':
                                                                      "'NUMBER_IS_GREATER_THAN' | 'NUMBER_IS_LESS_THAN' | 'NUMBER_IS_EQUAL_TO'",
                                                                  }),
                                                                ),
                                                              ).or(
                                                                type({
                                                                  firstValue: 'string',
                                                                  secondValue: 'string',
                                                                  'operator?':
                                                                    "'DATE_IS_BEFORE' | 'DATE_IS_EQUAL' | 'DATE_IS_AFTER'",
                                                                }),
                                                              ),
                                                            ).or(
                                                              type({
                                                                firstValue: 'string',
                                                                'operator?':
                                                                  "'EXISTS' | 'DOES_NOT_EXIST' | 'BOOLEAN_IS_TRUE' | 'BOOLEAN_IS_FALSE' | 'LIST_IS_EMPTY' | 'LIST_IS_NOT_EMPTY'",
                                                              }),
                                                            ),
                                                          ).array(),
                                                        ).array(),
                                                        branchType: "'CONDITION'",
                                                        branchName: 'string',
                                                      }),
                                                    ).or(
                                                      type({
                                                        branchType: "'FALLBACK'",
                                                        branchName: 'string',
                                                      }),
                                                    ),
                                                  ).array(),
                                                  executionType:
                                                    "'EXECUTE_ALL_MATCH' | 'EXECUTE_FIRST_MATCH'",
                                                }),
                                              }),
                                            ),
                                          ),
                                        }).describe('Update Action'),
                                      ),
                                    ).or(
                                      type({
                                        type: "'ADD_ACTION'",
                                        request: type({
                                          parentStep: 'string',
                                          'stepLocationRelativeToParent?':
                                            "'AFTER' | 'INSIDE_LOOP' | 'INSIDE_BRANCH'",
                                          'branchIndex?': 'number',
                                          action: type(
                                            type(
                                              type(
                                                type(
                                                  type({
                                                    name: type('string').and(
                                                      /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                    ),
                                                    valid: 'boolean',
                                                    displayName: 'string',
                                                    'skip?': 'boolean',
                                                    type: "'CODE'",
                                                  }),
                                                ).and(
                                                  type({
                                                    settings: type({
                                                      'customLogoUrl?': 'string',
                                                      sourceCode: type({
                                                        packageJson: 'string',
                                                        code: 'string',
                                                      }),
                                                      input: type({ '[string]': 'unknown' }),
                                                      'errorHandlingOptions?': type({
                                                        'continueOnFailure?': type({
                                                          'value?': 'boolean',
                                                        }),
                                                        'retryOnFailure?': type({
                                                          'value?': 'boolean',
                                                        }),
                                                      }),
                                                    }),
                                                  }),
                                                ),
                                              ).or(
                                                type(
                                                  type({
                                                    name: type('string').and(
                                                      /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                    ),
                                                    valid: 'boolean',
                                                    displayName: 'string',
                                                    'skip?': 'boolean',
                                                    type: "'LOOP_ON_ITEMS'",
                                                  }),
                                                ).and(
                                                  type({
                                                    settings: type({
                                                      'customLogoUrl?': 'string',
                                                      items: 'string',
                                                    }),
                                                  }),
                                                ),
                                              ),
                                            ).or(
                                              type(
                                                type({
                                                  name: type('string').and(
                                                    /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                  ),
                                                  valid: 'boolean',
                                                  displayName: 'string',
                                                  'skip?': 'boolean',
                                                  type: "'PIECE'",
                                                }),
                                              ).and(
                                                type({
                                                  settings: type({
                                                    'customLogoUrl?': 'string',
                                                    propertySettings: type({
                                                      '[string]': type({
                                                        type: "'MANUAL' | 'DYNAMIC'",
                                                        'schema?': 'unknown',
                                                      }),
                                                    }),
                                                    pieceName: 'string',
                                                    pieceVersion: type('string').and(
                                                      /^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/,
                                                    ),
                                                    'actionName?': 'string',
                                                    input: type({ '[string]': 'unknown' }),
                                                    'errorHandlingOptions?': type({
                                                      'continueOnFailure?': type({
                                                        'value?': 'boolean',
                                                      }),
                                                      'retryOnFailure?': type({
                                                        'value?': 'boolean',
                                                      }),
                                                    }),
                                                  }),
                                                }),
                                              ),
                                            ),
                                          ).or(
                                            type(
                                              type({
                                                name: type('string').and(
                                                  /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                ),
                                                valid: 'boolean',
                                                displayName: 'string',
                                                'skip?': 'boolean',
                                                type: "'ROUTER'",
                                              }),
                                            ).and(
                                              type({
                                                settings: type({
                                                  'customLogoUrl?': 'string',
                                                  branches: type(
                                                    type(
                                                      type({
                                                        conditions: type(
                                                          type(
                                                            type(
                                                              type(
                                                                type(
                                                                  type({
                                                                    firstValue: 'string',
                                                                    secondValue: 'string',
                                                                    'caseSensitive?': 'boolean',
                                                                    'operator?':
                                                                      "'TEXT_CONTAINS' | 'TEXT_DOES_NOT_CONTAIN' | 'TEXT_EXACTLY_MATCHES' | 'TEXT_DOES_NOT_EXACTLY_MATCH' | 'TEXT_START_WITH' | 'TEXT_DOES_NOT_START_WITH' | 'TEXT_ENDS_WITH' | 'TEXT_DOES_NOT_END_WITH' | 'LIST_CONTAINS' | 'LIST_DOES_NOT_CONTAIN'",
                                                                  }),
                                                                ).or(
                                                                  type({
                                                                    firstValue: 'string',
                                                                    secondValue: 'string',
                                                                    'operator?':
                                                                      "'NUMBER_IS_GREATER_THAN' | 'NUMBER_IS_LESS_THAN' | 'NUMBER_IS_EQUAL_TO'",
                                                                  }),
                                                                ),
                                                              ).or(
                                                                type({
                                                                  firstValue: 'string',
                                                                  secondValue: 'string',
                                                                  'operator?':
                                                                    "'DATE_IS_BEFORE' | 'DATE_IS_EQUAL' | 'DATE_IS_AFTER'",
                                                                }),
                                                              ),
                                                            ).or(
                                                              type({
                                                                firstValue: 'string',
                                                                'operator?':
                                                                  "'EXISTS' | 'DOES_NOT_EXIST' | 'BOOLEAN_IS_TRUE' | 'BOOLEAN_IS_FALSE' | 'LIST_IS_EMPTY' | 'LIST_IS_NOT_EMPTY'",
                                                              }),
                                                            ),
                                                          ).array(),
                                                        ).array(),
                                                        branchType: "'CONDITION'",
                                                        branchName: 'string',
                                                      }),
                                                    ).or(
                                                      type({
                                                        branchType: "'FALLBACK'",
                                                        branchName: 'string',
                                                      }),
                                                    ),
                                                  ).array(),
                                                  executionType:
                                                    "'EXECUTE_ALL_MATCH' | 'EXECUTE_FIRST_MATCH'",
                                                }),
                                              }),
                                            ),
                                          ),
                                        }),
                                      }).describe('Add Action'),
                                    ),
                                  ).or(
                                    type({
                                      type: "'UPDATE_TRIGGER'",
                                      request: type(
                                        type({
                                          name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                                          valid: 'boolean',
                                          displayName: 'string',
                                          'nextAction?': 'unknown',
                                          type: "'EMPTY'",
                                          settings: 'unknown',
                                        }),
                                      ).or(
                                        type(
                                          type({
                                            name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                                            valid: 'boolean',
                                            displayName: 'string',
                                            'nextAction?': 'unknown',
                                            type: "'PIECE_TRIGGER'",
                                          }),
                                        ).and(
                                          type({
                                            settings: type({
                                              propertySettings: type({
                                                '[string]': type({
                                                  type: "'MANUAL' | 'DYNAMIC'",
                                                  'schema?': 'unknown',
                                                }),
                                              }),
                                              'customLogoUrl?': 'string',
                                              pieceName: 'string',
                                              pieceVersion: type('string').and(
                                                /^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/,
                                              ),
                                              'triggerName?': 'string',
                                              input: type({ '[string]': 'unknown' }),
                                            }),
                                          }),
                                        ),
                                      ),
                                    }).describe('Update Trigger'),
                                  ),
                                ).or(
                                  type({
                                    type: "'CHANGE_FOLDER'",
                                    request: type({ 'folderId?': 'string | null' }),
                                  }).describe('Change Folder'),
                                ),
                              ).or(
                                type({
                                  type: "'DUPLICATE_ACTION'",
                                  request: type({ stepName: 'string' }),
                                }).describe('Duplicate Action'),
                              ),
                            ).or(
                              type({
                                type: "'DELETE_BRANCH'",
                                request: type({ branchIndex: 'number', stepName: 'string' }),
                              }).describe('Delete Branch'),
                            ),
                          ).or(
                            type({
                              type: "'ADD_BRANCH'",
                              request: type({
                                branchIndex: 'number',
                                stepName: 'string',
                                'conditions?': type(
                                  type(
                                    type(
                                      type(
                                        type(
                                          type({
                                            firstValue: 'string',
                                            secondValue: 'string',
                                            'caseSensitive?': 'boolean',
                                            'operator?':
                                              "'TEXT_CONTAINS' | 'TEXT_DOES_NOT_CONTAIN' | 'TEXT_EXACTLY_MATCHES' | 'TEXT_DOES_NOT_EXACTLY_MATCH' | 'TEXT_START_WITH' | 'TEXT_DOES_NOT_START_WITH' | 'TEXT_ENDS_WITH' | 'TEXT_DOES_NOT_END_WITH' | 'LIST_CONTAINS' | 'LIST_DOES_NOT_CONTAIN'",
                                          }),
                                        ).or(
                                          type({
                                            firstValue: 'string',
                                            secondValue: 'string',
                                            'operator?':
                                              "'NUMBER_IS_GREATER_THAN' | 'NUMBER_IS_LESS_THAN' | 'NUMBER_IS_EQUAL_TO'",
                                          }),
                                        ),
                                      ).or(
                                        type({
                                          firstValue: 'string',
                                          secondValue: 'string',
                                          'operator?':
                                            "'DATE_IS_BEFORE' | 'DATE_IS_EQUAL' | 'DATE_IS_AFTER'",
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        firstValue: 'string',
                                        'operator?':
                                          "'EXISTS' | 'DOES_NOT_EXIST' | 'BOOLEAN_IS_TRUE' | 'BOOLEAN_IS_FALSE' | 'LIST_IS_EMPTY' | 'LIST_IS_NOT_EMPTY'",
                                      }),
                                    ),
                                  ).array(),
                                ).array(),
                                branchName: 'string',
                              }),
                            }).describe('Add Branch'),
                          ),
                        ).or(
                          type({
                            type: "'DUPLICATE_BRANCH'",
                            request: type({ branchIndex: 'number', stepName: 'string' }),
                          }).describe('Duplicate Branch'),
                        ),
                      ).or(
                        type({
                          type: "'SET_SKIP_ACTION'",
                          request: type({ names: 'string[]', skip: 'boolean' }),
                        }).describe('Skip Action'),
                      ),
                    ).or(
                      type({
                        type: "'UPDATE_METADATA'",
                        request: type({
                          'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
                        }),
                      }).describe('Update Metadata'),
                    ),
                  ).or(
                    type({
                      type: "'MOVE_BRANCH'",
                      request: type({
                        sourceBranchIndex: 'number',
                        targetBranchIndex: 'number',
                        stepName: 'string',
                      }),
                    }),
                  ),
                ).or(
                  type({
                    type: "'SAVE_SAMPLE_DATA'",
                    request: type({
                      stepName: 'string',
                      payload: 'unknown',
                      type: "'INPUT' | 'OUTPUT'",
                    }),
                  }),
                ),
              ).or(
                type({
                  type: "'UPDATE_MINUTES_SAVED'",
                  request: type({ 'timeSavedPerRun?': 'number | null' }),
                }).describe('Update Minutes Saved'),
              ),
            ).or(
              type({ type: "'UPDATE_OWNER'", request: type({ ownerId: 'string' }) }).describe(
                'Update Owner',
              ),
            ),
          ).or(
            type({
              type: "'UPDATE_NOTE'",
              request: type({
                id: 'string',
                content: 'string',
                'ownerId?': 'string | null',
                color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
                position: type({ x: 'number', y: 'number' }),
                size: type({ width: 'number', height: 'number' }),
              }),
            }).describe('Update Note'),
          ),
        ).or(
          type({ type: "'DELETE_NOTE'", request: type({ id: 'string' }) }).describe('Delete Note'),
        ),
      ).or(
        type({
          type: "'ADD_NOTE'",
          request: type({
            id: 'string',
            content: 'string',
            color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
            position: type({ x: 'number', y: 'number' }),
            size: type({ width: 'number', height: 'number' }),
          }),
        }).describe('Add Note'),
      ),
    ).or(
      type({
        type: "'UPDATE_SAMPLE_DATA_INFO'",
        request: type({
          stepName: 'string',
          'sampleDataSettings?': type(
            type({ 'sampleDataFileId?': 'string', 'sampleDataInputFileId?': 'string' }),
          ).or('null'),
        }),
      }).describe('Update Sample Data Info'),
    )['~standard'],
  },
})

export const deleteV1FlowsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getV1FlowsIdTemplateHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  query: { '~standard': type({ 'versionId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      name: 'string',
      type: "'OFFICIAL' | 'SHARED' | 'CUSTOM'",
      summary: 'string',
      description: 'string',
      tags: type(
        type({
          title: 'string',
          color: type('string').and(/^#[0-9A-Fa-f]{6}$/),
          'icon?': 'string',
          '+': 'reject',
        }),
      ).array(),
      'blogUrl?': 'string | null',
      'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
      author: 'string',
      categories: 'string[]',
      pieces: 'string[]',
      'flows?': type(
        type({
          displayName: 'string',
          trigger: type(
            type({
              name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: 'boolean',
              displayName: 'string',
              'nextAction?': 'unknown',
              lastUpdatedDate: 'string',
              type: "'PIECE_TRIGGER'",
              settings: type({
                'sampleData?': type({
                  'sampleDataFileId?': 'string',
                  'sampleDataInputFileId?': 'string',
                  'lastTestDate?': 'string',
                  '+': 'reject',
                }),
                propertySettings: type({
                  '[string]': type({
                    type: "'MANUAL' | 'DYNAMIC'",
                    'schema?': 'unknown',
                    '+': 'reject',
                  }),
                }),
                'customLogoUrl?': 'string',
                pieceName: 'string',
                pieceVersion: type('string').and(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                'triggerName?': 'string',
                input: type({ '[string]': 'unknown' }),
                '+': 'reject',
              }),
              '+': 'reject',
            }),
          ).or(
            type({
              name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: 'boolean',
              displayName: 'string',
              'nextAction?': 'unknown',
              lastUpdatedDate: 'string',
              type: "'EMPTY'",
              settings: 'unknown',
              '+': 'reject',
            }),
          ),
          valid: 'boolean',
          'schemaVersion?': 'string | null',
          'description?': 'string',
          'notes?': type(
            type({
              id: 'string',
              content: 'string',
              'ownerId?': 'string | null',
              color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
              position: type({ x: 'number', y: 'number', '+': 'reject' }),
              size: type({ width: 'number', height: 'number', '+': 'reject' }),
              createdAt: 'string',
              updatedAt: 'string',
              '+': 'reject',
            }),
          ).array(),
          '+': 'reject',
        }),
      ).array(),
      'tables?': type(
        type({
          name: 'string',
          externalId: 'string',
          fields: type(
            type({
              name: 'string',
              type: 'string',
              'data?': type(
                type({
                  options: type(type({ value: 'string', '+': 'reject' })).array(),
                  '+': 'reject',
                }),
              ).or('null'),
              externalId: 'string',
              '+': 'reject',
            }),
          ).array(),
          'status?': 'string | null',
          'trigger?': 'string | null',
          'data?': type(
            type({
              type: "'CSV'",
              rows: type(
                type(type({ fieldId: 'string', value: 'string', '+': 'reject' })).array(),
              ).array(),
              '+': 'reject',
            }),
          ).or('null'),
          '+': 'reject',
        }),
      ).array(),
      status: "'PUBLISHED' | 'ARCHIVED'",
      '+': 'reject',
    })['~standard'],
  },
})

export const postV1SampleDataTestStepHandler = defineHandler({
  json: {
    '~standard': type({ projectId: 'string', flowVersionId: 'string', stepName: 'string' })[
      '~standard'
    ],
  },
})

export const getV1SampleDataHandler = defineHandler({
  query: {
    '~standard': type({
      flowId: 'string',
      flowVersionId: 'string',
      stepName: 'string',
      projectId: 'string',
      type: "'INPUT' | 'OUTPUT'",
    })['~standard'],
  },
})

export const getV1FlowRunsHandler = defineHandler({
  query: {
    '~standard': type({
      'flowId?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array(),
      ),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          "'FAILED' | 'QUOTA_EXCEEDED' | 'INTERNAL_ERROR' | 'PAUSED' | 'QUEUED' | 'RUNNING' | 'SUCCEEDED' | 'MEMORY_LIMIT_EXCEEDED' | 'TIMEOUT' | 'CANCELED' | 'LOG_SIZE_EXCEEDED'",
        ).array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'createdAfter?': 'string',
      'createdBefore?': 'string',
      projectId: type('string').and(/^[0-9a-zA-Z]{21}$/),
      'failedStepName?': 'string',
      'flowRunIds?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array(),
      ),
      includeArchived: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        type({
          id: 'string',
          created: 'string',
          updated: 'string',
          projectId: 'string',
          flowId: 'string',
          'parentRunId?': 'string',
          failParentOnFailure: 'boolean',
          'triggeredBy?': 'string',
          'tags?': 'string[]',
          flowVersionId: 'string',
          'flowVersion?': type({ 'displayName?': 'string', '+': 'reject' }),
          'logsFileId?': 'string | null',
          status:
            "'FAILED' | 'QUOTA_EXCEEDED' | 'INTERNAL_ERROR' | 'PAUSED' | 'QUEUED' | 'RUNNING' | 'SUCCEEDED' | 'MEMORY_LIMIT_EXCEEDED' | 'TIMEOUT' | 'CANCELED' | 'LOG_SIZE_EXCEEDED'",
          'startTime?': 'string | null',
          'finishTime?': 'string | null',
          environment: "'PRODUCTION' | 'TESTING'",
          'failedStep?': type({ name: 'string', displayName: 'string', '+': 'reject' }),
          'stepNameToTest?': 'string',
          'archivedAt?': 'string | null',
          'stepsCount?': 'number',
          '+': 'reject',
        }),
      ).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    })['~standard'],
  },
})

export const getV1FlowRunsCountByStatusHandler = defineHandler({
  query: {
    '~standard': type({
      projectId: type('string').and(/^[0-9a-zA-Z]{21}$/),
      'createdAfter?': 'string',
      'createdBefore?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        type({
          status:
            "'FAILED' | 'QUOTA_EXCEEDED' | 'INTERNAL_ERROR' | 'PAUSED' | 'QUEUED' | 'RUNNING' | 'SUCCEEDED' | 'MEMORY_LIMIT_EXCEEDED' | 'TIMEOUT' | 'CANCELED' | 'LOG_SIZE_EXCEEDED'",
          count: 'number',
          '+': 'reject',
        }),
      ).array(),
      '+': 'reject',
    })['~standard'],
  },
})

export const getV1FlowRunsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  response: { '~standard': FlowRunSchema['~standard'] },
})

export const postV1FlowRunsCancelHandler = defineHandler({
  json: {
    '~standard': type({
      projectId: type('string').and(/^[0-9a-zA-Z]{21}$/),
      'flowRunIds?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array(),
      'excludeFlowRunIds?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array(),
      'status?': type("'PAUSED' | 'QUEUED'").array(),
      'flowId?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array(),
      'createdAfter?': 'string',
      'createdBefore?': 'string',
    })['~standard'],
  },
})

export const getV1AppConnectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      projectId: 'string',
      'scope?': "'PROJECT' | 'PLATFORM'",
      'pieceName?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'displayName?': 'string',
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'ACTIVE' | 'MISSING' | 'ERROR'").array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(AppConnectionSchema).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    })['~standard'],
  },
})

export const postV1AppConnectionsHandler = defineHandler({
  json: {
    '~standard': type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type({
                    externalId: 'string',
                    displayName: 'string',
                    pieceName: 'string',
                    projectId: 'string',
                    'metadata?': type({ '[string]': 'unknown' }),
                    'pieceVersion?': 'string',
                    type: "'SECRET_TEXT'",
                    value: type({
                      type: "'SECRET_TEXT'",
                      secret_text: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                    }),
                  }).describe('Secret Text'),
                ).or(
                  type({
                    externalId: 'string',
                    displayName: 'string',
                    pieceName: 'string',
                    projectId: 'string',
                    'metadata?': type({ '[string]': 'unknown' }),
                    'pieceVersion?': 'string',
                    type: "'OAUTH2'",
                    value: type({
                      client_id: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      code: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      'code_challenge?': 'string',
                      scope: 'string',
                      'authorization_method?': "'HEADER' | 'BODY'",
                      client_secret: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      'grant_type?': "'authorization_code' | 'client_credentials'",
                      'props?': type({ '[string]': 'unknown' }),
                      redirect_url: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      type: "'OAUTH2'",
                    }),
                  }).describe('OAuth2'),
                ),
              ).or(
                type({
                  externalId: 'string',
                  displayName: 'string',
                  pieceName: 'string',
                  projectId: 'string',
                  'metadata?': type({ '[string]': 'unknown' }),
                  'pieceVersion?': 'string',
                  type: "'CLOUD_OAUTH2'",
                  value: type({
                    client_id: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    code: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    'code_challenge?': 'string',
                    scope: 'string',
                    'authorization_method?': "'HEADER' | 'BODY'",
                    'props?': type({ '[string]': 'unknown' }),
                    type: "'CLOUD_OAUTH2'",
                  }),
                }).describe('Cloud OAuth2'),
              ),
            ).or(
              type({
                externalId: 'string',
                displayName: 'string',
                pieceName: 'string',
                projectId: 'string',
                'metadata?': type({ '[string]': 'unknown' }),
                'pieceVersion?': 'string',
                type: "'PLATFORM_OAUTH2'",
                value: type({
                  client_id: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  code: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  'code_challenge?': 'string',
                  scope: 'string',
                  'authorization_method?': "'HEADER' | 'BODY'",
                  'props?': type({ '[string]': 'unknown' }),
                  type: "'PLATFORM_OAUTH2'",
                  redirect_url: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                }),
              }).describe('Platform OAuth2'),
            ),
          ).or(
            type({
              externalId: 'string',
              displayName: 'string',
              pieceName: 'string',
              projectId: 'string',
              'metadata?': type({ '[string]': 'unknown' }),
              'pieceVersion?': 'string',
              type: "'BASIC_AUTH'",
              value: type({
                username: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                password: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                type: "'BASIC_AUTH'",
              }),
            }).describe('Basic Auth'),
          ),
        ).or(
          type({
            externalId: 'string',
            displayName: 'string',
            pieceName: 'string',
            projectId: 'string',
            'metadata?': type({ '[string]': 'unknown' }),
            'pieceVersion?': 'string',
            type: "'CUSTOM_AUTH'",
            value: type({ type: "'CUSTOM_AUTH'", props: type({ '[string]': 'unknown' }) }),
          }).describe('Custom Auth'),
        ),
      ).or(
        type({
          externalId: 'string',
          displayName: 'string',
          pieceName: 'string',
          projectId: 'string',
          'metadata?': type({ '[string]': 'unknown' }),
          'pieceVersion?': 'string',
          type: "'NO_AUTH'",
          value: type({ type: "'NO_AUTH'" }),
        }).describe('No Auth'),
      ),
    ).or(
      type({
        externalId: 'string',
        displayName: 'string',
        pieceName: 'string',
        projectId: 'string',
        'metadata?': type({ '[string]': 'unknown' }),
        'pieceVersion?': 'string',
        type: "'PLACEHOLDER'",
      }).describe('Placeholder'),
    )['~standard'],
  },
})

export const getV1AppConnectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  response: { '~standard': AppConnectionSchema['~standard'] },
})

export const postV1AppConnectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  json: {
    '~standard': type({
      displayName: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'metadata?': type({ '[string]': 'unknown' }),
    })['~standard'],
  },
})

export const deleteV1AppConnectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getV1AppConnectionsOwnersHandler = defineHandler({
  query: { '~standard': type({ projectId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      data: type(
        type({ firstName: 'string', lastName: 'string', email: 'string', '+': 'reject' }),
      ).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    })['~standard'],
  },
})

export const postV1AppConnectionsReplaceHandler = defineHandler({
  json: {
    '~standard': type({
      sourceAppConnectionId: 'string',
      targetAppConnectionId: 'string',
      projectId: 'string',
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postV1AppConnectionsOauth2AuthorizationUrlHandler = defineHandler({
  json: {
    '~standard': type({
      pieceName: 'string',
      'pieceVersion?': 'string',
      'projectId?': 'string',
      clientId: 'string',
      redirectUrl: 'string',
      'props?': type({ '[string]': 'unknown' }),
    })['~standard'],
  },
  response: {
    '~standard': type({ authorizationUrl: 'string', 'codeVerifier?': 'string', '+': 'reject' })[
      '~standard'
    ],
  },
})

export const getV1VariablesHandler = defineHandler({
  query: {
    '~standard': type({
      projectId: 'string',
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'name?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(VariableSchema).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    })['~standard'],
  },
})

export const postV1VariablesHandler = defineHandler({
  json: {
    '~standard': type({
      projectId: 'string',
      name: type('string')
        .and(/^[a-zA-Z0-9_]+$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
      value: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'metadata?': type({ '[string]': 'unknown' }),
    })['~standard'],
  },
  response: { '~standard': VariableSchema['~standard'] },
})

export const postV1VariablesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  json: {
    '~standard': type({
      'value?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'metadata?': type({ '[string]': 'unknown' }),
    })['~standard'],
  },
  response: { '~standard': VariableSchema['~standard'] },
})

export const deleteV1VariablesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getV1PlatformsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  response: {
    '~standard': type({
      'federatedAuthProviders?': type(
        type({ 'saml?': type(type({ '+': 'reject' })).or('null'), '+': 'reject' }),
      ).or('null'),
      plan: type({
        'plan?': 'string | null',
        includedAiCredits: 'number',
        'lastFreeAiCreditsRenewalDate?': 'string | null',
        tablesEnabled: 'boolean',
        eventStreamingEnabled: 'boolean',
        aiCreditsAutoTopUpState: "'enabled' | 'disabled'",
        'aiCreditsAutoTopUpThreshold?': 'number | null',
        'aiCreditsAutoTopUpCreditsToAdd?': 'number | null',
        'maxAutoTopUpCreditsMonthly?': 'number | null',
        environmentsEnabled: 'boolean',
        analyticsEnabled: 'boolean',
        showPoweredBy: 'boolean',
        auditLogEnabled: 'boolean',
        embeddingEnabled: 'boolean',
        agentsEnabled: 'boolean',
        aiProvidersEnabled: 'boolean',
        chatEnabled: 'boolean',
        managePiecesEnabled: 'boolean',
        manageTemplatesEnabled: 'boolean',
        customAppearanceEnabled: 'boolean',
        teamProjectsLimit: "'NONE' | 'ONE' | 'UNLIMITED'",
        projectRolesEnabled: 'boolean',
        globalConnectionsEnabled: 'boolean',
        customRolesEnabled: 'boolean',
        apiKeysEnabled: 'boolean',
        ssoEnabled: 'boolean',
        secretManagersEnabled: 'boolean',
        scimEnabled: 'boolean',
        'licenseKey?': 'string | null',
        'licenseExpiresAt?': 'string | null',
        'stripeCustomerId?': 'string | null',
        'stripeSubscriptionId?': 'string | null',
        'stripeSubscriptionStatus?': 'string | null',
        'stripeSubscriptionStartDate?': 'number | null',
        'stripeSubscriptionEndDate?': 'number | null',
        'stripeSubscriptionCancelDate?': 'number | null',
        'projectsLimit?': 'number | null',
        'activeFlowsLimit?': 'number | null',
        'dedicatedWorkers?': type(type({ trustedEnvironment: 'boolean', '+': 'reject' })).or(
          'null',
        ),
        canary: 'boolean',
        customDomainsEnabled: 'boolean',
        'workerGroupId?': 'string | null',
        '+': 'reject',
      }),
      'usage?': type({
        totalAiCreditsUsed: 'number',
        totalAiCreditsUsedThisMonth: 'number',
        aiCreditsRemaining: 'number',
        aiCreditsLimit: 'number',
        activeFlows: 'number',
        '+': 'reject',
      }),
      id: 'string',
      created: 'string',
      updated: 'string',
      ownerId: type('string').and(/^[0-9a-zA-Z]{21}$/),
      name: 'string',
      primaryColor: 'string',
      logoIconUrl: 'string',
      fullLogoUrl: 'string',
      favIconUrl: 'string',
      filteredPieceNames: 'string[]',
      filteredPieceBehavior: "'ALLOWED' | 'BLOCKED'",
      cloudAuthEnabled: 'boolean',
      googleAuthEnabled: 'boolean',
      enforceAllowedAuthDomains: 'boolean',
      allowedAuthDomains: 'string[]',
      allowedEmbedOrigins: 'string[]',
      'ssoDomain?': 'string | null',
      'ssoDomainVerification?': type(
        type({
          status: "'PENDING_VERIFICATION' | 'VERIFIED'",
          record: type({ type: "'TXT'", name: 'string', value: 'string', '+': 'reject' }),
          createdAt: 'string',
          '+': 'reject',
        }),
      ).or('null'),
      emailAuthEnabled: 'boolean',
      pinnedPieces: 'string[]',
      '+': 'reject',
    })['~standard'],
  },
})

export const getV1ProjectsProjectIdMcpServerHandler = defineHandler({
  param: { '~standard': type({ projectId: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
})

export const postV1ProjectsProjectIdMcpServerHandler = defineHandler({
  param: { '~standard': type({ projectId: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  json: { '~standard': type({ 'disabledTools?': 'string[]' })['~standard'] },
})

export const postV1ProjectsProjectIdMcpServerRotateHandler = defineHandler({
  param: { '~standard': type({ projectId: 'string' })['~standard'] },
})

export const getV1McpServerHandler = defineHandler({})

export const postV1McpServerHandler = defineHandler({
  json: { '~standard': type({ 'disabledTools?': 'string[]' })['~standard'] },
})

export const postV1McpServerRotateHandler = defineHandler({})

export const postV1McpOauthApproveHandler = defineHandler({
  json: { '~standard': type({ authRequestId: 'string', 'projectId?': 'string' })['~standard'] },
})

export const postV1ProjectsProjectIdAgentToolsMcpValidateHandler = defineHandler({
  param: { '~standard': type({ projectId: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  json: {
    '~standard': type({
      type: "'MCP'",
      toolName: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      serverUrl: 'string.url',
      protocol: "'sse' | 'streamable-http' | 'http'",
      auth: type(
        type(
          type(type({ type: "'none'" })).or(
            type({ type: "'access_token'", accessToken: 'string' }),
          ),
        ).or(type({ type: "'api_key'", apiKey: 'string', apiKeyHeader: 'string' })),
      ).or(type({ type: "'headers'", headers: type({ '[string]': 'string' }) })),
    })['~standard'],
  },
})

export const getV1UsersHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'externalId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(UserSchema).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    })['~standard'],
  },
})

export const getV1UsersIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  response: {
    '~standard': type({
      id: 'string',
      email: 'string',
      firstName: 'string',
      status: "'ACTIVE' | 'INACTIVE'",
      'externalId?': 'string | null',
      'platformId?': 'string | null',
      platformRole: "'ADMIN' | 'MEMBER' | 'OPERATOR'",
      lastName: 'string',
      created: 'string',
      updated: 'string',
      'lastActiveDate?': 'string | null',
      'imageUrl?': 'string | null',
      badges: type(type({ name: 'string', created: 'string', '+': 'reject' })).array(),
      '+': 'reject',
    })['~standard'],
  },
})

export const postV1UsersIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  json: {
    '~standard': type({
      'status?': "'ACTIVE' | 'INACTIVE'",
      'platformRole?': "'ADMIN' | 'MEMBER' | 'OPERATOR'",
      'externalId?': 'string',
    })['~standard'],
  },
  response: { '~standard': UserSchema['~standard'] },
})

export const deleteV1UsersIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getV1UserInvitationsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      type: "'PLATFORM' | 'PROJECT'",
      'projectId?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string'),
          type('unknown')
            .pipe((data) => (data === 'null' ? null : data))
            .to('null'),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'status?': "'PENDING' | 'ACCEPTED'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(UserInvitationSchema).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    })['~standard'],
  },
})

export const postV1UserInvitationsHandler = defineHandler({
  json: {
    '~standard': type(
      type({ type: "'PROJECT'", email: 'string', projectId: 'string', projectRole: 'string' }),
    ).or(
      type({
        type: "'PLATFORM'",
        email: 'string',
        platformRole: "'ADMIN' | 'MEMBER' | 'OPERATOR'",
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      id: 'string',
      created: 'string',
      updated: 'string',
      email: 'string',
      status: "'PENDING' | 'ACCEPTED'",
      type: "'PLATFORM' | 'PROJECT'",
      platformId: 'string',
      'platformRole?': "'ADMIN' | 'MEMBER' | 'OPERATOR' | null",
      'projectId?': 'string | null',
      'projectRoleId?': 'string | null',
      'projectRole?': type(
        type({
          id: 'string',
          created: 'string',
          updated: 'string',
          name: 'string',
          permissions: 'string[]',
          'platformId?': 'string | null',
          type: 'string',
          'userCount?': 'number',
          '+': 'reject',
        }),
      ).or('null'),
      'link?': 'string',
      '+': 'reject',
    })['~standard'],
  },
})

export const deleteV1UserInvitationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getV1WorkerMachinesQueueMetricsHandler = defineHandler({
  response: {
    '~standard': type({
      queues: type(
        type({ name: 'string', waiting: 'number', active: 'number', '+': 'reject' }),
      ).array(),
      '+': 'reject',
    })['~standard'],
  },
})

export const getV1TablesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  response: {
    '~standard': type({
      id: 'string',
      created: 'string',
      updated: 'string',
      name: 'string',
      'folderId?': 'string | null',
      projectId: 'string',
      externalId: 'string',
      'status?': "'ENABLED' | 'DISABLED' | null",
      'trigger?': "'ON_NEW_RECORD' | 'ON_UPDATE_RECORD' | null",
      '+': 'reject',
    })['~standard'],
  },
})

export const postV1TablesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': 'string',
      'trigger?': "'ON_NEW_RECORD' | 'ON_UPDATE_RECORD'",
      'status?': "'ENABLED' | 'DISABLED'",
      'folderId?': 'string | null',
    })['~standard'],
  },
})

export const deleteV1TablesIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getV1TablesHandler = defineHandler({
  query: {
    '~standard': type({
      projectId: 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'name?': 'string',
      'externalIds?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'folderId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        type({
          id: 'string',
          created: 'string',
          updated: 'string',
          name: 'string',
          'folderId?': 'string | null',
          projectId: 'string',
          externalId: 'string',
          'status?': "'ENABLED' | 'DISABLED' | null",
          'trigger?': "'ON_NEW_RECORD' | 'ON_UPDATE_RECORD' | null",
          '+': 'reject',
        }),
      ).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    })['~standard'],
  },
})

export const getV1TablesIdTemplateHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  response: {
    '~standard': type({
      name: 'string',
      type: "'OFFICIAL' | 'SHARED' | 'CUSTOM'",
      summary: 'string',
      description: 'string',
      tags: type(
        type({
          title: 'string',
          color: type('string').and(/^#[0-9A-Fa-f]{6}$/),
          'icon?': 'string',
          '+': 'reject',
        }),
      ).array(),
      'blogUrl?': 'string | null',
      'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
      author: 'string',
      categories: 'string[]',
      pieces: 'string[]',
      'flows?': type(
        type({
          displayName: 'string',
          trigger: type(
            type({
              name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: 'boolean',
              displayName: 'string',
              'nextAction?': 'unknown',
              lastUpdatedDate: 'string',
              type: "'PIECE_TRIGGER'",
              settings: type({
                'sampleData?': type({
                  'sampleDataFileId?': 'string',
                  'sampleDataInputFileId?': 'string',
                  'lastTestDate?': 'string',
                  '+': 'reject',
                }),
                propertySettings: type({
                  '[string]': type({
                    type: "'MANUAL' | 'DYNAMIC'",
                    'schema?': 'unknown',
                    '+': 'reject',
                  }),
                }),
                'customLogoUrl?': 'string',
                pieceName: 'string',
                pieceVersion: type('string').and(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                'triggerName?': 'string',
                input: type({ '[string]': 'unknown' }),
                '+': 'reject',
              }),
              '+': 'reject',
            }),
          ).or(
            type({
              name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: 'boolean',
              displayName: 'string',
              'nextAction?': 'unknown',
              lastUpdatedDate: 'string',
              type: "'EMPTY'",
              settings: 'unknown',
              '+': 'reject',
            }),
          ),
          valid: 'boolean',
          'schemaVersion?': 'string | null',
          'description?': 'string',
          'notes?': type(
            type({
              id: 'string',
              content: 'string',
              'ownerId?': 'string | null',
              color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
              position: type({ x: 'number', y: 'number', '+': 'reject' }),
              size: type({ width: 'number', height: 'number', '+': 'reject' }),
              createdAt: 'string',
              updatedAt: 'string',
              '+': 'reject',
            }),
          ).array(),
          '+': 'reject',
        }),
      ).array(),
      'tables?': type(
        type({
          name: 'string',
          externalId: 'string',
          fields: type(
            type({
              name: 'string',
              type: 'string',
              'data?': type(
                type({
                  options: type(type({ value: 'string', '+': 'reject' })).array(),
                  '+': 'reject',
                }),
              ).or('null'),
              externalId: 'string',
              '+': 'reject',
            }),
          ).array(),
          'status?': 'string | null',
          'trigger?': 'string | null',
          'data?': type(
            type({
              type: "'CSV'",
              rows: type(
                type(type({ fieldId: 'string', value: 'string', '+': 'reject' })).array(),
              ).array(),
              '+': 'reject',
            }),
          ).or('null'),
          '+': 'reject',
        }),
      ).array(),
      status: "'PUBLISHED' | 'ARCHIVED'",
      '+': 'reject',
    })['~standard'],
  },
})

export const getV1TablesCountHandler = defineHandler({
  query: { '~standard': type({ projectId: 'string', 'folderId?': 'string' })['~standard'] },
  response: { '~standard': type('number')['~standard'] },
})

export const getV1TablesIdExportHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      fields: type(type({ id: 'string', name: 'string', '+': 'reject' })).array(),
      rows: type(type({ '[string]': 'string' })).array(),
      name: 'string',
      '+': 'reject',
    })['~standard'],
  },
})

export const postV1TablesIdWebhooksHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      events: type("'RECORD_CREATED' | 'RECORD_UPDATED' | 'RECORD_DELETED'").array(),
      webhookUrl: 'string',
      flowId: 'string',
    })['~standard'],
  },
})

export const deleteV1TablesIdWebhooksWebhookIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string', webhookId: 'string' })['~standard'] },
})

export const postV1TablesIdClearHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postV1RecordsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'cells?': type(type({ fieldId: 'string', value: 'string | null' })).array(),
      tableId: 'string',
      'agentUpdate?': 'boolean',
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: 'string',
      created: 'string',
      updated: 'string',
      tableId: 'string',
      projectId: 'string',
      cells: type({
        '[string]': type({
          updated: 'string',
          created: 'string',
          value: 'unknown',
          fieldName: 'string',
          '+': 'reject',
        }),
      }),
      '+': 'reject',
    })['~standard'],
  },
})

export const getV1RecordsHandler = defineHandler({
  query: {
    '~standard': type({
      tableId: 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'filters?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(type({ fieldId: 'string', operator: "'eq'", value: 'string' })).or(
                          type({ fieldId: 'string', operator: "'neq'", value: 'string' }),
                        ),
                      ).or(type({ fieldId: 'string', operator: "'gt'", value: 'string' })),
                    ).or(type({ fieldId: 'string', operator: "'gte'", value: 'string' })),
                  ).or(type({ fieldId: 'string', operator: "'lt'", value: 'string' })),
                ).or(type({ fieldId: 'string', operator: "'lte'", value: 'string' })),
              ).or(type({ fieldId: 'string', operator: "'co'", value: 'string' })),
            ).or(type({ fieldId: 'string', operator: "'exists'" })),
          ).or(type({ fieldId: 'string', operator: "'not_exists'" })),
        ).array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        type({
          id: 'string',
          created: 'string',
          updated: 'string',
          tableId: 'string',
          projectId: 'string',
          cells: type({
            '[string]': type({
              updated: 'string',
              created: 'string',
              value: 'unknown',
              fieldName: 'string',
              '+': 'reject',
            }),
          }),
          '+': 'reject',
        }),
      ).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    })['~standard'],
  },
})

export const deleteV1RecordsHandler = defineHandler({
  json: { '~standard': type({ tableId: 'string', ids: 'string[]' })['~standard'] },
  response: {
    '~standard': type(
      type({
        id: 'string',
        created: 'string',
        updated: 'string',
        tableId: 'string',
        projectId: 'string',
        cells: type({
          '[string]': type({
            updated: 'string',
            created: 'string',
            value: 'unknown',
            fieldName: 'string',
            '+': 'reject',
          }),
        }),
        '+': 'reject',
      }),
    ).array()['~standard'],
  },
})

export const getV1KnowledgeBaseFilesHandler = defineHandler({
  query: { '~standard': type({ projectId: 'string' })['~standard'] },
})

export const postV1KnowledgeBaseFilesHandler = defineHandler({
  json: { '~standard': type({ fileId: 'string', displayName: 'string' })['~standard'] },
  response: { '~standard': type({ id: 'string', '+': 'reject' })['~standard'] },
})

export const postV1KnowledgeBaseFilesUploadHandler = defineHandler({
  query: { '~standard': type({ projectId: 'string' })['~standard'] },
  form: {
    '~standard': type({
      file: type({ filename: 'string', data: 'unknown', type: "'file'", 'mimetype?': 'string' }),
      displayName: 'string',
    })['~standard'],
  },
})

export const deleteV1KnowledgeBaseFilesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ projectId: 'string' })['~standard'] },
})

export const getV1KnowledgeBaseFilesIdChunksCountHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postV1KnowledgeBaseFilesIdExtractChunksHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postV1KnowledgeBaseFilesIdStoreChunksHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      chunks: type(
        type({
          'id?': 'string',
          'content?': 'string',
          'embedding?': type('number[]').and(type('unknown[] == 768')),
          'chunkIndex?': 'number',
          'metadata?': type({ '[string]': 'unknown' }),
        }),
      ).array(),
    })['~standard'],
  },
})

export const getV1KnowledgeBaseFilesIdChunksHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'embedded?': "'true' | 'false'" })['~standard'] },
})

export const postV1KnowledgeBaseFilesSearchHandler = defineHandler({
  json: {
    '~standard': type({
      knowledgeBaseFileIds: 'string[]',
      queryEmbedding: type('number[]').and(type('unknown[] == 768')),
      'limit?': 'number.integer >= 1 & number.integer <= 100',
      'similarityThreshold?': 'number >= 0 & number <= 1',
    })['~standard'],
  },
})

export const getV1TemplatesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postV1TemplatesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'name?': 'string',
      'summary?': 'string',
      'description?': 'string',
      'tags?': type(
        type({
          title: 'string',
          color: type('string').and(/^#[0-9A-Fa-f]{6}$/),
          'icon?': 'string',
        }),
      ).array(),
      'blogUrl?': 'string',
      'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
      'status?': "'PUBLISHED' | 'ARCHIVED'",
      'categories?': 'string[]',
      'flows?': type(
        type({
          displayName: 'string',
          trigger: type(
            type({
              name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: 'boolean',
              displayName: 'string',
              'nextAction?': 'unknown',
              lastUpdatedDate: 'string',
              type: "'PIECE_TRIGGER'",
              settings: type({
                'sampleData?': type({
                  'sampleDataFileId?': 'string',
                  'sampleDataInputFileId?': 'string',
                  'lastTestDate?': 'string',
                }),
                propertySettings: type({
                  '[string]': type({ type: "'MANUAL' | 'DYNAMIC'", 'schema?': 'unknown' }),
                }),
                'customLogoUrl?': 'string',
                pieceName: 'string',
                pieceVersion: type('string').and(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                'triggerName?': 'string',
                input: type({ '[string]': 'unknown' }),
              }),
            }),
          ).or(
            type({
              name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: 'boolean',
              displayName: 'string',
              'nextAction?': 'unknown',
              lastUpdatedDate: 'string',
              type: "'EMPTY'",
              settings: 'unknown',
            }),
          ),
          valid: 'boolean',
          'schemaVersion?': 'string | null',
          'description?': 'string',
          'notes?': type(
            type({
              id: 'string',
              content: 'string',
              'ownerId?': 'string | null',
              color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
              position: type({ x: 'number', y: 'number' }),
              size: type({ width: 'number', height: 'number' }),
              createdAt: 'string',
              updatedAt: 'string',
            }),
          ).array(),
        }),
      ).array(),
    })['~standard'],
  },
})

export const deleteV1TemplatesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getV1TemplatesCategoriesHandler = defineHandler({})

export const getV1TemplatesHandler = defineHandler({
  query: {
    '~standard': type({
      'type?': "'OFFICIAL' | 'SHARED' | 'CUSTOM'",
      'pieces?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'search?': 'string',
      'category?': 'string',
    })['~standard'],
  },
})

export const postV1TemplatesHandler = defineHandler({
  json: {
    '~standard': type({
      name: 'string',
      summary: 'string',
      description: 'string',
      'tags?': type(
        type({
          title: 'string',
          color: type('string').and(/^#[0-9A-Fa-f]{6}$/),
          'icon?': 'string',
        }),
      ).array(),
      'blogUrl?': 'string',
      'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
      author: 'string',
      categories: 'string[]',
      type: "'OFFICIAL' | 'SHARED' | 'CUSTOM'",
      'flows?': type(
        type({
          displayName: 'string',
          trigger: type(
            type({
              name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: 'boolean',
              displayName: 'string',
              'nextAction?': 'unknown',
              lastUpdatedDate: 'string',
              type: "'PIECE_TRIGGER'",
              settings: type({
                'sampleData?': type({
                  'sampleDataFileId?': 'string',
                  'sampleDataInputFileId?': 'string',
                  'lastTestDate?': 'string',
                }),
                propertySettings: type({
                  '[string]': type({ type: "'MANUAL' | 'DYNAMIC'", 'schema?': 'unknown' }),
                }),
                'customLogoUrl?': 'string',
                pieceName: 'string',
                pieceVersion: type('string').and(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                'triggerName?': 'string',
                input: type({ '[string]': 'unknown' }),
              }),
            }),
          ).or(
            type({
              name: type('string').and(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
              valid: 'boolean',
              displayName: 'string',
              'nextAction?': 'unknown',
              lastUpdatedDate: 'string',
              type: "'EMPTY'",
              settings: 'unknown',
            }),
          ),
          valid: 'boolean',
          'schemaVersion?': 'string | null',
          'description?': 'string',
          'notes?': type(
            type({
              id: 'string',
              content: 'string',
              'ownerId?': 'string | null',
              color: "'orange' | 'red' | 'green' | 'blue' | 'purple' | 'yellow'",
              position: type({ x: 'number', y: 'number' }),
              size: type({ width: 'number', height: 'number' }),
              createdAt: 'string',
              updatedAt: 'string',
            }),
          ).array(),
        }),
      ).array(),
    })['~standard'],
  },
})

export const getV1ProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      'externalId?': 'string',
      'externalUserId?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'cursor?': 'string',
      'displayName?': 'string',
      'types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'TEAM' | 'PERSONAL'").array(),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(ProjectSchema).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    })['~standard'],
  },
})

export const postV1ProjectsHandler = defineHandler({
  json: {
    '~standard': type({
      displayName: type('string').and(/^[^.\/]+$/),
      'externalId?': 'string | null',
      'metadata?': type(type({ '[string]': 'unknown' })).or('null'),
      'maxConcurrentJobs?': 'number | null',
      'globalConnectionExternalIds?': 'string[]',
      'alertReceiverEmail?': type(
        type('string.email').and(
          /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
        ),
      ).or('null'),
    })['~standard'],
  },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const postV1ProjectsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'releasesEnabled?': 'boolean',
      'displayName?': type('string').and(/^[^.\/]+$/),
      'externalId?': 'string',
      'metadata?': type({ '[string]': 'unknown' }),
      'icon?': type({
        color:
          "'RED' | 'BLUE' | 'YELLOW' | 'PURPLE' | 'GREEN' | 'PINK' | 'VIOLET' | 'ORANGE' | 'DARK_GREEN' | 'CYAN' | 'LAVENDER' | 'DEEP_ORANGE'",
      }),
      'plan?': type({ 'pieces?': 'string[]', 'piecesFilterType?': "'NONE' | 'ALLOWED'" }),
      'globalConnectionExternalIds?': 'string[]',
      'maxConcurrentJobs?': 'number.integer > 0 & number.integer <= 9007199254740991 | null',
    })['~standard'],
  },
  response: { '~standard': ProjectSchema['~standard'] },
})

export const deleteV1ProjectsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getV1ProjectMembersHandler = defineHandler({
  query: {
    '~standard': type({
      projectId: 'string',
      'projectRoleId?': 'string',
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        type({
          id: 'string',
          created: 'string',
          updated: 'string',
          platformId: type('string').and(/^[0-9a-zA-Z]{21}$/),
          userId: type('string').and(/^[0-9a-zA-Z]{21}$/),
          projectId: 'string',
          projectRoleId: type('string').and(/^[0-9a-zA-Z]{21}$/),
          user: UserSchema,
          projectRole: type({
            id: 'string',
            created: 'string',
            updated: 'string',
            name: 'string',
            permissions: 'string[]',
            'platformId?': 'string | null',
            type: 'string',
            'userCount?': 'number',
            '+': 'reject',
          }),
          project: type({ id: 'string', displayName: 'string', '+': 'reject' }),
          '+': 'reject',
        }),
      ).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    })['~standard'],
  },
})

export const deleteV1ProjectMembersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postV1PiecesHandler = defineHandler({
  json: {
    '~standard': type(
      type({
        packageType: "'ARCHIVE'",
        scope: "'PLATFORM'",
        pieceName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        pieceVersion: type('string').and(/^[0-9]+\.[0-9]+\.[0-9]+$/),
        pieceArchive: type({
          filename: 'string',
          data: 'unknown',
          type: "'file'",
          'mimetype?': 'string',
        }),
      }).describe('Private Piece'),
    ).or(
      type({
        packageType: "'REGISTRY'",
        scope: "'PLATFORM'",
        pieceName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        pieceVersion: type('string').and(/^[0-9]+\.[0-9]+\.[0-9]+$/),
      }).describe('NPM Piece'),
    )['~standard'],
  },
  response: { '~standard': type({ '+': 'reject' })['~standard'] },
})

export const postV1GitReposHandler = defineHandler({
  json: {
    '~standard': type({
      projectId: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      remoteUrl: type('string').and(/^git@[A-Za-z0-9.-]+:[A-Za-z0-9._\/-]+(\.git)?$/),
      branch: type('string').and(/^(?!-)[A-Za-z0-9._\/-]{1,255}$/),
      branchType: "'PRODUCTION' | 'DEVELOPMENT'",
      sshPrivateKey: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      slug: type('string').and(/^(?!\.{1,2}$)[A-Za-z0-9._-]{1,128}$/),
    })['~standard'],
  },
  response: { '~standard': GitRepoSchema['~standard'] },
})

export const getV1EventDestinationsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        type(
          type({
            id: 'string',
            created: 'string',
            updated: 'string',
            platformId: 'string',
            events: type(
              type.enumerated(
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
              ),
            ).array(),
            url: 'string.url',
            scope: "'PLATFORM'",
            '+': 'reject',
          }),
        ).or(
          type({
            id: 'string',
            created: 'string',
            updated: 'string',
            platformId: 'string',
            events: type(
              type.enumerated(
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
              ),
            ).array(),
            url: 'string.url',
            scope: "'PROJECT'",
            projectId: 'string',
            '+': 'reject',
          }),
        ),
      ).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    })['~standard'],
  },
})

export const getV1ProjectRolesIdProjectMembersHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(
        type({
          id: 'string',
          created: 'string',
          updated: 'string',
          platformId: type('string').and(/^[0-9a-zA-Z]{21}$/),
          userId: type('string').and(/^[0-9a-zA-Z]{21}$/),
          projectId: 'string',
          projectRoleId: type('string').and(/^[0-9a-zA-Z]{21}$/),
          user: UserSchema,
          projectRole: type({
            id: 'string',
            created: 'string',
            updated: 'string',
            name: 'string',
            permissions: 'string[]',
            'platformId?': 'string | null',
            type: 'string',
            'userCount?': 'number',
            '+': 'reject',
          }),
          project: type({ id: 'string', displayName: 'string', '+': 'reject' }),
          '+': 'reject',
        }),
      ).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    })['~standard'],
  },
})

export const postV1ProjectReleasesHandler = defineHandler({
  json: {
    '~standard': type(
      type(
        type({
          type: "'ROLLBACK'",
          name: 'string',
          'description?': 'string | null',
          'selectedFlowsIds?': 'string[] | null',
          projectId: 'string',
          projectReleaseId: 'string',
        }),
      ).or(
        type({
          type: "'PROJECT'",
          name: 'string',
          'description?': 'string | null',
          'selectedFlowsIds?': 'string[] | null',
          projectId: 'string',
          targetProjectId: 'string',
        }),
      ),
    ).or(
      type({
        type: "'GIT'",
        name: 'string',
        'description?': 'string | null',
        'selectedFlowsIds?': 'string[] | null',
        projectId: 'string',
      }),
    )['~standard'],
  },
  response: { '~standard': ProjectReleaseSchema['~standard'] },
})

export const getV1GlobalConnectionsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'scope?': "'PROJECT' | 'PLATFORM'",
      'pieceName?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'displayName?': 'string',
      'status?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'ACTIVE' | 'MISSING' | 'ERROR'").array(),
      ),
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: {
    '~standard': type({
      data: type(AppConnectionSchema).array(),
      'next?': 'string | null',
      'previous?': 'string | null',
      '+': 'reject',
    })['~standard'],
  },
})

export const postV1GlobalConnectionsHandler = defineHandler({
  json: {
    '~standard': type(
      type(
        type(
          type(
            type(
              type(
                type({
                  displayName: 'string',
                  pieceName: 'string',
                  'metadata?': type({ '[string]': 'unknown' }),
                  'pieceVersion?': 'string',
                  type: "'SECRET_TEXT'",
                  value: type({
                    type: "'SECRET_TEXT'",
                    secret_text: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                  }),
                  scope: "'PLATFORM'",
                  projectIds: 'string[]',
                  'externalId?': 'string',
                  'preSelectForNewProjects?': 'boolean',
                }),
              ).or(
                type({
                  displayName: 'string',
                  pieceName: 'string',
                  'metadata?': type({ '[string]': 'unknown' }),
                  'pieceVersion?': 'string',
                  type: "'OAUTH2'",
                  value: type({
                    client_id: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    code: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    'code_challenge?': 'string',
                    scope: 'string',
                    'authorization_method?': "'HEADER' | 'BODY'",
                    client_secret: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    'grant_type?': "'authorization_code' | 'client_credentials'",
                    'props?': type({ '[string]': 'unknown' }),
                    redirect_url: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    type: "'OAUTH2'",
                  }),
                  scope: "'PLATFORM'",
                  projectIds: 'string[]',
                  'externalId?': 'string',
                  'preSelectForNewProjects?': 'boolean',
                }),
              ),
            ).or(
              type({
                displayName: 'string',
                pieceName: 'string',
                'metadata?': type({ '[string]': 'unknown' }),
                'pieceVersion?': 'string',
                type: "'CLOUD_OAUTH2'",
                value: type({
                  client_id: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  code: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  'code_challenge?': 'string',
                  scope: 'string',
                  'authorization_method?': "'HEADER' | 'BODY'",
                  'props?': type({ '[string]': 'unknown' }),
                  type: "'CLOUD_OAUTH2'",
                }),
                scope: "'PLATFORM'",
                projectIds: 'string[]',
                'externalId?': 'string',
                'preSelectForNewProjects?': 'boolean',
              }),
            ),
          ).or(
            type({
              displayName: 'string',
              pieceName: 'string',
              'metadata?': type({ '[string]': 'unknown' }),
              'pieceVersion?': 'string',
              type: "'PLATFORM_OAUTH2'",
              value: type({
                client_id: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                code: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                'code_challenge?': 'string',
                scope: 'string',
                'authorization_method?': "'HEADER' | 'BODY'",
                'props?': type({ '[string]': 'unknown' }),
                type: "'PLATFORM_OAUTH2'",
                redirect_url: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              }),
              scope: "'PLATFORM'",
              projectIds: 'string[]',
              'externalId?': 'string',
              'preSelectForNewProjects?': 'boolean',
            }),
          ),
        ).or(
          type({
            displayName: 'string',
            pieceName: 'string',
            'metadata?': type({ '[string]': 'unknown' }),
            'pieceVersion?': 'string',
            type: "'BASIC_AUTH'",
            value: type({
              username: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              password: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              type: "'BASIC_AUTH'",
            }),
            scope: "'PLATFORM'",
            projectIds: 'string[]',
            'externalId?': 'string',
            'preSelectForNewProjects?': 'boolean',
          }),
        ),
      ).or(
        type({
          displayName: 'string',
          pieceName: 'string',
          'metadata?': type({ '[string]': 'unknown' }),
          'pieceVersion?': 'string',
          type: "'CUSTOM_AUTH'",
          value: type({ type: "'CUSTOM_AUTH'", props: type({ '[string]': 'unknown' }) }),
          scope: "'PLATFORM'",
          projectIds: 'string[]',
          'externalId?': 'string',
          'preSelectForNewProjects?': 'boolean',
        }),
      ),
    ).or(
      type({
        displayName: 'string',
        pieceName: 'string',
        'metadata?': type({ '[string]': 'unknown' }),
        'pieceVersion?': 'string',
        type: "'NO_AUTH'",
        value: type({ type: "'NO_AUTH'" }),
        scope: "'PLATFORM'",
        projectIds: 'string[]',
        'externalId?': 'string',
        'preSelectForNewProjects?': 'boolean',
      }),
    )['~standard'],
  },
  response: { '~standard': AppConnectionSchema['~standard'] },
})

export const postV1GlobalConnectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  json: {
    '~standard': type({
      displayName: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'projectIds?': 'string[]',
      'metadata?': type({ '[string]': 'unknown' }),
      'preSelectForNewProjects?': 'boolean',
    })['~standard'],
  },
})

export const deleteV1GlobalConnectionsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postV1EmbedSubdomainAllowedEmbedOriginsHandler = defineHandler({
  json: { '~standard': EmbeddingInputSchema['~standard'] },
  response: { '~standard': type({ allowedEmbedOrigins: 'string[]', '+': 'reject' })['~standard'] },
})

export const getV1AgentsConversationsHandler = defineHandler({
  query: {
    '~standard': type({
      'cursor?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
    })['~standard'],
  },
})

export const postV1AgentsConversationsHandler = defineHandler({
  json: {
    '~standard': type({ 'title?': 'string | null', 'modelName?': 'string | null' })['~standard'],
  },
})

export const getV1AgentsConversationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postV1AgentsConversationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({ 'title?': 'string | null', 'modelName?': 'string | null' })['~standard'],
  },
})

export const deleteV1AgentsConversationsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getV1AgentsConversationsIdMessagesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const postV1AgentsConversationsIdMessagesHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      content: type('string').narrow(
        (data, ctx) => [...data].length <= 51200 || ctx.mustBe('at most 51200 characters'),
      ),
      'files?': type(
        type(
          type({
            name: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
              ),
            mimeType:
              "'image/png' | 'image/jpeg' | 'image/gif' | 'image/webp' | 'text/plain' | 'text/csv' | 'text/markdown' | 'application/json' | 'application/pdf'",
            data: type('string').narrow(
              (data, ctx) =>
                [...data].length <= 13981014 || ctx.mustBe('at most 13981014 characters'),
            ),
          }),
        ).array(),
      ).and(type('unknown[] <= 10')),
    })['~standard'],
  },
})

export const postV1AgentsToolApprovalsGateIdHandler = defineHandler({
  param: { '~standard': type({ gateId: 'string' })['~standard'] },
  json: { '~standard': type({ approved: 'boolean' })['~standard'] },
})

export const postV1PlatformConfigurationsHandler = defineHandler({
  json: {
    '~standard': type({
      'isProductTelemetryEnabled?': 'boolean',
      'isInfraSetupTelemetryEnabled?': 'boolean',
      'maxBarrierSignals?': 'number.integer >= 1 & number.integer <= 10000',
      'aiSpecificModelsVisible?': 'boolean',
      'defaultChatModel?': type(
        type(type({ type: "'tier'", tierId: 'string' })).or(
          type({
            type: "'model'",
            provider: type.enumerated(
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
            ),
            providerConfigId: 'string',
            modelId: 'string',
          }),
        ),
      ).or('null'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: 'string',
      created: 'string',
      updated: 'string',
      platformId: 'string',
      isProductTelemetryEnabled: 'boolean',
      isInfraSetupTelemetryEnabled: 'boolean',
      maxBarrierSignals: 'number.integer >= 1 & number.integer <= 10000',
      aiSpecificModelsVisible: 'boolean',
      'defaultChatModel?': type(
        type(type({ type: "'tier'", tierId: 'string', '+': 'reject' })).or(
          type({
            type: "'model'",
            provider: type.enumerated(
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
            ),
            providerConfigId: 'string',
            modelId: 'string',
            '+': 'reject',
          }),
        ),
      ).or('null'),
      '+': 'reject',
    })['~standard'],
  },
})

export const getV1AiProvidersConfigsHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        id: 'string',
        name: 'string',
        provider: type.enumerated(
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
        ),
        config: type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type({
                                apiKeyHeader: 'string',
                                baseUrl: 'string',
                                models: type(
                                  type({
                                    modelId: 'string',
                                    modelName: 'string',
                                    modelType: "'image' | 'text'",
                                  }),
                                ).array(),
                                'defaultHeaders?': type({ '[string]': 'string' }),
                                'apiStyle?': "'chat' | 'responses'",
                              }),
                            ).or(
                              type({
                                accountId: 'string',
                                gatewayId: 'string',
                                models: type(
                                  type({
                                    modelId: 'string',
                                    modelName: 'string',
                                    modelType: "'image' | 'text'",
                                  }),
                                ).array(),
                                'vertexProject?': 'string',
                                'vertexRegion?': 'string',
                              }),
                            ),
                          ).or(type({ resourceName: 'string', 'apiVersion?': 'string' })),
                        ).or(
                          type({
                            project: type('string').and(/^[a-z0-9][a-z0-9-]{0,62}$/),
                            region: type('string').and(/^[a-z0-9][a-z0-9-]{0,62}$/),
                            models: type(
                              type({
                                modelId: 'string',
                                modelName: 'string',
                                modelType: "'image' | 'text'",
                              }),
                            ).array(),
                          }),
                        ),
                      ).or(
                        type({
                          region: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                        }),
                      ),
                    ).or(type({})),
                  ).or(type({})),
                ).or(type({})),
              ).or(type({})),
            ).or(type({})),
          ).or(type({})),
        ).or(type({})),
        enabledForChat: 'boolean',
        modelScope: "'all' | 'selected'",
        modelIds: 'string[]',
        projectScope: "'all' | 'selected' | 'except'",
        projectIds: 'string[]',
        status: "'active' | 'out_of_credits' | 'rejected' | 'unreachable'",
        statusReason: 'string | null',
        statusUpdated: 'string | null',
      }),
    ).array()['~standard'],
  },
})

export const getV1AiProvidersConfigsIdModelsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        id: 'string',
        name: 'string',
        type: "'image' | 'text'",
        'metadata?': type({
          'contextTokens?': 'number',
          'maxOutputTokens?': 'number',
          'releaseDate?': 'string',
          'inputCostPerMillionTokens?': 'number',
          'outputCostPerMillionTokens?': 'number',
          'cacheReadCostPerMillionTokens?': 'number',
          'cacheWriteCostPerMillionTokens?': 'number',
          'supportsToolCalling?': 'boolean',
          'supportsReasoning?': 'boolean',
          'supportsVision?': 'boolean',
          '+': 'reject',
        }),
        '+': 'reject',
      }),
    ).array()['~standard'],
  },
})

export const getV1AiProvidersConfigsIdSuggestedModelsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getV1AiProvidersModelOptionsPlatformHandler = defineHandler({
  query: { '~standard': type({ surface: "'flow' | 'agent' | 'chat'" })['~standard'] },
  response: {
    '~standard': type({
      tiers: type(
        type({
          id: 'string',
          name: 'string',
          emoji: 'string',
          'description?': 'string | null',
          isDefault: 'boolean',
          isFast: 'boolean',
          main: type({
            provider: type.enumerated(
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
            ),
            modelId: 'string',
            name: 'string',
            keyName: 'string',
            'metadata?': type({
              'contextTokens?': 'number',
              'maxOutputTokens?': 'number',
              'releaseDate?': 'string',
              'inputCostPerMillionTokens?': 'number',
              'outputCostPerMillionTokens?': 'number',
              'cacheReadCostPerMillionTokens?': 'number',
              'cacheWriteCostPerMillionTokens?': 'number',
              'supportsToolCalling?': 'boolean',
              'supportsReasoning?': 'boolean',
              'supportsVision?': 'boolean',
              '+': 'reject',
            }),
            '+': 'reject',
          }),
          fallbacks: type(
            type({
              provider: type.enumerated(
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
              ),
              modelId: 'string',
              name: 'string',
              keyName: 'string',
              'metadata?': type({
                'contextTokens?': 'number',
                'maxOutputTokens?': 'number',
                'releaseDate?': 'string',
                'inputCostPerMillionTokens?': 'number',
                'outputCostPerMillionTokens?': 'number',
                'cacheReadCostPerMillionTokens?': 'number',
                'cacheWriteCostPerMillionTokens?': 'number',
                'supportsToolCalling?': 'boolean',
                'supportsReasoning?': 'boolean',
                'supportsVision?': 'boolean',
                '+': 'reject',
              }),
              '+': 'reject',
            }),
          ).array(),
          '+': 'reject',
        }),
      ).array(),
      'credits?': type(
        type({
          providerConfigId: 'string',
          defaultTierId: 'string',
          tiers: type(
            type({
              id: 'string',
              label: 'string',
              model: type({
                provider: type.enumerated(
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
                ),
                modelId: 'string',
                name: 'string',
                keyName: 'string',
                'metadata?': type({
                  'contextTokens?': 'number',
                  'maxOutputTokens?': 'number',
                  'releaseDate?': 'string',
                  'inputCostPerMillionTokens?': 'number',
                  'outputCostPerMillionTokens?': 'number',
                  'cacheReadCostPerMillionTokens?': 'number',
                  'cacheWriteCostPerMillionTokens?': 'number',
                  'supportsToolCalling?': 'boolean',
                  'supportsReasoning?': 'boolean',
                  'supportsVision?': 'boolean',
                  '+': 'reject',
                }),
                '+': 'reject',
              }),
              '+': 'reject',
            }),
          ).array(),
          '+': 'reject',
        }),
      ).or('null'),
      keys: type(
        type({
          providerConfigId: 'string',
          provider: type.enumerated(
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
          ),
          name: 'string',
          models: type(
            type({
              id: 'string',
              name: 'string',
              type: "'image' | 'text'",
              'metadata?': type({
                'contextTokens?': 'number',
                'maxOutputTokens?': 'number',
                'releaseDate?': 'string',
                'inputCostPerMillionTokens?': 'number',
                'outputCostPerMillionTokens?': 'number',
                'cacheReadCostPerMillionTokens?': 'number',
                'cacheWriteCostPerMillionTokens?': 'number',
                'supportsToolCalling?': 'boolean',
                'supportsReasoning?': 'boolean',
                'supportsVision?': 'boolean',
                '+': 'reject',
              }),
              '+': 'reject',
            }),
          ).array(),
          '+': 'reject',
        }),
      ).array(),
      'defaultChoice?': type(
        type(type({ type: "'tier'", tierId: 'string', '+': 'reject' })).or(
          type({
            type: "'model'",
            provider: type.enumerated(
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
            ),
            providerConfigId: 'string',
            modelId: 'string',
            '+': 'reject',
          }),
        ),
      ).or('null'),
      movedTiers: type({ '[string]': 'string' }),
      specificModelsHidden: 'boolean',
      '+': 'reject',
    })['~standard'],
  },
})

export const postV1AiProvidersHandler = defineHandler({
  json: {
    '~standard': type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(
                                    type(
                                      type(
                                        type({
                                          displayName: type('string').narrow(
                                            (data, ctx) =>
                                              [...data].length >= 1 ||
                                              ctx.mustBe('at least 1 character'),
                                          ),
                                          provider: "'openai'",
                                          config: type({}),
                                          auth: type({ apiKey: 'string', '+': 'reject' }),
                                        }),
                                      ).or(
                                        type({
                                          displayName: type('string').narrow(
                                            (data, ctx) =>
                                              [...data].length >= 1 ||
                                              ctx.mustBe('at least 1 character'),
                                          ),
                                          provider: "'openrouter'",
                                          config: type({}),
                                          auth: type({ apiKey: 'string', '+': 'reject' }),
                                        }),
                                      ),
                                    ).or(
                                      type({
                                        displayName: type('string').narrow(
                                          (data, ctx) =>
                                            [...data].length >= 1 ||
                                            ctx.mustBe('at least 1 character'),
                                        ),
                                        provider: "'anthropic'",
                                        config: type({}),
                                        auth: type({ apiKey: 'string', '+': 'reject' }),
                                      }),
                                    ),
                                  ).or(
                                    type({
                                      displayName: type('string').narrow(
                                        (data, ctx) =>
                                          [...data].length >= 1 ||
                                          ctx.mustBe('at least 1 character'),
                                      ),
                                      provider: "'azure'",
                                      config: type({
                                        resourceName: 'string',
                                        'apiVersion?': 'string',
                                      }),
                                      auth: type({ apiKey: 'string', '+': 'reject' }),
                                    }),
                                  ),
                                ).or(
                                  type({
                                    displayName: type('string').narrow(
                                      (data, ctx) =>
                                        [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                    ),
                                    provider: "'google'",
                                    config: type({}),
                                    auth: type({ apiKey: 'string', '+': 'reject' }),
                                  }),
                                ),
                              ).or(
                                type({
                                  displayName: type('string').narrow(
                                    (data, ctx) =>
                                      [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                  ),
                                  provider: "'cloudflare-gateway'",
                                  config: type({
                                    accountId: 'string',
                                    gatewayId: 'string',
                                    models: type(
                                      type({
                                        modelId: 'string',
                                        modelName: 'string',
                                        modelType: "'image' | 'text'",
                                      }),
                                    ).array(),
                                    'vertexProject?': 'string',
                                    'vertexRegion?': 'string',
                                  }),
                                  auth: type({ apiKey: 'string', '+': 'reject' }),
                                }),
                              ),
                            ).or(
                              type({
                                displayName: type('string').narrow(
                                  (data, ctx) =>
                                    [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                                ),
                                provider: "'custom'",
                                config: type({
                                  apiKeyHeader: 'string',
                                  baseUrl: 'string',
                                  models: type(
                                    type({
                                      modelId: 'string',
                                      modelName: 'string',
                                      modelType: "'image' | 'text'",
                                    }),
                                  ).array(),
                                  'defaultHeaders?': type({ '[string]': 'string' }),
                                  'apiStyle?': "'chat' | 'responses'",
                                }),
                                auth: type({ apiKey: 'string', '+': 'reject' }),
                              }),
                            ),
                          ).or(
                            type({
                              displayName: type('string').narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              ),
                              provider: "'activepieces'",
                              config: type({}),
                              auth: type({ apiKey: 'string', apiKeyHash: 'string', '+': 'reject' }),
                            }),
                          ),
                        ).or(
                          type({
                            displayName: type('string').narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            ),
                            provider: "'bedrock'",
                            config: type({
                              region: type('string').narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              ),
                            }),
                            auth: type({
                              accessKeyId: type('string').narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              ),
                              secretAccessKey: type('string').narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              ),
                              'sessionToken?': 'string',
                              '+': 'reject',
                            }),
                          }),
                        ),
                      ).or(
                        type({
                          displayName: type('string').narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          ),
                          provider: "'vertex'",
                          config: type({
                            project: type('string').and(/^[a-z0-9][a-z0-9-]{0,62}$/),
                            region: type('string').and(/^[a-z0-9][a-z0-9-]{0,62}$/),
                            models: type(
                              type({
                                modelId: 'string',
                                modelName: 'string',
                                modelType: "'image' | 'text'",
                              }),
                            ).array(),
                          }),
                          auth: type({
                            serviceAccountJson: type('string').narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            ),
                            '+': 'reject',
                          }),
                        }),
                      ),
                    ).or(
                      type({
                        displayName: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        provider: "'mistral'",
                        config: type({}),
                        auth: type({ apiKey: 'string', '+': 'reject' }),
                      }),
                    ),
                  ).or(
                    type({
                      displayName: type('string').narrow(
                        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                      ),
                      provider: "'xai'",
                      config: type({}),
                      auth: type({ apiKey: 'string', '+': 'reject' }),
                    }),
                  ),
                ).or(
                  type({
                    displayName: type('string').narrow(
                      (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                    ),
                    provider: "'deepseek'",
                    config: type({}),
                    auth: type({ apiKey: 'string', '+': 'reject' }),
                  }),
                ),
              ).or(
                type({
                  displayName: type('string').narrow(
                    (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                  ),
                  provider: "'zai'",
                  config: type({}),
                  auth: type({ apiKey: 'string', '+': 'reject' }),
                }),
              ),
            ).or(
              type({
                displayName: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
                provider: "'qwen'",
                config: type({}),
                auth: type({ apiKey: 'string', '+': 'reject' }),
              }),
            ),
          ).or(
            type({
              displayName: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              provider: "'minimax'",
              config: type({}),
              auth: type({ apiKey: 'string', '+': 'reject' }),
            }),
          ),
        ).or(
          type({
            displayName: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            provider: "'moonshot'",
            config: type({}),
            auth: type({ apiKey: 'string', '+': 'reject' }),
          }),
        ),
      ).or(
        type({
          displayName: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          provider: "'meta'",
          config: type({}),
          auth: type({ apiKey: 'string', '+': 'reject' }),
        }),
      ),
    ).or(
      type({
        displayName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        provider: "'nvidia'",
        config: type({}),
        auth: type({ apiKey: 'string', '+': 'reject' }),
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      id: 'string',
      name: 'string',
      provider: type.enumerated(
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
      ),
      config: type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type({
                              apiKeyHeader: 'string',
                              baseUrl: 'string',
                              models: type(
                                type({
                                  modelId: 'string',
                                  modelName: 'string',
                                  modelType: "'image' | 'text'",
                                }),
                              ).array(),
                              'defaultHeaders?': type({ '[string]': 'string' }),
                              'apiStyle?': "'chat' | 'responses'",
                            }),
                          ).or(
                            type({
                              accountId: 'string',
                              gatewayId: 'string',
                              models: type(
                                type({
                                  modelId: 'string',
                                  modelName: 'string',
                                  modelType: "'image' | 'text'",
                                }),
                              ).array(),
                              'vertexProject?': 'string',
                              'vertexRegion?': 'string',
                            }),
                          ),
                        ).or(type({ resourceName: 'string', 'apiVersion?': 'string' })),
                      ).or(
                        type({
                          project: type('string').and(/^[a-z0-9][a-z0-9-]{0,62}$/),
                          region: type('string').and(/^[a-z0-9][a-z0-9-]{0,62}$/),
                          models: type(
                            type({
                              modelId: 'string',
                              modelName: 'string',
                              modelType: "'image' | 'text'",
                            }),
                          ).array(),
                        }),
                      ),
                    ).or(
                      type({
                        region: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ),
                  ).or(type({})),
                ).or(type({})),
              ).or(type({})),
            ).or(type({})),
          ).or(type({})),
        ).or(type({})),
      ).or(type({})),
      enabledForChat: 'boolean',
      modelScope: "'all' | 'selected'",
      modelIds: 'string[]',
      projectScope: "'all' | 'selected' | 'except'",
      projectIds: 'string[]',
      status: "'active' | 'out_of_credits' | 'rejected' | 'unreachable'",
      statusReason: 'string | null',
      statusUpdated: 'string | null',
    })['~standard'],
  },
})

export const postV1AiProvidersIdRecheckHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: {
    '~standard': type({
      status: "'active' | 'out_of_credits' | 'rejected' | 'unreachable'",
      '+': 'reject',
    })['~standard'],
  },
})

export const postV1AiProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      displayName: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'config?': type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type({
                              apiKeyHeader: 'string',
                              baseUrl: 'string',
                              models: type(
                                type({
                                  modelId: 'string',
                                  modelName: 'string',
                                  modelType: "'image' | 'text'",
                                }),
                              ).array(),
                              'defaultHeaders?': type({ '[string]': 'string' }),
                              'apiStyle?': "'chat' | 'responses'",
                            }),
                          ).or(
                            type({
                              accountId: 'string',
                              gatewayId: 'string',
                              models: type(
                                type({
                                  modelId: 'string',
                                  modelName: 'string',
                                  modelType: "'image' | 'text'",
                                }),
                              ).array(),
                              'vertexProject?': 'string',
                              'vertexRegion?': 'string',
                            }),
                          ),
                        ).or(type({ resourceName: 'string', 'apiVersion?': 'string' })),
                      ).or(
                        type({
                          project: type('string').and(/^[a-z0-9][a-z0-9-]{0,62}$/),
                          region: type('string').and(/^[a-z0-9][a-z0-9-]{0,62}$/),
                          models: type(
                            type({
                              modelId: 'string',
                              modelName: 'string',
                              modelType: "'image' | 'text'",
                            }),
                          ).array(),
                        }),
                      ),
                    ).or(
                      type({
                        region: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ),
                  ).or(type({})),
                ).or(type({})),
              ).or(type({})),
            ).or(type({})),
          ).or(type({})),
        ).or(type({})),
      ).or(type({})),
      'auth?': type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(type({ apiKey: 'string', '+': 'reject' })).or(
                          type({ apiKey: 'string', '+': 'reject' }),
                        ),
                      ).or(type({ apiKey: 'string', '+': 'reject' })),
                    ).or(type({ apiKey: 'string', '+': 'reject' })),
                  ).or(type({ apiKey: 'string', '+': 'reject' })),
                ).or(type({ apiKey: 'string', '+': 'reject' })),
              ).or(type({ apiKey: 'string', '+': 'reject' })),
            ).or(type({ apiKey: 'string', apiKeyHash: 'string', '+': 'reject' })),
          ).or(
            type({
              accessKeyId: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              secretAccessKey: type('string').narrow(
                (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
              ),
              'sessionToken?': 'string',
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            serviceAccountJson: type('string').narrow(
              (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
            ),
            '+': 'reject',
          }),
        ),
      ).or(type({ apiKey: 'string', '+': 'reject' })),
      'enabledForChat?': 'boolean',
      'modelScope?': "'all' | 'selected'",
      'modelIds?': 'string[]',
      'projectScope?': "'all' | 'selected' | 'except'",
      'projectIds?': 'string[]',
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: 'string',
      name: 'string',
      provider: type.enumerated(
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
      ),
      config: type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type({
                              apiKeyHeader: 'string',
                              baseUrl: 'string',
                              models: type(
                                type({
                                  modelId: 'string',
                                  modelName: 'string',
                                  modelType: "'image' | 'text'",
                                }),
                              ).array(),
                              'defaultHeaders?': type({ '[string]': 'string' }),
                              'apiStyle?': "'chat' | 'responses'",
                            }),
                          ).or(
                            type({
                              accountId: 'string',
                              gatewayId: 'string',
                              models: type(
                                type({
                                  modelId: 'string',
                                  modelName: 'string',
                                  modelType: "'image' | 'text'",
                                }),
                              ).array(),
                              'vertexProject?': 'string',
                              'vertexRegion?': 'string',
                            }),
                          ),
                        ).or(type({ resourceName: 'string', 'apiVersion?': 'string' })),
                      ).or(
                        type({
                          project: type('string').and(/^[a-z0-9][a-z0-9-]{0,62}$/),
                          region: type('string').and(/^[a-z0-9][a-z0-9-]{0,62}$/),
                          models: type(
                            type({
                              modelId: 'string',
                              modelName: 'string',
                              modelType: "'image' | 'text'",
                            }),
                          ).array(),
                        }),
                      ),
                    ).or(
                      type({
                        region: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                      }),
                    ),
                  ).or(type({})),
                ).or(type({})),
              ).or(type({})),
            ).or(type({})),
          ).or(type({})),
        ).or(type({})),
      ).or(type({})),
      enabledForChat: 'boolean',
      modelScope: "'all' | 'selected'",
      modelIds: 'string[]',
      projectScope: "'all' | 'selected' | 'except'",
      projectIds: 'string[]',
      status: "'active' | 'out_of_credits' | 'rejected' | 'unreachable'",
      statusReason: 'string | null',
      statusUpdated: 'string | null',
    })['~standard'],
  },
})

export const deleteV1AiProvidersIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getV1PlatformModelTiersAdminHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        id: 'string',
        created: 'string',
        updated: 'string',
        platformId: type('string').and(/^[0-9a-zA-Z]{21}$/),
        name: 'string',
        emoji: 'string',
        'description?': 'string | null',
        position: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
        entries: type(
          type({
            configId: type('string').and(/^[0-9a-zA-Z]{21}$/),
            modelId: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
            '+': 'reject',
          }),
        ).array(),
        isDefault: 'boolean',
        isFast: 'boolean',
        'thinkingBudget?':
          'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
        'deleted?': 'string | null',
        'replacedBy?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).or('null'),
        '+': 'reject',
      }),
    ).array()['~standard'],
  },
})

export const postV1PlatformModelTiersHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      emoji: type('string')
        .and(/^(\p{Extended_Pictographic}|\p{Regional_Indicator})/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters')),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'),
        ),
      ).or('null'),
      entries: type(
        type(
          type({
            configId: type('string').and(/^[0-9a-zA-Z]{21}$/),
            modelId: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
          }),
        ).array(),
      ).and(type('1 <= unknown[] <= 5')),
      'thinkingBudget?': 'number.integer >= -9007199254740991 & number.integer <= 64000 | null',
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: 'string',
      created: 'string',
      updated: 'string',
      platformId: type('string').and(/^[0-9a-zA-Z]{21}$/),
      name: 'string',
      emoji: 'string',
      'description?': 'string | null',
      position: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
      entries: type(
        type({
          configId: type('string').and(/^[0-9a-zA-Z]{21}$/),
          modelId: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
          '+': 'reject',
        }),
      ).array(),
      isDefault: 'boolean',
      isFast: 'boolean',
      'thinkingBudget?':
        'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
      'deleted?': 'string | null',
      'replacedBy?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).or('null'),
      '+': 'reject',
    })['~standard'],
  },
})

export const postV1PlatformModelTiersReorderHandler = defineHandler({
  json: {
    '~standard': type({
      tierIds: type(type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array()).and(
        type('unknown[] >= 1'),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        id: 'string',
        created: 'string',
        updated: 'string',
        platformId: type('string').and(/^[0-9a-zA-Z]{21}$/),
        name: 'string',
        emoji: 'string',
        'description?': 'string | null',
        position: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
        entries: type(
          type({
            configId: type('string').and(/^[0-9a-zA-Z]{21}$/),
            modelId: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
            '+': 'reject',
          }),
        ).array(),
        isDefault: 'boolean',
        isFast: 'boolean',
        'thinkingBudget?':
          'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
        'deleted?': 'string | null',
        'replacedBy?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).or('null'),
        '+': 'reject',
      }),
    ).array()['~standard'],
  },
})

export const postV1PlatformModelTiersIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
      'emoji?': type('string')
        .and(/^(\p{Extended_Pictographic}|\p{Regional_Indicator})/u)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters')),
      'description?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 120 || ctx.mustBe('at most 120 characters'),
        ),
      ).or('null'),
      'entries?': type(
        type(
          type({
            configId: type('string').and(/^[0-9a-zA-Z]{21}$/),
            modelId: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
          }),
        ).array(),
      ).and(type('1 <= unknown[] <= 5')),
      'thinkingBudget?': 'number.integer >= -9007199254740991 & number.integer <= 64000 | null',
      'isDefault?': 'true',
      'isFast?': 'true',
    })['~standard'],
  },
  response: {
    '~standard': type({
      id: 'string',
      created: 'string',
      updated: 'string',
      platformId: type('string').and(/^[0-9a-zA-Z]{21}$/),
      name: 'string',
      emoji: 'string',
      'description?': 'string | null',
      position: 'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
      entries: type(
        type({
          configId: type('string').and(/^[0-9a-zA-Z]{21}$/),
          modelId: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
          '+': 'reject',
        }),
      ).array(),
      isDefault: 'boolean',
      isFast: 'boolean',
      'thinkingBudget?':
        'number.integer >= -9007199254740991 & number.integer <= 9007199254740991 | null',
      'deleted?': 'string | null',
      'replacedBy?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).or('null'),
      '+': 'reject',
    })['~standard'],
  },
})

export const deleteV1PlatformModelTiersIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'] },
  query: {
    '~standard': type({ 'replacedBy?': type('string').and(/^[0-9a-zA-Z]{21}$/) })['~standard'],
  },
})

export const getV1AiToolsHandler = defineHandler({
  response: {
    '~standard': type(
      type({
        id: 'string',
        capability: "'WEB_SEARCH' | 'WEB_SCRAPING' | 'IMAGE_GENERATION' | 'EMBEDDINGS'",
        provider: "'tavily' | 'firecrawl' | 'apify' | 'fal' | 'ai_provider'",
        config: type(type({ '[string]': 'unknown' })).or('null'),
        enabled: 'boolean',
        hasApiKey: 'boolean',
        '+': 'reject',
      }),
    ).array()['~standard'],
  },
})

export const postV1AiToolsHandler = defineHandler({
  json: {
    '~standard': type({
      capability: "'WEB_SEARCH' | 'WEB_SCRAPING' | 'IMAGE_GENERATION' | 'EMBEDDINGS'",
      provider: "'tavily' | 'firecrawl' | 'apify' | 'fal' | 'ai_provider'",
      'auth?': type({
        apiKey: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
      'config?': type({ '[string]': 'unknown' }),
      'enabled?': 'boolean',
    })['~standard'],
  },
})

export const postV1AiToolsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'provider?': "'tavily' | 'firecrawl' | 'apify' | 'fal' | 'ai_provider'",
      'auth?': type({
        apiKey: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
      'config?': type({ '[string]': 'unknown' }),
      'enabled?': 'boolean',
    })['~standard'],
  },
})

export const deleteV1AiToolsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getV1AiUsageOverviewHandler = defineHandler({
  query: {
    '~standard': type({
      period: "'1h' | '6h' | '12h' | '24h' | '7d' | '30d' | '90d' | 'this-month' | 'last-month'",
      scope: "'all' | 'production' | 'testing'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      history: type({
        trackingSince: 'string | null',
        hasAnyUsage: 'boolean',
        coveredDays: 'number',
        periodDays: 'number',
        currentCoverage: 'number',
        comparable: 'boolean',
        '+': 'reject',
      }),
      ranges: type({
        current: type({ start: 'string', end: 'string', '+': 'reject' }),
        previous: type({ start: 'string', end: 'string', '+': 'reject' }),
        '+': 'reject',
      }),
      totals: type({
        spendUsd: 'number',
        previousSpendUsd: 'number',
        calls: 'number',
        previousCalls: 'number',
        tokens: 'number',
        previousTokens: 'number',
        cacheShare: 'number',
        managedCredits: 'number',
        '+': 'reject',
      }),
      series: type(
        type({
          label: 'string',
          spendUsd: 'number | null',
          calls: 'number | null',
          tokens: 'number | null',
          previousSpendUsd: 'number | null',
          previousCalls: 'number | null',
          previousTokens: 'number | null',
          '+': 'reject',
        }),
      ).array(),
      bySource: type(
        type({
          source: "'flow-steps' | 'agent-steps' | 'agents' | 'chat' | 'knowledge-base'",
          spendUsd: 'number',
          '+': 'reject',
        }),
      ).array(),
      top: type({
        '[string]': type(
          type({
            dimension: "'project' | 'flow' | 'agent' | 'user' | 'key' | 'model'",
            id: 'string',
            name: 'string | null',
            'parent?': 'string',
            'provider?': type.enumerated(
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
            ),
            'flowCount?': 'number',
            'agentCount?': 'number',
            spendUsd: 'number',
            previousSpendUsd: 'number',
            calls: 'number',
            tokens: 'number',
            comparable: 'boolean',
            'sharedUsd?': 'number',
            'inputPrice?': 'number',
            'outputPrice?': 'number',
            '+': 'reject',
          }),
        ).array(),
      }).narrow((data) =>
        Object.keys(data).every((key) =>
          ['project', 'flow', 'agent', 'user', 'key', 'model'].includes(key),
        ),
      ),
      '+': 'reject',
    })['~standard'],
  },
})

export const getV1AiUsageItemsHandler = defineHandler({
  query: {
    '~standard': type({
      period: "'1h' | '6h' | '12h' | '24h' | '7d' | '30d' | '90d' | 'this-month' | 'last-month'",
      scope: "'all' | 'production' | 'testing'",
      dimension: "'project' | 'flow' | 'agent' | 'user' | 'key' | 'model'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      history: type({
        trackingSince: 'string | null',
        hasAnyUsage: 'boolean',
        coveredDays: 'number',
        periodDays: 'number',
        currentCoverage: 'number',
        comparable: 'boolean',
        '+': 'reject',
      }),
      ranges: type({
        current: type({ start: 'string', end: 'string', '+': 'reject' }),
        previous: type({ start: 'string', end: 'string', '+': 'reject' }),
        '+': 'reject',
      }),
      items: type(
        type({
          dimension: "'project' | 'flow' | 'agent' | 'user' | 'key' | 'model'",
          id: 'string',
          name: 'string | null',
          'parent?': 'string',
          'provider?': type.enumerated(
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
          ),
          'flowCount?': 'number',
          'agentCount?': 'number',
          spendUsd: 'number',
          previousSpendUsd: 'number',
          calls: 'number',
          tokens: 'number',
          comparable: 'boolean',
          'sharedUsd?': 'number',
          'inputPrice?': 'number',
          'outputPrice?': 'number',
          '+': 'reject',
        }),
      ).array(),
      count: 'number',
      itemsSpendUsd: 'number',
      totalSpendUsd: 'number',
      truncated: 'boolean',
      '+': 'reject',
    })['~standard'],
  },
})

export const getV1AiUsageItemsDimensionIdHandler = defineHandler({
  param: {
    '~standard': type({
      dimension: "'project' | 'flow' | 'agent' | 'user' | 'key' | 'model'",
      id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      period: "'1h' | '6h' | '12h' | '24h' | '7d' | '30d' | '90d' | 'this-month' | 'last-month'",
      scope: "'all' | 'production' | 'testing'",
    })['~standard'],
  },
  response: {
    '~standard': type({
      history: type({
        trackingSince: 'string | null',
        hasAnyUsage: 'boolean',
        coveredDays: 'number',
        periodDays: 'number',
        currentCoverage: 'number',
        comparable: 'boolean',
        '+': 'reject',
      }),
      ranges: type({
        current: type({ start: 'string', end: 'string', '+': 'reject' }),
        previous: type({ start: 'string', end: 'string', '+': 'reject' }),
        '+': 'reject',
      }),
      item: type({
        dimension: "'project' | 'flow' | 'agent' | 'user' | 'key' | 'model'",
        id: 'string',
        name: 'string | null',
        'parent?': 'string',
        'provider?': type.enumerated(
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
        ),
        'flowCount?': 'number',
        'agentCount?': 'number',
        spendUsd: 'number',
        previousSpendUsd: 'number',
        calls: 'number',
        tokens: 'number',
        comparable: 'boolean',
        'sharedUsd?': 'number',
        'inputPrice?': 'number',
        'outputPrice?': 'number',
        '+': 'reject',
      }),
      series: type(
        type({
          label: 'string',
          spendUsd: 'number | null',
          calls: 'number | null',
          tokens: 'number | null',
          previousSpendUsd: 'number | null',
          previousCalls: 'number | null',
          previousTokens: 'number | null',
          '+': 'reject',
        }),
      ).array(),
      related: type({
        '[string]': type(
          type({
            dimension: "'project' | 'flow' | 'agent' | 'user' | 'key' | 'model'",
            id: 'string',
            name: 'string | null',
            'parent?': 'string',
            'provider?': type.enumerated(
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
            ),
            'flowCount?': 'number',
            'agentCount?': 'number',
            spendUsd: 'number',
            previousSpendUsd: 'number',
            calls: 'number',
            tokens: 'number',
            comparable: 'boolean',
            'sharedUsd?': 'number',
            'inputPrice?': 'number',
            'outputPrice?': 'number',
            '+': 'reject',
          }),
        ).array(),
      }).narrow((data) =>
        Object.keys(data).every((key) =>
          ['project', 'flow', 'agent', 'user', 'key', 'model'].includes(key),
        ),
      ),
      'bySource?': type(
        type({
          source: "'flow-steps' | 'agent-steps' | 'agents' | 'chat' | 'knowledge-base'",
          spendUsd: 'number',
          '+': 'reject',
        }),
      ).array(),
      'runs?': 'number',
      'reportedUsd?': 'number',
      'estimatedUsd?': 'number',
      '+': 'reject',
    })['~standard'],
  },
})
