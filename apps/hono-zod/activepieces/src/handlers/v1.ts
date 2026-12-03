import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EmbeddingInputSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/folders',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/folders',
    sValidator('json', z.object({ displayName: z.string(), projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/folders/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/folders/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', z.object({ displayName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/folders/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/flows',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows',
    sValidator(
      'json',
      z.object({
        displayName: z.string(),
        folderId: z.string().exactOptional(),
        folderName: z.string().exactOptional(),
        projectId: z.string(),
        templateId: z.string().exactOptional(),
        metadata: z.record(z.string(), z.any()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    sValidator('query', z.object({ versionId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    sValidator(
      'json',
      z.union([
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
          .object({
            type: z.literal('CHANGE_NAME'),
            request: z.object({ displayName: z.string() }),
          })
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/flows/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/:id/template',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    sValidator('query', z.object({ versionId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sample-data/test-step',
    sValidator(
      'json',
      z.object({ projectId: z.string(), flowVersionId: z.string(), stepName: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sample-data',
    sValidator(
      'query',
      z.object({
        flowId: z.string(),
        flowVersionId: z.string(),
        stepName: z.string(),
        projectId: z.string(),
        type: z.enum(['INPUT', 'OUTPUT']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flow-runs',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flow-runs/count-by-status',
    sValidator(
      'query',
      z.object({
        projectId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flow-runs/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flow-runs/cancel',
    sValidator(
      'json',
      z.object({
        projectId: z.string().regex(/^[0-9a-zA-Z]{21}$/),
        flowRunIds: z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)).exactOptional(),
        excludeFlowRunIds: z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)).exactOptional(),
        status: z.array(z.union([z.literal('PAUSED'), z.literal('QUEUED')])).exactOptional(),
        flowId: z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)).exactOptional(),
        createdAfter: z.string().exactOptional(),
        createdBefore: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/app-connections',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/app-connections',
    sValidator(
      'json',
      z.union([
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
            value: z.object({
              type: z.literal('CUSTOM_AUTH'),
              props: z.record(z.string(), z.any()),
            }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/app-connections/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/app-connections/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    sValidator(
      'json',
      z.object({
        displayName: z.string().min(1),
        metadata: z.record(z.string(), z.any()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/app-connections/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/app-connections/owners',
    sValidator('query', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/app-connections/replace',
    sValidator(
      'json',
      z.object({
        sourceAppConnectionId: z.string(),
        targetAppConnectionId: z.string(),
        projectId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/app-connections/oauth2/authorization-url',
    sValidator(
      'json',
      z.object({
        pieceName: z.string(),
        pieceVersion: z.string().exactOptional(),
        projectId: z.string().exactOptional(),
        clientId: z.string(),
        redirectUrl: z.string(),
        props: z.record(z.string(), z.any()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/variables',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/variables',
    sValidator(
      'json',
      z.object({
        projectId: z.string(),
        name: z
          .string()
          .regex(/^[a-zA-Z0-9_]+$/)
          .min(1),
        value: z.string().min(1),
        metadata: z.record(z.string(), z.any()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/variables/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    sValidator(
      'json',
      z.object({
        value: z.string().min(1).exactOptional(),
        metadata: z.record(z.string(), z.any()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/variables/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/platforms/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:projectId/mcp-server',
    sValidator('param', z.object({ projectId: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/mcp-server',
    sValidator('param', z.object({ projectId: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    sValidator('json', z.object({ disabledTools: z.array(z.string()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/mcp-server/rotate',
    sValidator('param', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/mcp-server', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/mcp-server',
    sValidator('json', z.object({ disabledTools: z.array(z.string()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/mcp-server/rotate', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/mcp-oauth/approve',
    sValidator(
      'json',
      z.object({ authRequestId: z.string(), projectId: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/agent-tools/mcp/validate',
    sValidator('param', z.object({ projectId: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    sValidator(
      'json',
      z.object({
        status: z.enum(['ACTIVE', 'INACTIVE']).exactOptional(),
        platformRole: z.enum(['ADMIN', 'MEMBER', 'OPERATOR']).exactOptional(),
        externalId: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user-invitations',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/user-invitations',
    sValidator(
      'json',
      z.union([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/user-invitations/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/worker-machines/queue-metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/tables/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tables/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        name: z.string().exactOptional(),
        trigger: z.enum(['ON_NEW_RECORD', 'ON_UPDATE_RECORD']).exactOptional(),
        status: z.enum(['ENABLED', 'DISABLED']).exactOptional(),
        folderId: z.union([z.string(), z.null()]).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tables/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tables',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tables/:id/template',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tables/count',
    sValidator('query', z.object({ projectId: z.string(), folderId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/tables/:id/export', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/tables/:id/webhooks',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        events: z.array(z.enum(['RECORD_CREATED', 'RECORD_UPDATED', 'RECORD_DELETED'])),
        webhookUrl: z.string(),
        flowId: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tables/:id/webhooks/:webhookId',
    sValidator('param', z.object({ id: z.string(), webhookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tables/:id/clear',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/records/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        cells: z
          .array(z.object({ fieldId: z.string(), value: z.union([z.string(), z.null()]) }))
          .exactOptional(),
        tableId: z.string(),
        agentUpdate: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/records',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/records',
    sValidator('json', z.object({ tableId: z.string(), ids: z.array(z.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/knowledge-base/files',
    sValidator('query', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files',
    sValidator('json', z.object({ fileId: z.string(), displayName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/upload',
    sValidator('query', z.object({ projectId: z.string() })),
    sValidator(
      'form',
      z.object({
        file: z.object({
          filename: z.string(),
          data: z.any(),
          type: z.literal('file'),
          mimetype: z.string().exactOptional(),
        }),
        displayName: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/knowledge-base/files/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ projectId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/knowledge-base/files/:id/chunks/count',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/:id/extract-chunks',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/:id/store-chunks',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/knowledge-base/files/:id/chunks',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ embedded: z.enum(['true', 'false']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/search',
    sValidator(
      'json',
      z.object({
        knowledgeBaseFileIds: z.array(z.string()),
        queryEmbedding: z.array(z.number()).length(768),
        limit: z.int().min(1).max(100).default(5).exactOptional(),
        similarityThreshold: z.number().min(0).max(1).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/templates/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/templates/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/templates/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/templates/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/templates',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/templates',
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects',
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/projects/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/project-members',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/project-members/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/pieces',
    sValidator(
      'json',
      z.union([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/git-repos',
    sValidator(
      'json',
      z.object({
        projectId: z.string().min(1),
        remoteUrl: z.string().regex(/^git@[A-Za-z0-9.-]+:[A-Za-z0-9._\/-]+(\.git)?$/),
        branch: z.string().regex(/^(?!-)[A-Za-z0-9._\/-]{1,255}$/),
        branchType: z.enum(['PRODUCTION', 'DEVELOPMENT']),
        sshPrivateKey: z.string().min(1),
        slug: z.string().regex(/^(?!\.{1,2}$)[A-Za-z0-9._-]{1,128}$/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/event-destinations',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/project-roles/:id/project-members',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/project-releases',
    sValidator(
      'json',
      z.xor([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/global-connections',
    sValidator(
      'query',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/global-connections',
    sValidator(
      'json',
      z.union([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/global-connections/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    sValidator(
      'json',
      z.object({
        displayName: z.string().min(1),
        projectIds: z.array(z.string()).exactOptional(),
        metadata: z.record(z.string(), z.any()).exactOptional(),
        preSelectForNewProjects: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/global-connections/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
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
      z.object({
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(20)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations',
    sValidator(
      'json',
      z.object({
        title: z.union([z.string(), z.null()]).exactOptional(),
        modelName: z.union([z.string(), z.null()]).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/agents/conversations/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/agents/conversations/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        title: z.union([z.string(), z.null()]).exactOptional(),
        modelName: z.union([z.string(), z.null()]).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/agents/conversations/:id',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/conversations/:id/messages',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations/:id/messages',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/tool-approvals/:gateId',
    sValidator('param', z.object({ gateId: z.string() })),
    sValidator('json', z.object({ approved: z.boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/platform-configurations',
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/ai-providers/configs', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/ai-providers/configs/:id/models',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-providers/configs/:id/suggested-models',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-providers/model-options/platform',
    sValidator('query', z.object({ surface: z.enum(['flow', 'agent', 'chat']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ai-providers',
    sValidator(
      'json',
      z.xor([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ai-providers/:id/recheck',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ai-providers/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/ai-providers/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/platform-model-tiers/admin', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/platform-model-tiers',
    sValidator(
      'json',
      z.object({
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
        thinkingBudget: z
          .union([z.int().min(-9007199254740991).max(64000), z.null()])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/platform-model-tiers/reorder',
    sValidator(
      'json',
      z.object({ tierIds: z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)).min(1) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/platform-model-tiers/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    sValidator(
      'json',
      z.object({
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
        thinkingBudget: z
          .union([z.int().min(-9007199254740991).max(64000), z.null()])
          .exactOptional(),
        isDefault: z.literal(true).exactOptional(),
        isFast: z.literal(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/platform-model-tiers/:id',
    sValidator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    sValidator(
      'query',
      z.object({
        replacedBy: z
          .string()
          .regex(/^[0-9a-zA-Z]{21}$/)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/ai-tools', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/ai-tools',
    sValidator(
      'json',
      z.object({
        capability: z.enum(['WEB_SEARCH', 'WEB_SCRAPING', 'IMAGE_GENERATION', 'EMBEDDINGS']),
        provider: z.enum(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']),
        auth: z.object({ apiKey: z.string().min(1) }).exactOptional(),
        config: z.record(z.string(), z.any()).exactOptional(),
        enabled: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ai-tools/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'json',
      z.object({
        provider: z.enum(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']).exactOptional(),
        auth: z.object({ apiKey: z.string().min(1) }).exactOptional(),
        config: z.record(z.string(), z.any()).exactOptional(),
        enabled: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/ai-tools/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/ai-usage/overview',
    sValidator(
      'query',
      z.object({
        period: z.enum(['1h', '6h', '12h', '24h', '7d', '30d', '90d', 'this-month', 'last-month']),
        scope: z.enum(['all', 'production', 'testing']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-usage/items',
    sValidator(
      'query',
      z.object({
        period: z.enum(['1h', '6h', '12h', '24h', '7d', '30d', '90d', 'this-month', 'last-month']),
        scope: z.enum(['all', 'production', 'testing']),
        dimension: z.enum(['project', 'flow', 'agent', 'user', 'key', 'model']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-usage/items/:dimension/:id',
    sValidator(
      'param',
      z.object({
        dimension: z.enum(['project', 'flow', 'agent', 'user', 'key', 'model']),
        id: z.string().min(1).max(512),
      }),
    ),
    sValidator(
      'query',
      z.object({
        period: z.enum(['1h', '6h', '12h', '24h', '7d', '30d', '90d', 'this-month', 'last-month']),
        scope: z.enum(['all', 'production', 'testing']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
