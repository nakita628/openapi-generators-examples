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

export type UserSchema = typeof UserSchema.infer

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

export type AppConnectionSchema = typeof AppConnectionSchema.infer

export const GlobalConnectionSchema = AppConnectionSchema

export type GlobalConnectionSchema = typeof GlobalConnectionSchema.infer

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

export type FlowCreatedInputSchema = typeof FlowCreatedInputSchema.infer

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

export type FlowUpdatedInputSchema = typeof FlowUpdatedInputSchema.infer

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

export type FlowDeletedInputSchema = typeof FlowDeletedInputSchema.infer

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

export type FlowPublishedInputSchema = typeof FlowPublishedInputSchema.infer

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

export type FlowActivatedInputSchema = typeof FlowActivatedInputSchema.infer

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

export type FlowDeactivatedInputSchema = typeof FlowDeactivatedInputSchema.infer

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

export type ConnectionUpsertedInputSchema = typeof ConnectionUpsertedInputSchema.infer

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

export type ConnectionDeletedInputSchema = typeof ConnectionDeletedInputSchema.infer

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

export type FolderCreatedInputSchema = typeof FolderCreatedInputSchema.infer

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

export type FolderUpdatedInputSchema = typeof FolderUpdatedInputSchema.infer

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

export type FolderDeletedInputSchema = typeof FolderDeletedInputSchema.infer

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

export type FlowRunStartedInputSchema = typeof FlowRunStartedInputSchema.infer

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

export type FlowRunFinishedInputSchema = typeof FlowRunFinishedInputSchema.infer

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

export type FlowRunRetriedInputSchema = typeof FlowRunRetriedInputSchema.infer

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

export type AgentActionExecutedInputSchema = typeof AgentActionExecutedInputSchema.infer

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

export type UserSignedUpInputSchema = typeof UserSignedUpInputSchema.infer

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

export type UserSignedInInputSchema = typeof UserSignedInInputSchema.infer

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

export type UserPasswordResetInputSchema = typeof UserPasswordResetInputSchema.infer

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

export type UserInvitationSentInputSchema = typeof UserInvitationSentInputSchema.infer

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

export type UserInvitationAcceptedInputSchema = typeof UserInvitationAcceptedInputSchema.infer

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

export type UserInvitationDeletedInputSchema = typeof UserInvitationDeletedInputSchema.infer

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

export type UserEmailVerifiedInputSchema = typeof UserEmailVerifiedInputSchema.infer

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

export type SigningKeyCreatedInputSchema = typeof SigningKeyCreatedInputSchema.infer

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

export type ProjectRoleCreatedInputSchema = typeof ProjectRoleCreatedInputSchema.infer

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

export type ProjectReleaseCreatedInputSchema = typeof ProjectReleaseCreatedInputSchema.infer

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

export type TemplateInputSchema = typeof TemplateInputSchema.infer

export const FolderInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  projectId: 'string',
  displayName: 'string',
  displayOrder: 'number',
})

export type FolderInputSchema = typeof FolderInputSchema.infer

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

export type UserInputSchema = typeof UserInputSchema.infer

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

export type UserInvitationInputSchema = typeof UserInvitationInputSchema.infer

export const ProjectMemberInputSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  platformId: type('string').and(/^[0-9a-zA-Z]{21}$/),
  userId: type('string').and(/^[0-9a-zA-Z]{21}$/),
  projectId: 'string',
  projectRoleId: type('string').and(/^[0-9a-zA-Z]{21}$/),
})

export type ProjectMemberInputSchema = typeof ProjectMemberInputSchema.infer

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

export type ProjectInputSchema = typeof ProjectInputSchema.infer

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

export type FlowInputSchema = typeof FlowInputSchema.infer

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

export type FlowRunInputSchema = typeof FlowRunInputSchema.infer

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

export type AppConnectionInputSchema = typeof AppConnectionInputSchema.infer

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

export type PieceInputSchema = typeof PieceInputSchema.infer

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

export type GitRepoInputSchema = typeof GitRepoInputSchema.infer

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

export type ProjectReleaseInputSchema = typeof ProjectReleaseInputSchema.infer

export const EmbeddingInputSchema = type({
  allowedEmbedOrigins: type(
    type(
      type('string.url').narrow(
        (data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'),
      ),
    ).array(),
  ).and(type('1 <= unknown[] <= 50')),
})

export type EmbeddingInputSchema = typeof EmbeddingInputSchema.infer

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

export type FlowCreatedSchema = typeof FlowCreatedSchema.infer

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

export type FlowUpdatedSchema = typeof FlowUpdatedSchema.infer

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

export type FlowDeletedSchema = typeof FlowDeletedSchema.infer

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

export type FlowPublishedSchema = typeof FlowPublishedSchema.infer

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

export type FlowActivatedSchema = typeof FlowActivatedSchema.infer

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

export type FlowDeactivatedSchema = typeof FlowDeactivatedSchema.infer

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

export type ConnectionUpsertedSchema = typeof ConnectionUpsertedSchema.infer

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

export type ConnectionDeletedSchema = typeof ConnectionDeletedSchema.infer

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

export type FolderCreatedSchema = typeof FolderCreatedSchema.infer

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

export type FolderUpdatedSchema = typeof FolderUpdatedSchema.infer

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

export type FolderDeletedSchema = typeof FolderDeletedSchema.infer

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

export type FlowRunStartedSchema = typeof FlowRunStartedSchema.infer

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

export type FlowRunFinishedSchema = typeof FlowRunFinishedSchema.infer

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

export type FlowRunRetriedSchema = typeof FlowRunRetriedSchema.infer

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

export type UserSignedUpSchema = typeof UserSignedUpSchema.infer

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

export type UserSignedInSchema = typeof UserSignedInSchema.infer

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

export type UserPasswordResetSchema = typeof UserPasswordResetSchema.infer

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

export type UserInvitationSentSchema = typeof UserInvitationSentSchema.infer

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

export type UserInvitationAcceptedSchema = typeof UserInvitationAcceptedSchema.infer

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

export type UserInvitationDeletedSchema = typeof UserInvitationDeletedSchema.infer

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

export type UserEmailVerifiedSchema = typeof UserEmailVerifiedSchema.infer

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

export type SigningKeyCreatedSchema = typeof SigningKeyCreatedSchema.infer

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

export type ProjectRoleCreatedSchema = typeof ProjectRoleCreatedSchema.infer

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

export type ProjectReleaseCreatedSchema = typeof ProjectReleaseCreatedSchema.infer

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

export type TemplateSchema = typeof TemplateSchema.infer

export const FolderSchema = type({
  id: 'string',
  created: 'string',
  updated: 'string',
  projectId: 'string',
  displayName: 'string',
  displayOrder: 'number',
  '+': 'reject',
})

export type FolderSchema = typeof FolderSchema.infer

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

export type UserInvitationSchema = typeof UserInvitationSchema.infer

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

export type ProjectMemberSchema = typeof ProjectMemberSchema.infer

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

export type ProjectSchema = typeof ProjectSchema.infer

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

export type FlowSchema = typeof FlowSchema.infer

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

export type FlowRunSchema = typeof FlowRunSchema.infer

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

export type PieceSchema = typeof PieceSchema.infer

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

export type GitRepoSchema = typeof GitRepoSchema.infer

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

export type ProjectReleaseSchema = typeof ProjectReleaseSchema.infer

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

export type EmbeddingSchema = typeof EmbeddingSchema.infer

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

export type VariableInputSchema = typeof VariableInputSchema.infer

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

export type VariableSchema = typeof VariableSchema.infer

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

export type AuditLogRetentionUpdatedInputSchema = typeof AuditLogRetentionUpdatedInputSchema.infer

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

export type AuditLogRetentionUpdatedSchema = typeof AuditLogRetentionUpdatedSchema.infer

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

export type AuthenticationEmailEnabledInputSchema =
  typeof AuthenticationEmailEnabledInputSchema.infer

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

export type AuthenticationEmailEnabledSchema = typeof AuthenticationEmailEnabledSchema.infer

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

export type AuthenticationEmailDisabledInputSchema =
  typeof AuthenticationEmailDisabledInputSchema.infer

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

export type AuthenticationEmailDisabledSchema = typeof AuthenticationEmailDisabledSchema.infer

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

export type AuthenticationGoogleEnabledInputSchema =
  typeof AuthenticationGoogleEnabledInputSchema.infer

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

export type AuthenticationGoogleEnabledSchema = typeof AuthenticationGoogleEnabledSchema.infer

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

export type AuthenticationGoogleDisabledInputSchema =
  typeof AuthenticationGoogleDisabledInputSchema.infer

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

export type AuthenticationGoogleDisabledSchema = typeof AuthenticationGoogleDisabledSchema.infer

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

export type AuthenticationAllowedDomainAddedInputSchema =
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

export type AuthenticationAllowedDomainAddedSchema =
  typeof AuthenticationAllowedDomainAddedSchema.infer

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

export type AuthenticationAllowedDomainRemovedInputSchema =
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

export type AuthenticationAllowedDomainRemovedSchema =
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

export type AuthenticationAllowedDomainEnforcementEnabledInputSchema =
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

export type AuthenticationAllowedDomainEnforcementEnabledSchema =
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

export type AuthenticationAllowedDomainEnforcementDisabledInputSchema =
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

export type AuthenticationAllowedDomainEnforcementDisabledSchema =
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

export type SsoDomainAddedInputSchema = typeof SsoDomainAddedInputSchema.infer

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

export type SsoDomainAddedSchema = typeof SsoDomainAddedSchema.infer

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

export type SsoDomainVerifiedInputSchema = typeof SsoDomainVerifiedInputSchema.infer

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

export type SsoDomainVerifiedSchema = typeof SsoDomainVerifiedSchema.infer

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

export type SsoDomainVerificationCancelledInputSchema =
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

export type SsoDomainVerificationCancelledSchema = typeof SsoDomainVerificationCancelledSchema.infer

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

export type SsoDomainRemovedInputSchema = typeof SsoDomainRemovedInputSchema.infer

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

export type SsoDomainRemovedSchema = typeof SsoDomainRemovedSchema.infer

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

export type SsoDomainExpiredInputSchema = typeof SsoDomainExpiredInputSchema.infer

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

export type SsoDomainExpiredSchema = typeof SsoDomainExpiredSchema.infer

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

export type SsoSamlConnectedInputSchema = typeof SsoSamlConnectedInputSchema.infer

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

export type SsoSamlConnectedSchema = typeof SsoSamlConnectedSchema.infer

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

export type SsoSamlReplacedInputSchema = typeof SsoSamlReplacedInputSchema.infer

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

export type SsoSamlReplacedSchema = typeof SsoSamlReplacedSchema.infer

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

export type SsoSamlDisabledInputSchema = typeof SsoSamlDisabledInputSchema.infer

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

export type SsoSamlDisabledSchema = typeof SsoSamlDisabledSchema.infer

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

export type SsoSamlEnabledSchema = typeof SsoSamlEnabledSchema.infer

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

export type SsoSamlRemovedSchema = typeof SsoSamlRemovedSchema.infer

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

export type AgentActionExecutedSchema = typeof AgentActionExecutedSchema.infer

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

export type FlowApprovalRequestedInputSchema = typeof FlowApprovalRequestedInputSchema.infer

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

export type FlowApprovalRequestedSchema = typeof FlowApprovalRequestedSchema.infer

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

export type FlowApprovalGrantedInputSchema = typeof FlowApprovalGrantedInputSchema.infer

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

export type FlowApprovalGrantedSchema = typeof FlowApprovalGrantedSchema.infer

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

export type FlowApprovalRejectedInputSchema = typeof FlowApprovalRejectedInputSchema.infer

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

export type FlowApprovalRejectedSchema = typeof FlowApprovalRejectedSchema.infer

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

export type FlowApprovalWithdrawnInputSchema = typeof FlowApprovalWithdrawnInputSchema.infer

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

export type FlowApprovalWithdrawnSchema = typeof FlowApprovalWithdrawnSchema.infer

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

export type FlowPiecesUpgradedInputSchema = typeof FlowPiecesUpgradedInputSchema.infer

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

export type FlowPiecesUpgradedSchema = typeof FlowPiecesUpgradedSchema.infer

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

export type FlowPiecesRevertedInputSchema = typeof FlowPiecesRevertedInputSchema.infer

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

export type FlowPiecesRevertedSchema = typeof FlowPiecesRevertedSchema.infer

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

export type FlowRunResumedInputSchema = typeof FlowRunResumedInputSchema.infer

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

export type FlowRunResumedSchema = typeof FlowRunResumedSchema.infer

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

export type AgentCreatedInputSchema = typeof AgentCreatedInputSchema.infer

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

export type AgentCreatedSchema = typeof AgentCreatedSchema.infer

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

export type AgentUpdatedInputSchema = typeof AgentUpdatedInputSchema.infer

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

export type AgentUpdatedSchema = typeof AgentUpdatedSchema.infer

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

export type AgentDeletedInputSchema = typeof AgentDeletedInputSchema.infer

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

export type AgentDeletedSchema = typeof AgentDeletedSchema.infer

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

export type AgentPublishedInputSchema = typeof AgentPublishedInputSchema.infer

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

export type AgentPublishedSchema = typeof AgentPublishedSchema.infer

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

export type AgentUnpublishedInputSchema = typeof AgentUnpublishedInputSchema.infer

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

export type AgentUnpublishedSchema = typeof AgentUnpublishedSchema.infer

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

export type VariableUpsertedInputSchema = typeof VariableUpsertedInputSchema.infer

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

export type VariableUpsertedSchema = typeof VariableUpsertedSchema.infer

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

export type VariableDeletedInputSchema = typeof VariableDeletedInputSchema.infer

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

export type VariableDeletedSchema = typeof VariableDeletedSchema.infer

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

export type VariableValueRevealedInputSchema = typeof VariableValueRevealedInputSchema.infer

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

export type VariableValueRevealedSchema = typeof VariableValueRevealedSchema.infer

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

export type ProjectRoleUpdatedInputSchema = typeof ProjectRoleUpdatedInputSchema.infer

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

export type ProjectRoleUpdatedSchema = typeof ProjectRoleUpdatedSchema.infer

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

export type ProjectRoleDeletedInputSchema = typeof ProjectRoleDeletedInputSchema.infer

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

export type ProjectRoleDeletedSchema = typeof ProjectRoleDeletedSchema.infer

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

export type ProjectReplacedInputSchema = typeof ProjectReplacedInputSchema.infer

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

export type ProjectReplacedSchema = typeof ProjectReplacedSchema.infer
