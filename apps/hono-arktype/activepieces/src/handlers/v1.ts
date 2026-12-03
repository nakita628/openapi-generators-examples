import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { EmbeddingInputSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/folders',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'cursor?': 'string',
        projectId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/folders',
    sValidator('json', type({ displayName: 'string', projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/folders/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/folders/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ displayName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/folders/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/flows',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows',
    sValidator(
      'json',
      type({
        displayName: 'string',
        'folderId?': 'string',
        'folderName?': 'string',
        projectId: 'string',
        'templateId?': 'string',
        'metadata?': type({ '[string]': 'unknown' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    sValidator('query', type({ 'versionId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    sValidator(
      'json',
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
            type({ type: "'DELETE_NOTE'", request: type({ id: 'string' }) }).describe(
              'Delete Note',
            ),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/flows/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/:id/template',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    sValidator('query', type({ 'versionId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sample-data/test-step',
    sValidator('json', type({ projectId: 'string', flowVersionId: 'string', stepName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sample-data',
    sValidator(
      'query',
      type({
        flowId: 'string',
        flowVersionId: 'string',
        stepName: 'string',
        projectId: 'string',
        type: "'INPUT' | 'OUTPUT'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flow-runs',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flow-runs/count-by-status',
    sValidator(
      'query',
      type({
        projectId: type('string').and(/^[0-9a-zA-Z]{21}$/),
        'createdAfter?': 'string',
        'createdBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flow-runs/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flow-runs/cancel',
    sValidator(
      'json',
      type({
        projectId: type('string').and(/^[0-9a-zA-Z]{21}$/),
        'flowRunIds?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array(),
        'excludeFlowRunIds?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array(),
        'status?': type("'PAUSED' | 'QUEUED'").array(),
        'flowId?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array(),
        'createdAfter?': 'string',
        'createdBefore?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/app-connections',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/app-connections',
    sValidator(
      'json',
      type(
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
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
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
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        code: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        'code_challenge?': 'string',
                        scope: 'string',
                        'authorization_method?': "'HEADER' | 'BODY'",
                        client_secret: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        ),
                        'grant_type?': "'authorization_code' | 'client_credentials'",
                        'props?': type({ '[string]': 'unknown' }),
                        redirect_url: type('string').narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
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
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/app-connections/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/app-connections/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    sValidator(
      'json',
      type({
        displayName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'metadata?': type({ '[string]': 'unknown' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/app-connections/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/app-connections/owners', sValidator('query', type({ projectId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/app-connections/replace',
    sValidator(
      'json',
      type({
        sourceAppConnectionId: 'string',
        targetAppConnectionId: 'string',
        projectId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/app-connections/oauth2/authorization-url',
    sValidator(
      'json',
      type({
        pieceName: 'string',
        'pieceVersion?': 'string',
        'projectId?': 'string',
        clientId: 'string',
        redirectUrl: 'string',
        'props?': type({ '[string]': 'unknown' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/variables',
    sValidator(
      'query',
      type({
        projectId: 'string',
        'cursor?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/variables',
    sValidator(
      'json',
      type({
        projectId: 'string',
        name: type('string')
          .and(/^[a-zA-Z0-9_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character')),
        value: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'metadata?': type({ '[string]': 'unknown' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/variables/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    sValidator(
      'json',
      type({
        'value?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'metadata?': type({ '[string]': 'unknown' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/variables/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/platforms/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:projectId/mcp-server',
    sValidator('param', type({ projectId: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/mcp-server',
    sValidator('param', type({ projectId: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    sValidator('json', type({ 'disabledTools?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/mcp-server/rotate',
    sValidator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/mcp-server', (c) => { throw new Error('Not implemented') })
  .post('/v1/mcp-server', sValidator('json', type({ 'disabledTools?': 'string[]' })), (c) => { throw new Error('Not implemented') })
  .post('/v1/mcp-server/rotate', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/mcp-oauth/approve',
    sValidator('json', type({ authRequestId: 'string', 'projectId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/agent-tools/mcp/validate',
    sValidator('param', type({ projectId: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'externalId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    sValidator(
      'json',
      type({
        'status?': "'ACTIVE' | 'INACTIVE'",
        'platformRole?': "'ADMIN' | 'MEMBER' | 'OPERATOR'",
        'externalId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user-invitations',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/user-invitations',
    sValidator(
      'json',
      type(
        type({ type: "'PROJECT'", email: 'string', projectId: 'string', projectRole: 'string' }),
      ).or(
        type({
          type: "'PLATFORM'",
          email: 'string',
          platformRole: "'ADMIN' | 'MEMBER' | 'OPERATOR'",
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/user-invitations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v1/worker-machines/queue-metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/tables/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tables/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'name?': 'string',
        'trigger?': "'ON_NEW_RECORD' | 'ON_UPDATE_RECORD'",
        'status?': "'ENABLED' | 'DISABLED'",
        'folderId?': 'string | null',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tables/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tables',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tables/:id/template',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tables/count',
    sValidator('query', type({ projectId: 'string', 'folderId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/tables/:id/export', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/tables/:id/webhooks',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        events: type("'RECORD_CREATED' | 'RECORD_UPDATED' | 'RECORD_DELETED'").array(),
        webhookUrl: 'string',
        flowId: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tables/:id/webhooks/:webhookId',
    sValidator('param', type({ id: 'string', webhookId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tables/:id/clear',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/records/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'cells?': type(type({ fieldId: 'string', value: 'string | null' })).array(),
        tableId: 'string',
        'agentUpdate?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/records',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/records',
    sValidator('json', type({ tableId: 'string', ids: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/knowledge-base/files', sValidator('query', type({ projectId: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/knowledge-base/files',
    sValidator('json', type({ fileId: 'string', displayName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/upload',
    sValidator('query', type({ projectId: 'string' })),
    sValidator(
      'form',
      type({
        file: type({ filename: 'string', data: 'unknown', type: "'file'", 'mimetype?': 'string' }),
        displayName: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/knowledge-base/files/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/knowledge-base/files/:id/chunks/count',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/:id/extract-chunks',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/:id/store-chunks',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        chunks: type(
          type({
            'id?': 'string',
            'content?': 'string',
            'embedding?': type('number[]').and(type('unknown[] == 768')),
            'chunkIndex?': 'number',
            'metadata?': type({ '[string]': 'unknown' }),
          }),
        ).array(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/knowledge-base/files/:id/chunks',
    sValidator('param', type({ id: 'string' })),
    sValidator('query', type({ 'embedded?': "'true' | 'false'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/search',
    sValidator(
      'json',
      type({
        knowledgeBaseFileIds: 'string[]',
        queryEmbedding: type('number[]').and(type('unknown[] == 768')),
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'similarityThreshold?': 'number >= 0 & number <= 1',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/templates/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/templates/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/templates/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v1/templates/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/templates',
    sValidator(
      'query',
      type({
        'type?': "'OFFICIAL' | 'SHARED' | 'CUSTOM'",
        'pieces?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'tags?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'search?': 'string',
        'category?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/templates',
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects',
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/projects/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/project-members',
    sValidator(
      'query',
      type({
        projectId: 'string',
        'projectRoleId?': 'string',
        'cursor?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/project-members/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/pieces',
    sValidator(
      'json',
      type(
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
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/git-repos',
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/event-destinations',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/project-roles/:id/project-members',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/project-releases',
    sValidator(
      'json',
      type(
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
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/global-connections',
    sValidator(
      'query',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/global-connections',
    sValidator(
      'json',
      type(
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
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/global-connections/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    sValidator(
      'json',
      type({
        displayName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'projectIds?': 'string[]',
        'metadata?': type({ '[string]': 'unknown' }),
        'preSelectForNewProjects?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/global-connections/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/embed-subdomain/allowed-embed-origins',
    sValidator('json', EmbeddingInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/conversations',
    sValidator(
      'query',
      type({
        'cursor?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations',
    sValidator('json', type({ 'title?': 'string | null', 'modelName?': 'string | null' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/agents/conversations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/agents/conversations/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('json', type({ 'title?': 'string | null', 'modelName?': 'string | null' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/agents/conversations/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/agents/conversations/:id/messages',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations/:id/messages',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/tool-approvals/:gateId',
    sValidator('param', type({ gateId: 'string' })),
    sValidator('json', type({ approved: 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/platform-configurations',
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/ai-providers/configs', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/ai-providers/configs/:id/models',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-providers/configs/:id/suggested-models',
    sValidator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-providers/model-options/platform',
    sValidator('query', type({ surface: "'flow' | 'agent' | 'chat'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ai-providers',
    sValidator(
      'json',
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
                                          [...data].length >= 1 ||
                                          ctx.mustBe('at least 1 character'),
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
                                auth: type({
                                  apiKey: 'string',
                                  apiKeyHash: 'string',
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
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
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
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/ai-providers/:id/recheck', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/ai-providers/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/ai-providers/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/v1/platform-model-tiers/admin', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/platform-model-tiers',
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/platform-model-tiers/reorder',
    sValidator(
      'json',
      type({
        tierIds: type(type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array()).and(
          type('unknown[] >= 1'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/platform-model-tiers/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    sValidator(
      'json',
      type({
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/platform-model-tiers/:id',
    sValidator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    sValidator('query', type({ 'replacedBy?': type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/ai-tools', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/ai-tools',
    sValidator(
      'json',
      type({
        capability: "'WEB_SEARCH' | 'WEB_SCRAPING' | 'IMAGE_GENERATION' | 'EMBEDDINGS'",
        provider: "'tavily' | 'firecrawl' | 'apify' | 'fal' | 'ai_provider'",
        'auth?': type({
          apiKey: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'config?': type({ '[string]': 'unknown' }),
        'enabled?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ai-tools/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'json',
      type({
        'provider?': "'tavily' | 'firecrawl' | 'apify' | 'fal' | 'ai_provider'",
        'auth?': type({
          apiKey: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'config?': type({ '[string]': 'unknown' }),
        'enabled?': 'boolean',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/ai-tools/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/ai-usage/overview',
    sValidator(
      'query',
      type({
        period: "'1h' | '6h' | '12h' | '24h' | '7d' | '30d' | '90d' | 'this-month' | 'last-month'",
        scope: "'all' | 'production' | 'testing'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-usage/items',
    sValidator(
      'query',
      type({
        period: "'1h' | '6h' | '12h' | '24h' | '7d' | '30d' | '90d' | 'this-month' | 'last-month'",
        scope: "'all' | 'production' | 'testing'",
        dimension: "'project' | 'flow' | 'agent' | 'user' | 'key' | 'model'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-usage/items/:dimension/:id',
    sValidator(
      'param',
      type({
        dimension: "'project' | 'flow' | 'agent' | 'user' | 'key' | 'model'",
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        period: "'1h' | '6h' | '12h' | '24h' | '7d' | '30d' | '90d' | 'this-month' | 'last-month'",
        scope: "'all' | 'production' | 'testing'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
