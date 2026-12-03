import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EmbeddingInputSchema } from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/folders',
    sValidator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/folders',
    sValidator('json', v.object({ displayName: v.string(), projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/folders/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/folders/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('json', v.object({ displayName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/folders/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/flows',
    sValidator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows',
    sValidator(
      'json',
      v.object({
        displayName: v.string(),
        folderId: v.optional(v.string()),
        folderName: v.optional(v.string()),
        projectId: v.string(),
        templateId: v.optional(v.string()),
        metadata: v.optional(v.record(v.string(), v.any())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    sValidator('query', v.partial(v.object({ versionId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    sValidator(
      'json',
      v.union([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/flows/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/:id/template',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    sValidator('query', v.partial(v.object({ versionId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sample-data/test-step',
    sValidator(
      'json',
      v.object({ projectId: v.string(), flowVersionId: v.string(), stepName: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sample-data',
    sValidator(
      'query',
      v.object({
        flowId: v.string(),
        flowVersionId: v.string(),
        stepName: v.string(),
        projectId: v.string(),
        type: v.picklist(['INPUT', 'OUTPUT']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flow-runs',
    sValidator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flow-runs/count-by-status',
    sValidator(
      'query',
      v.object({
        projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
        createdAfter: v.optional(v.string()),
        createdBefore: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flow-runs/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flow-runs/cancel',
    sValidator(
      'json',
      v.object({
        projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)),
        flowRunIds: v.optional(v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)))),
        excludeFlowRunIds: v.optional(v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)))),
        status: v.optional(v.array(v.union([v.literal('PAUSED'), v.literal('QUEUED')]))),
        flowId: v.optional(v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)))),
        createdAfter: v.optional(v.string()),
        createdBefore: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/app-connections',
    sValidator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/app-connections',
    sValidator(
      'json',
      v.union([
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
            value: v.object({
              type: v.literal('CUSTOM_AUTH'),
              props: v.record(v.string(), v.any()),
            }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/app-connections/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/app-connections/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    sValidator(
      'json',
      v.object({
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        metadata: v.optional(v.record(v.string(), v.any())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/app-connections/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/app-connections/owners',
    sValidator('query', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/app-connections/replace',
    sValidator(
      'json',
      v.object({
        sourceAppConnectionId: v.string(),
        targetAppConnectionId: v.string(),
        projectId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/app-connections/oauth2/authorization-url',
    sValidator(
      'json',
      v.object({
        pieceName: v.string(),
        pieceVersion: v.optional(v.string()),
        projectId: v.optional(v.string()),
        clientId: v.string(),
        redirectUrl: v.string(),
        props: v.optional(v.record(v.string(), v.any())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/variables',
    sValidator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/variables',
    sValidator(
      'json',
      v.object({
        projectId: v.string(),
        name: v.pipe(v.string(), v.regex(/^[a-zA-Z0-9_]+$/), v.minCodePoints(1)),
        value: v.pipe(v.string(), v.minCodePoints(1)),
        metadata: v.optional(v.record(v.string(), v.any())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/variables/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    sValidator(
      'json',
      v.partial(
        v.object({
          value: v.pipe(v.string(), v.minCodePoints(1)),
          metadata: v.record(v.string(), v.any()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/variables/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/platforms/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:projectId/mcp-server',
    sValidator('param', v.object({ projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/mcp-server',
    sValidator('param', v.object({ projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    sValidator('json', v.partial(v.object({ disabledTools: v.array(v.string()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/mcp-server/rotate',
    sValidator('param', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/mcp-server', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/mcp-server',
    sValidator('json', v.partial(v.object({ disabledTools: v.array(v.string()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/mcp-server/rotate', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/mcp-oauth/approve',
    sValidator('json', v.object({ authRequestId: v.string(), projectId: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/agent-tools/mcp/validate',
    sValidator('param', v.object({ projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users',
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/users/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    sValidator(
      'json',
      v.partial(
        v.object({
          status: v.picklist(['ACTIVE', 'INACTIVE']),
          platformRole: v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']),
          externalId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/users/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user-invitations',
    sValidator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/user-invitations',
    sValidator(
      'json',
      v.union([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/user-invitations/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/worker-machines/queue-metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/tables/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tables/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.string(),
          trigger: v.picklist(['ON_NEW_RECORD', 'ON_UPDATE_RECORD']),
          status: v.picklist(['ENABLED', 'DISABLED']),
          folderId: v.union([v.string(), v.null()]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tables/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tables',
    sValidator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tables/:id/template',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tables/count',
    sValidator('query', v.object({ projectId: v.string(), folderId: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/tables/:id/export', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/tables/:id/webhooks',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.object({
        events: v.array(v.picklist(['RECORD_CREATED', 'RECORD_UPDATED', 'RECORD_DELETED'])),
        webhookUrl: v.string(),
        flowId: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/tables/:id/webhooks/:webhookId',
    sValidator('param', v.object({ id: v.string(), webhookId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tables/:id/clear',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/records/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.object({
        cells: v.optional(
          v.array(v.object({ fieldId: v.string(), value: v.union([v.string(), v.null()]) })),
        ),
        tableId: v.string(),
        agentUpdate: v.optional(v.boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/records',
    sValidator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/records',
    sValidator('json', v.object({ tableId: v.string(), ids: v.array(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/knowledge-base/files',
    sValidator('query', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files',
    sValidator('json', v.object({ fileId: v.string(), displayName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/upload',
    sValidator('query', v.object({ projectId: v.string() })),
    sValidator(
      'form',
      v.object({
        file: v.object({
          filename: v.string(),
          data: v.any(),
          type: v.literal('file'),
          mimetype: v.optional(v.string()),
        }),
        displayName: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/knowledge-base/files/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.object({ projectId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/knowledge-base/files/:id/chunks/count',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/:id/extract-chunks',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/:id/store-chunks',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/knowledge-base/files/:id/chunks',
    sValidator('param', v.object({ id: v.string() })),
    sValidator('query', v.partial(v.object({ embedded: v.picklist(['true', 'false']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/search',
    sValidator(
      'json',
      v.object({
        knowledgeBaseFileIds: v.array(v.string()),
        queryEmbedding: v.pipe(v.array(v.number()), v.length(768)),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 5),
        similarityThreshold: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/templates/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/templates/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/templates/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/templates/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/templates',
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/templates',
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects',
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects',
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/projects/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/project-members',
    sValidator(
      'query',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/project-members/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/pieces',
    sValidator(
      'json',
      v.union([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/git-repos',
    sValidator(
      'json',
      v.object({
        projectId: v.pipe(v.string(), v.minCodePoints(1)),
        remoteUrl: v.pipe(v.string(), v.regex(/^git@[A-Za-z0-9.-]+:[A-Za-z0-9._\/-]+(\.git)?$/)),
        branch: v.pipe(v.string(), v.regex(/^(?!-)[A-Za-z0-9._\/-]{1,255}$/)),
        branchType: v.picklist(['PRODUCTION', 'DEVELOPMENT']),
        sshPrivateKey: v.pipe(v.string(), v.minCodePoints(1)),
        slug: v.pipe(v.string(), v.regex(/^(?!\.{1,2}$)[A-Za-z0-9._-]{1,128}$/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/event-destinations',
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/project-roles/:id/project-members',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/project-releases',
    sValidator(
      'json',
      v.union([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/global-connections',
    sValidator(
      'query',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/global-connections',
    sValidator(
      'json',
      v.union([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/global-connections/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    sValidator(
      'json',
      v.object({
        displayName: v.pipe(v.string(), v.minCodePoints(1)),
        projectIds: v.optional(v.array(v.string())),
        metadata: v.optional(v.record(v.string(), v.any())),
        preSelectForNewProjects: v.optional(v.boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/global-connections/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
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
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations',
    sValidator(
      'json',
      v.partial(
        v.object({
          title: v.union([v.string(), v.null()]),
          modelName: v.union([v.string(), v.null()]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/agents/conversations/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/agents/conversations/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          title: v.union([v.string(), v.null()]),
          modelName: v.union([v.string(), v.null()]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/agents/conversations/:id',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/conversations/:id/messages',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations/:id/messages',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/tool-approvals/:gateId',
    sValidator('param', v.object({ gateId: v.string() })),
    sValidator('json', v.object({ approved: v.boolean() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/platform-configurations',
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/ai-providers/configs', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/ai-providers/configs/:id/models',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-providers/configs/:id/suggested-models',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-providers/model-options/platform',
    sValidator('query', v.object({ surface: v.picklist(['flow', 'agent', 'chat']) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ai-providers',
    sValidator(
      'json',
      v.union([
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ai-providers/:id/recheck',
    sValidator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ai-providers/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/ai-providers/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/v1/platform-model-tiers/admin', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/platform-model-tiers',
    sValidator(
      'json',
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/platform-model-tiers/reorder',
    sValidator(
      'json',
      v.object({
        tierIds: v.pipe(v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/))), v.minLength(1)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/platform-model-tiers/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    sValidator(
      'json',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/platform-model-tiers/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    sValidator(
      'query',
      v.partial(v.object({ replacedBy: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/ai-tools', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/ai-tools',
    sValidator(
      'json',
      v.object({
        capability: v.picklist(['WEB_SEARCH', 'WEB_SCRAPING', 'IMAGE_GENERATION', 'EMBEDDINGS']),
        provider: v.picklist(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']),
        auth: v.optional(v.object({ apiKey: v.pipe(v.string(), v.minCodePoints(1)) })),
        config: v.optional(v.record(v.string(), v.any())),
        enabled: v.optional(v.boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ai-tools/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          provider: v.picklist(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']),
          auth: v.object({ apiKey: v.pipe(v.string(), v.minCodePoints(1)) }),
          config: v.record(v.string(), v.any()),
          enabled: v.boolean(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/v1/ai-tools/:id', sValidator('param', v.object({ id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/ai-usage/overview',
    sValidator(
      'query',
      v.object({
        period: v.picklist([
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
        scope: v.picklist(['all', 'production', 'testing']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-usage/items',
    sValidator(
      'query',
      v.object({
        period: v.picklist([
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
        scope: v.picklist(['all', 'production', 'testing']),
        dimension: v.picklist(['project', 'flow', 'agent', 'user', 'key', 'model']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-usage/items/:dimension/:id',
    sValidator(
      'param',
      v.object({
        dimension: v.picklist(['project', 'flow', 'agent', 'user', 'key', 'model']),
        id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
      }),
    ),
    sValidator(
      'query',
      v.object({
        period: v.picklist([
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
        scope: v.picklist(['all', 'production', 'testing']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
