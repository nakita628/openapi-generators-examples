import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AppConnectionSchema,
  EmbeddingInputSchema,
  FlowRunSchema,
  GitRepoSchema,
  ProjectReleaseSchema,
  ProjectSchema,
  UserInvitationSchema,
  UserSchema,
  VariableSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Folders: t.procedure
    .input(type({ 'limit?': 'number', 'cursor?': 'string', projectId: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Folders: t.procedure
    .input(type({ displayName: 'string', projectId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FoldersId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1FoldersId: t.procedure.input(type({ id: 'string', displayName: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1FoldersId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Flows: t.procedure
    .input(
      type({
        'folderId?': 'string',
        'limit?': 'number',
        'cursor?': 'string',
        'status?': type("'ENABLED' | 'DISABLED'").array(),
        projectId: 'string',
        'name?': 'string',
        'agentExternalIds?': 'string[]',
        'versionState?': "'LOCKED' | 'DRAFT'",
        'connectionExternalIds?': 'string[]',
        'externalIds?': 'string[]',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Flows: t.procedure
    .input(
      type({
        displayName: 'string',
        'folderId?': 'string',
        'folderName?': 'string',
        projectId: 'string',
        'templateId?': 'string',
        'metadata?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsId: t.procedure
    .input(type({ 'versionId?': 'string', id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FlowsId: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-9a-zA-Z]{21}$/),
        body: type(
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
                                                name: type('string').and(
                                                  /^[a-zA-Z_][a-zA-Z0-9_]*$/,
                                                ),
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1FlowsId: t.procedure
    .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowsIdTemplate: t.procedure
    .input(type({ 'versionId?': 'string', id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1SampleDataTestStep: t.procedure
    .input(type({ projectId: 'string', flowVersionId: 'string', stepName: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1SampleData: t.procedure
    .input(
      type({
        flowId: 'string',
        flowVersionId: 'string',
        stepName: 'string',
        projectId: 'string',
        type: "'INPUT' | 'OUTPUT'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowRuns: t.procedure
    .input(
      type({
        'flowId?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array(),
        'tags?': 'string[]',
        'status?': type(
          "'FAILED' | 'QUOTA_EXCEEDED' | 'INTERNAL_ERROR' | 'PAUSED' | 'QUEUED' | 'RUNNING' | 'SUCCEEDED' | 'MEMORY_LIMIT_EXCEEDED' | 'TIMEOUT' | 'CANCELED' | 'LOG_SIZE_EXCEEDED'",
        ).array(),
        'limit?': 'number',
        'cursor?': 'string',
        'createdAfter?': 'string',
        'createdBefore?': 'string',
        projectId: type('string').and(/^[0-9a-zA-Z]{21}$/),
        'failedStepName?': 'string',
        'flowRunIds?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array(),
        includeArchived: 'boolean',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowRunsCountByStatus: t.procedure
    .input(
      type({
        projectId: type('string').and(/^[0-9a-zA-Z]{21}$/),
        'createdAfter?': 'string',
        'createdBefore?': 'string',
      }),
    )
    .output(
      type({
        data: type(
          type({
            status:
              "'FAILED' | 'QUOTA_EXCEEDED' | 'INTERNAL_ERROR' | 'PAUSED' | 'QUEUED' | 'RUNNING' | 'SUCCEEDED' | 'MEMORY_LIMIT_EXCEEDED' | 'TIMEOUT' | 'CANCELED' | 'LOG_SIZE_EXCEEDED'",
            count: 'number',
            '+': 'reject',
          }),
        ).array(),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1FlowRunsId: t.procedure
    .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
    .output(FlowRunSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1FlowRunsCancel: t.procedure
    .input(
      type({
        projectId: type('string').and(/^[0-9a-zA-Z]{21}$/),
        'flowRunIds?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array(),
        'excludeFlowRunIds?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array(),
        'status?': type("'PAUSED' | 'QUEUED'").array(),
        'flowId?': type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array(),
        'createdAfter?': 'string',
        'createdBefore?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppConnections: t.procedure
    .input(
      type({
        'cursor?': 'string',
        projectId: 'string',
        'scope?': "'PROJECT' | 'PLATFORM'",
        'pieceName?': 'string[]',
        'displayName?': 'string',
        'status?': type("'ACTIVE' | 'MISSING' | 'ERROR'").array(),
        'limit?': 'number',
      }),
    )
    .output(
      type({
        data: type(AppConnectionSchema).array(),
        'next?': 'string | null',
        'previous?': 'string | null',
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppConnections: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppConnectionsId: t.procedure
    .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
    .output(AppConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppConnectionsId: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-9a-zA-Z]{21}$/),
        displayName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'metadata?': type({ '[string]': 'unknown' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AppConnectionsId: t.procedure
    .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AppConnectionsOwners: t.procedure
    .input(type({ projectId: 'string' }))
    .output(
      type({
        data: type(
          type({ firstName: 'string', lastName: 'string', email: 'string', '+': 'reject' }),
        ).array(),
        'next?': 'string | null',
        'previous?': 'string | null',
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppConnectionsReplace: t.procedure
    .input(
      type({
        sourceAppConnectionId: 'string',
        targetAppConnectionId: 'string',
        projectId: 'string',
      }),
    )
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AppConnectionsOauth2AuthorizationUrl: t.procedure
    .input(
      type({
        pieceName: 'string',
        'pieceVersion?': 'string',
        'projectId?': 'string',
        clientId: 'string',
        redirectUrl: 'string',
        'props?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(type({ authorizationUrl: 'string', 'codeVerifier?': 'string', '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Variables: t.procedure
    .input(
      type({ projectId: 'string', 'cursor?': 'string', 'limit?': 'number', 'name?': 'string' }),
    )
    .output(
      type({
        data: type(VariableSchema).array(),
        'next?': 'string | null',
        'previous?': 'string | null',
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Variables: t.procedure
    .input(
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
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1VariablesId: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-9a-zA-Z]{21}$/),
        'value?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'metadata?': type({ '[string]': 'unknown' }),
      }),
    )
    .output(VariableSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1VariablesId: t.procedure
    .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1PlatformsId: t.procedure
    .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectsProjectIdMcpServer: t.procedure
    .input(type({ projectId: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdMcpServer: t.procedure
    .input(
      type({ projectId: type('string').and(/^[0-9a-zA-Z]{21}$/), 'disabledTools?': 'string[]' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdMcpServerRotate: t.procedure
    .input(type({ projectId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1McpServer: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1McpServer: t.procedure.input(type({ 'disabledTools?': 'string[]' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1McpServerRotate: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1McpOauthApprove: t.procedure
    .input(type({ authRequestId: 'string', 'projectId?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsProjectIdAgentToolsMcpValidate: t.procedure
    .input(
      type({
        projectId: type('string').and(/^[0-9a-zA-Z]{21}$/),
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Users: t.procedure
    .input(type({ 'cursor?': 'string', 'limit?': 'number', 'externalId?': 'string' }))
    .output(
      type({
        data: type(UserSchema).array(),
        'next?': 'string | null',
        'previous?': 'string | null',
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UsersId: t.procedure
    .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UsersId: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-9a-zA-Z]{21}$/),
        'status?': "'ACTIVE' | 'INACTIVE'",
        'platformRole?': "'ADMIN' | 'MEMBER' | 'OPERATOR'",
        'externalId?': 'string',
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UsersId: t.procedure
    .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1UserInvitations: t.procedure
    .input(
      type({
        'limit?': 'number',
        'cursor?': 'string',
        type: "'PLATFORM' | 'PROJECT'",
        'projectId?': 'string | null',
        'status?': "'PENDING' | 'ACCEPTED'",
      }),
    )
    .output(
      type({
        data: type(UserInvitationSchema).array(),
        'next?': 'string | null',
        'previous?': 'string | null',
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1UserInvitations: t.procedure
    .input(
      type(
        type({ type: "'PROJECT'", email: 'string', projectId: 'string', projectRole: 'string' }),
      ).or(
        type({
          type: "'PLATFORM'",
          email: 'string',
          platformRole: "'ADMIN' | 'MEMBER' | 'OPERATOR'",
        }),
      ),
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1UserInvitationsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1WorkerMachinesQueueMetrics: t.procedure
    .output(
      type({
        queues: type(
          type({ name: 'string', waiting: 'number', active: 'number', '+': 'reject' }),
        ).array(),
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TablesId: t.procedure
    .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
    .output(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TablesId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': 'string',
        'trigger?': "'ON_NEW_RECORD' | 'ON_UPDATE_RECORD'",
        'status?': "'ENABLED' | 'DISABLED'",
        'folderId?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TablesId: t.procedure
    .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Tables: t.procedure
    .input(
      type({
        projectId: 'string',
        'limit?': 'number',
        'cursor?': 'string',
        'name?': 'string',
        'externalIds?': 'string[]',
        'folderId?': 'string',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TablesIdTemplate: t.procedure
    .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TablesCount: t.procedure
    .input(type({ projectId: 'string', 'folderId?': 'string' }))
    .output(type('number'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TablesIdExport: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        fields: type(type({ id: 'string', name: 'string', '+': 'reject' })).array(),
        rows: type(type({ '[string]': 'string' })).array(),
        name: 'string',
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TablesIdWebhooks: t.procedure
    .input(
      type({
        id: 'string',
        events: type("'RECORD_CREATED' | 'RECORD_UPDATED' | 'RECORD_DELETED'").array(),
        webhookUrl: 'string',
        flowId: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TablesIdWebhooksWebhookId: t.procedure
    .input(type({ id: 'string', webhookId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1TablesIdClear: t.procedure
    .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1RecordsId: t.procedure
    .input(
      type({
        id: 'string',
        'cells?': type(type({ fieldId: 'string', value: 'string | null' })).array(),
        tableId: 'string',
        'agentUpdate?': 'boolean',
      }),
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Records: t.procedure
    .input(
      type({
        tableId: 'string',
        'limit?': 'number',
        'cursor?': 'string',
        'filters?': type(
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
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1Records: t.procedure
    .input(type({ tableId: 'string', ids: 'string[]' }))
    .output(
      type(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KnowledgeBaseFiles: t.procedure.input(type({ projectId: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1KnowledgeBaseFiles: t.procedure
    .input(type({ fileId: 'string', displayName: 'string' }))
    .output(type({ id: 'string', '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1KnowledgeBaseFilesUpload: t.procedure.input(type({ projectId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteV1KnowledgeBaseFilesId: t.procedure
    .input(type({ projectId: 'string', id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KnowledgeBaseFilesIdChunksCount: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1KnowledgeBaseFilesIdExtractChunks: t.procedure
    .input(type({ id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1KnowledgeBaseFilesIdStoreChunks: t.procedure
    .input(
      type({
        id: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1KnowledgeBaseFilesIdChunks: t.procedure
    .input(type({ 'embedded?': "'true' | 'false'", id: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1KnowledgeBaseFilesSearch: t.procedure
    .input(
      type({
        knowledgeBaseFileIds: 'string[]',
        queryEmbedding: type('number[]').and(type('unknown[] == 768')),
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'similarityThreshold?': 'number >= 0 & number <= 1',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TemplatesId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1TemplatesId: t.procedure
    .input(
      type({
        id: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1TemplatesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1TemplatesCategories: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1Templates: t.procedure
    .input(
      type({
        'type?': "'OFFICIAL' | 'SHARED' | 'CUSTOM'",
        'pieces?': 'string[]',
        'tags?': 'string[]',
        'search?': 'string',
        'category?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Templates: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1Projects: t.procedure
    .input(
      type({
        'externalId?': 'string',
        'externalUserId?': 'string',
        'limit?': 'number',
        'cursor?': 'string',
        'displayName?': 'string',
        'types?': type("'TEAM' | 'PERSONAL'").array(),
      }),
    )
    .output(
      type({
        data: type(ProjectSchema).array(),
        'next?': 'string | null',
        'previous?': 'string | null',
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Projects: t.procedure
    .input(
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
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectsId: t.procedure
    .input(
      type({
        id: 'string',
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
    )
    .output(ProjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1ProjectMembers: t.procedure
    .input(
      type({
        projectId: 'string',
        'projectRoleId?': 'string',
        'cursor?': 'string',
        'limit?': 'number',
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1ProjectMembersId: t.procedure
    .input(type({ id: 'string' }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1Pieces: t.procedure
    .input(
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
    )
    .output(type({ '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GitRepos: t.procedure
    .input(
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
    )
    .output(GitRepoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1EventDestinations: t.procedure
    .input(type({ 'cursor?': 'string', 'limit?': 'number' }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1ProjectRolesIdProjectMembers: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'limit?': 'number',
        id: type('string').and(/^[0-9a-zA-Z]{21}$/),
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ProjectReleases: t.procedure
    .input(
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
    )
    .output(ProjectReleaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1GlobalConnections: t.procedure
    .input(
      type({
        'cursor?': 'string',
        'scope?': "'PROJECT' | 'PLATFORM'",
        'pieceName?': 'string[]',
        'displayName?': 'string',
        'status?': type("'ACTIVE' | 'MISSING' | 'ERROR'").array(),
        'limit?': 'number',
      }),
    )
    .output(
      type({
        data: type(AppConnectionSchema).array(),
        'next?': 'string | null',
        'previous?': 'string | null',
        '+': 'reject',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GlobalConnections: t.procedure
    .input(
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
    )
    .output(AppConnectionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1GlobalConnectionsId: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-9a-zA-Z]{21}$/),
        displayName: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'projectIds?': 'string[]',
        'metadata?': type({ '[string]': 'unknown' }),
        'preSelectForNewProjects?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1GlobalConnectionsId: t.procedure
    .input(type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) }))
    .output(type('unknown'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1EmbedSubdomainAllowedEmbedOrigins: t.procedure
    .input(EmbeddingInputSchema)
    .output(type({ allowedEmbedOrigins: 'string[]', '+': 'reject' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsConversations: t.procedure
    .input(type({ 'cursor?': 'string', 'limit?': 'number.integer >= 1 & number.integer <= 100' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentsConversations: t.procedure
    .input(type({ 'title?': 'string | null', 'modelName?': 'string | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AgentsConversationsId: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AgentsConversationsId: t.procedure
    .input(type({ id: 'string', 'title?': 'string | null', 'modelName?': 'string | null' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AgentsConversationsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AgentsConversationsIdMessages: t.procedure.input(type({ id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1AgentsConversationsIdMessages: t.procedure
    .input(
      type({
        id: 'string',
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AgentsToolApprovalsGateId: t.procedure
    .input(type({ gateId: 'string', approved: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PlatformConfigurations: t.procedure
    .input(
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
    )
    .output(
      type({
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
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiProvidersConfigs: t.procedure
    .output(
      type(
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
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiProvidersConfigsIdModels: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type(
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
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiProvidersConfigsIdSuggestedModels: t.procedure
    .input(type({ id: 'string' }))
    .output(type('string[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiProvidersModelOptionsPlatform: t.procedure
    .input(type({ surface: "'flow' | 'agent' | 'chat'" }))
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AiProviders: t.procedure
    .input(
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
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AiProvidersIdRecheck: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({ status: "'active' | 'out_of_credits' | 'rejected' | 'unreachable'", '+': 'reject' }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AiProvidersId: t.procedure
    .input(
      type({
        id: 'string',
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
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AiProvidersId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1PlatformModelTiersAdmin: t.procedure
    .output(
      type(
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
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PlatformModelTiers: t.procedure
    .input(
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
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PlatformModelTiersReorder: t.procedure
    .input(
      type({
        tierIds: type(type(type('string').and(/^[0-9a-zA-Z]{21}$/)).array()).and(
          type('unknown[] >= 1'),
        ),
      }),
    )
    .output(
      type(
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
      ).array(),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1PlatformModelTiersId: t.procedure
    .input(
      type({
        id: type('string').and(/^[0-9a-zA-Z]{21}$/),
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
    )
    .output(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1PlatformModelTiersId: t.procedure
    .input(
      type({
        'replacedBy?': type('string').and(/^[0-9a-zA-Z]{21}$/),
        id: type('string').and(/^[0-9a-zA-Z]{21}$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiTools: t.procedure
    .output(
      type(
        type({
          id: 'string',
          capability: "'WEB_SEARCH' | 'WEB_SCRAPING' | 'IMAGE_GENERATION' | 'EMBEDDINGS'",
          provider: "'tavily' | 'firecrawl' | 'apify' | 'fal' | 'ai_provider'",
          config: type(type({ '[string]': 'unknown' })).or('null'),
          enabled: 'boolean',
          hasApiKey: 'boolean',
          '+': 'reject',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AiTools: t.procedure
    .input(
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
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AiToolsId: t.procedure
    .input(
      type({
        id: 'string',
        'provider?': "'tavily' | 'firecrawl' | 'apify' | 'fal' | 'ai_provider'",
        'auth?': type({
          apiKey: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
        }),
        'config?': type({ '[string]': 'unknown' }),
        'enabled?': 'boolean',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AiToolsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1AiUsageOverview: t.procedure
    .input(
      type({
        period: "'1h' | '6h' | '12h' | '24h' | '7d' | '30d' | '90d' | 'this-month' | 'last-month'",
        scope: "'all' | 'production' | 'testing'",
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiUsageItems: t.procedure
    .input(
      type({
        period: "'1h' | '6h' | '12h' | '24h' | '7d' | '30d' | '90d' | 'this-month' | 'last-month'",
        scope: "'all' | 'production' | 'testing'",
        dimension: "'project' | 'flow' | 'agent' | 'user' | 'key' | 'model'",
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AiUsageItemsDimensionId: t.procedure
    .input(
      type({
        period: "'1h' | '6h' | '12h' | '24h' | '7d' | '30d' | '90d' | 'this-month' | 'last-month'",
        scope: "'all' | 'production' | 'testing'",
        dimension: "'project' | 'flow' | 'agent' | 'user' | 'key' | 'model'",
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      }),
    )
    .output(
      type({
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
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
