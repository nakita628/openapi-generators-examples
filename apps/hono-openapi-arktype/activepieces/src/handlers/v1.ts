import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EmbeddingInputSchema,
  UserSchema,
  UserInvitationSchema,
  ProjectSchema,
  FlowRunSchema,
  AppConnectionSchema,
  GitRepoSchema,
  ProjectReleaseSchema,
  VariableSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/folders',
    describeRoute({
      tags: ['folders'],
      description: 'List folders',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator(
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
    describeRoute({
      tags: ['folders'],
      description: 'Create a new folder',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('json', type({ displayName: 'string', projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/folders/:id',
    describeRoute({
      tags: ['folders'],
      description: 'Get a folder by id',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/folders/:id',
    describeRoute({
      tags: ['folders'],
      description: 'Update an existing folder',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ displayName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/folders/:id',
    describeRoute({
      tags: ['folders'],
      description: 'Delete a folder',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows',
    describeRoute({
      tags: ['flows'],
      description: 'List flows',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['flows'],
      description: 'Create a flow',
      security: [{ apiKey: [] }],
      responses: {
        '201': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['flows'],
      description: 'Get a flow by id',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    validator('query', type({ 'versionId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flows/:id',
    describeRoute({
      tags: ['flows'],
      description: 'Apply an operation to a flow',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    validator(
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
    describeRoute({
      tags: ['flows'],
      description: 'Delete a flow',
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(type('unknown')) } },
        },
      },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/flows/:id/template',
    describeRoute({
      tags: ['flows'],
      description: 'Export flow as template',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
                            type(
                              type({ fieldId: 'string', value: 'string', '+': 'reject' }),
                            ).array(),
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
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    validator('query', type({ 'versionId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sample-data/test-step',
    describeRoute({
      tags: ['sample-data'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('json', type({ projectId: 'string', flowVersionId: 'string', stepName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/sample-data',
    describeRoute({
      tags: ['sample-data'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator(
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
    describeRoute({
      tags: ['flow-runs'],
      description: 'List Flow Runs',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['flow-runs'],
      description: 'Count Flow Runs by Status',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['flow-runs'],
      description: 'Get Flow Run',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(FlowRunSchema) } },
        },
      },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/flow-runs/cancel',
    describeRoute({
      tags: ['flow-runs'],
      description: 'Cancel multiple paused/queued flow runs',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator(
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
    describeRoute({
      tags: ['app-connections'],
      description: 'List app connections',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  data: type(AppConnectionSchema).array(),
                  'next?': 'string | null',
                  'previous?': 'string | null',
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['app-connections'],
      description: 'Upsert an app connection based on the app name',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator(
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
    describeRoute({
      tags: ['app-connections'],
      description: 'Get an app connection by id',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(AppConnectionSchema) } },
        },
      },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/app-connections/:id',
    describeRoute({
      tags: ['app-connections'],
      description: 'Update an app connection value',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    validator(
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
    describeRoute({
      tags: ['app-connections'],
      description: 'Delete an app connection',
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(type('unknown')) } },
        },
      },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/app-connections/owners',
    describeRoute({
      tags: ['app-connections'],
      description: 'List app connection owners',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  data: type(
                    type({
                      firstName: 'string',
                      lastName: 'string',
                      email: 'string',
                      '+': 'reject',
                    }),
                  ).array(),
                  'next?': 'string | null',
                  'previous?': 'string | null',
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('query', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/app-connections/replace',
    describeRoute({
      tags: ['app-connections'],
      description: 'Replace app connections',
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(type('unknown')) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['app-connections'],
      description: 'Get OAuth2 authorization URL',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                type({ authorizationUrl: 'string', 'codeVerifier?': 'string', '+': 'reject' }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['variables'],
      description: 'List project variables',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  data: type(VariableSchema).array(),
                  'next?': 'string | null',
                  'previous?': 'string | null',
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['variables'],
      description:
        'Create a project variable. Fails if a variable with the same name already exists.',
      security: [{ apiKey: [] }],
      responses: {
        '201': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(VariableSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['variables'],
      description: 'Update a project variable value or metadata. Name cannot be changed.',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(VariableSchema) } },
        },
      },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    validator(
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
    describeRoute({
      tags: ['variables'],
      description: 'Delete a project variable',
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(type('unknown')) } },
        },
      },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/platforms/:id',
    describeRoute({
      tags: ['platforms'],
      description: 'Get a platform by id',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
                    'dedicatedWorkers?': type(
                      type({ trustedEnvironment: 'boolean', '+': 'reject' }),
                    ).or('null'),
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
                      record: type({
                        type: "'TXT'",
                        name: 'string',
                        value: 'string',
                        '+': 'reject',
                      }),
                      createdAt: 'string',
                      '+': 'reject',
                    }),
                  ).or('null'),
                  emailAuthEnabled: 'boolean',
                  pinnedPieces: 'string[]',
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/projects/:projectId/mcp-server',
    describeRoute({
      tags: ['mcp'],
      description: 'Get an MCP server by ID',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ projectId: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/mcp-server',
    describeRoute({
      tags: ['mcp'],
      description: 'Update the project MCP server configuration',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ projectId: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    validator('json', type({ 'disabledTools?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/mcp-server/rotate',
    describeRoute({
      tags: ['mcp'],
      description: 'Rotate the MCP server token',
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/mcp-server',
    describeRoute({
      tags: ['mcp'],
      description: 'Get the platform MCP server configuration',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mcp-server',
    describeRoute({
      tags: ['mcp'],
      description: 'Update the platform MCP server configuration',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('json', type({ 'disabledTools?': 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mcp-server/rotate',
    describeRoute({
      tags: ['mcp'],
      description: 'Rotate the platform MCP server token',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mcp-oauth/approve',
    describeRoute({
      tags: ['mcp-oauth'],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('json', type({ authRequestId: 'string', 'projectId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/agent-tools/mcp/validate',
    describeRoute({
      tags: ['agent'],
      description:
        'Probe an external MCP server configured as an agent tool and return its tool names. The outbound call is routed through the SSRF-filtered safeHttp axios; all failure modes collapse to a single generic error so the response cannot be used for port or network reconnaissance.',
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ projectId: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    validator(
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
    describeRoute({
      tags: ['users'],
      description: 'List users',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  data: type(UserSchema).array(),
                  'next?': 'string | null',
                  'previous?': 'string | null',
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['users'],
      description: 'Get a user by id',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/users/:id',
    describeRoute({
      tags: ['users'],
      description: 'Update user',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(UserSchema) } },
        },
      },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    validator(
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
    describeRoute({
      tags: ['users'],
      description: 'Delete user',
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(type('unknown')) } },
        },
      },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user-invitations',
    describeRoute({
      tags: ['user-invitations'],
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  data: type(UserInvitationSchema).array(),
                  'next?': 'string | null',
                  'previous?': 'string | null',
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['user-invitations'],
      description:
        'Send a user invitation to a user. If the user already has an invitation, the invitation will be updated.',
      security: [{ apiKey: [] }],
      responses: {
        '201': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
  .delete(
    '/v1/user-invitations/:id',
    describeRoute({
      tags: ['user-invitations'],
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(type('unknown')) } },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/worker-machines/queue-metrics',
    describeRoute({
      tags: ['worker-machines'],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  queues: type(
                    type({ name: 'string', waiting: 'number', active: 'number', '+': 'reject' }),
                  ).array(),
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tables/:id',
    describeRoute({
      tags: ['tables'],
      description: 'Get a table by id',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tables/:id',
    describeRoute({
      tags: ['tables'],
      description: 'Update a table',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      tags: ['tables'],
      description: 'Delete a table',
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(type('unknown')) } },
        },
      },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tables',
    describeRoute({
      tags: ['tables'],
      description: 'List tables',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['tables'],
      description: 'Export table as template',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
                            type(
                              type({ fieldId: 'string', value: 'string', '+': 'reject' }),
                            ).array(),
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
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tables/count',
    describeRoute({
      tags: ['tables'],
      description: 'Count tables',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(type('number')) } },
        },
      },
    }),
    validator('query', type({ projectId: 'string', 'folderId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/tables/:id/export',
    describeRoute({
      tags: ['tables'],
      description: 'Export a table',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  fields: type(type({ id: 'string', name: 'string', '+': 'reject' })).array(),
                  rows: type(type({ '[string]': 'string' })).array(),
                  name: 'string',
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tables/:id/webhooks',
    describeRoute({
      tags: ['tables'],
      description: 'Create a table webhook',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      tags: ['tables'],
      description: 'Delete a table webhook',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string', webhookId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/tables/:id/clear',
    describeRoute({
      tags: ['tables'],
      description: 'Clear all records from a table',
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(type('unknown')) } },
        },
      },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/records/:id',
    describeRoute({
      tags: ['records'],
      description: 'Update a record',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      tags: ['records'],
      description: 'List records',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['records'],
      description: 'Delete records',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator('json', type({ tableId: 'string', ids: 'string[]' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/knowledge-base/files',
    describeRoute({
      tags: ['knowledge-base'],
      description: 'List knowledge base files for the project',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('query', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files',
    describeRoute({
      tags: ['knowledge-base'],
      description: 'Register a file for knowledge base ingestion',
      security: [{ apiKey: [] }],
      responses: {
        '201': {
          description: 'Default Response',
          content: {
            'application/json': { schema: resolver(type({ id: 'string', '+': 'reject' })) },
          },
        },
      },
    }),
    validator('json', type({ fileId: 'string', displayName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/upload',
    describeRoute({
      tags: ['knowledge-base'],
      description: 'Upload a file and create a knowledge base file record',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('query', type({ projectId: 'string' })),
    validator(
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
    describeRoute({
      tags: ['knowledge-base'],
      description: 'Delete a knowledge base file and all its chunks',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ projectId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/knowledge-base/files/:id/chunks/count',
    describeRoute({
      tags: ['knowledge-base'],
      description: 'Get the number of chunks for a knowledge base file',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/:id/extract-chunks',
    describeRoute({
      tags: ['knowledge-base'],
      description: 'Extract text chunks from a knowledge base file',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/:id/store-chunks',
    describeRoute({
      tags: ['knowledge-base'],
      description:
        'Store or update chunks for a knowledge base file. Provide id to update existing chunks, or content to create new ones.',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      tags: ['knowledge-base'],
      description: 'List chunks for a knowledge base file, optionally filtered by embedding status',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    validator('query', type({ 'embedded?': "'true' | 'false'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/knowledge-base/files/search',
    describeRoute({
      tags: ['knowledge-base'],
      description: 'Search knowledge base using vector similarity',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator(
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
  .get(
    '/v1/templates/:id',
    describeRoute({
      tags: ['templates'],
      description: 'Get a template.',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/templates/:id',
    describeRoute({
      tags: ['templates'],
      description: 'Update a template.',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/v1/templates/:id',
    describeRoute({
      tags: ['templates'],
      description: 'Delete a template.',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/templates/categories',
    describeRoute({
      tags: ['templates'],
      description: 'Get categories of templates.',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/templates',
    describeRoute({
      tags: ['templates'],
      description: 'List templates.',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator(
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
    describeRoute({
      tags: ['templates'],
      description: 'Create a template.',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator(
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
    describeRoute({
      tags: ['projects'],
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  data: type(ProjectSchema).array(),
                  'next?': 'string | null',
                  'previous?': 'string | null',
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['projects'],
      security: [{ apiKey: [] }],
      responses: {
        '201': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(ProjectSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['projects'],
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(ProjectSchema) } },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/v1/projects/:id',
    describeRoute({
      tags: ['projects'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/project-members',
    describeRoute({
      tags: ['project-members'],
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
  .delete(
    '/v1/project-members/:id',
    describeRoute({
      tags: ['project-members'],
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(type('unknown')) } },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/pieces',
    describeRoute({
      summary: 'Add a piece to a platform',
      tags: ['pieces'],
      description: 'Add a piece to a platform',
      security: [{ apiKey: [] }],
      responses: {
        '201': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(type({ '+': 'reject' })) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['git-repos'],
      description: 'Upsert a git repository information for a project.',
      responses: {
        '201': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(GitRepoSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['event-destinations'],
      description: 'List event destinations',
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['project-members'],
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    validator(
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
    describeRoute({
      tags: ['project-releases'],
      security: [{ apiKey: [] }],
      responses: {
        '201': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(ProjectReleaseSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['global-connections'],
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  data: type(AppConnectionSchema).array(),
                  'next?': 'string | null',
                  'previous?': 'string | null',
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['global-connections'],
      security: [{ apiKey: [] }],
      responses: {
        '201': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(AppConnectionSchema) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['global-connections'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    validator(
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
    describeRoute({
      tags: ['global-connections'],
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(type('unknown')) } },
        },
      },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/embed-subdomain/allowed-embed-origins',
    describeRoute({
      tags: ['embedding'],
      description:
        'Add origins to the list allowed to embed this platform in an iframe. Existing origins are preserved; duplicates are ignored.',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(type({ allowedEmbedOrigins: 'string[]', '+': 'reject' })),
            },
          },
        },
      },
    }),
    validator('json', EmbeddingInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/conversations',
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator(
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
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('json', type({ 'title?': 'string | null', 'modelName?': 'string | null' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/conversations/:id',
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations/:id',
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', type({ 'title?': 'string | null', 'modelName?': 'string | null' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/agents/conversations/:id',
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/conversations/:id/messages',
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations/:id/messages',
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ gateId: 'string' })),
    validator('json', type({ approved: 'boolean' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/platform-configurations',
    describeRoute({
      tags: ['platform-configuration'],
      description:
        'Update platform settings, including the default chat model and whether specific AI models are visible to builders.',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
  .get(
    '/v1/ai-providers/configs',
    describeRoute({
      tags: ['ai-providers'],
      description:
        'List the AI provider keys connected to the platform. Secrets are never returned.',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
                                      ).or(
                                        type({ resourceName: 'string', 'apiVersion?': 'string' }),
                                      ),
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
                                          [...data].length >= 1 ||
                                          ctx.mustBe('at least 1 character'),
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
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-providers/configs/:id/models',
    describeRoute({
      tags: ['ai-providers'],
      description: 'List the models an AI provider key can run.',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-providers/configs/:id/suggested-models',
    describeRoute({
      tags: ['ai-providers'],
      description:
        'Suggest model ids for a key whose provider has no model list (Other, OpenAI compatible).',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(type('string[]')) } },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-providers/model-options/platform',
    describeRoute({
      tags: ['ai-providers'],
      description:
        'List every model the platform can offer for a surface (chat or flows), grouped by key.',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator('query', type({ surface: "'flow' | 'agent' | 'chat'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ai-providers',
    describeRoute({
      tags: ['ai-providers'],
      description:
        'Connect a new AI provider key. The credentials are checked with the provider before saving.',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
  .post(
    '/v1/ai-providers/:id/recheck',
    describeRoute({
      tags: ['ai-providers'],
      description: 'Check an AI provider key against its provider again and return its status.',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  status: "'active' | 'out_of_credits' | 'rejected' | 'unreachable'",
                  '+': 'reject',
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ai-providers/:id',
    describeRoute({
      tags: ['ai-providers'],
      description:
        'Update an AI provider key: its name, credentials, model scope or project access.',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/v1/ai-providers/:id',
    describeRoute({
      tags: ['ai-providers'],
      description: 'Delete an AI provider key. Fails while a tier still uses it.',
      security: [{ apiKey: [] }],
      responses: { '204': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/platform-model-tiers/admin',
    describeRoute({
      tags: ['ai-model-tiers'],
      description: 'List the platform model tiers with their main model and fallbacks.',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    id: 'string',
                    created: 'string',
                    updated: 'string',
                    platformId: type('string').and(/^[0-9a-zA-Z]{21}$/),
                    name: 'string',
                    emoji: 'string',
                    'description?': 'string | null',
                    position:
                      'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
                    entries: type(
                      type({
                        configId: type('string').and(/^[0-9a-zA-Z]{21}$/),
                        modelId: type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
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
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/platform-model-tiers',
    describeRoute({
      tags: ['ai-model-tiers'],
      description: 'Create a model tier: a named main model with fallbacks that builders pick.',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: 'string',
                  created: 'string',
                  updated: 'string',
                  platformId: type('string').and(/^[0-9a-zA-Z]{21}$/),
                  name: 'string',
                  emoji: 'string',
                  'description?': 'string | null',
                  position:
                    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
                  entries: type(
                    type({
                      configId: type('string').and(/^[0-9a-zA-Z]{21}$/),
                      modelId: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['ai-model-tiers'],
      description: 'Set the order tiers appear in for builders.',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    id: 'string',
                    created: 'string',
                    updated: 'string',
                    platformId: type('string').and(/^[0-9a-zA-Z]{21}$/),
                    name: 'string',
                    emoji: 'string',
                    'description?': 'string | null',
                    position:
                      'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
                    entries: type(
                      type({
                        configId: type('string').and(/^[0-9a-zA-Z]{21}$/),
                        modelId: type('string')
                          .narrow(
                            (data, ctx) =>
                              [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                          )
                          .narrow(
                            (data, ctx) =>
                              [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['ai-model-tiers'],
      description: 'Update a model tier: its name, models, fallbacks or default flags.',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                type({
                  id: 'string',
                  created: 'string',
                  updated: 'string',
                  platformId: type('string').and(/^[0-9a-zA-Z]{21}$/),
                  name: 'string',
                  emoji: 'string',
                  'description?': 'string | null',
                  position:
                    'number.integer >= -9007199254740991 & number.integer <= 9007199254740991',
                  entries: type(
                    type({
                      configId: type('string').and(/^[0-9a-zA-Z]{21}$/),
                      modelId: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                        )
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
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
              ),
            },
          },
        },
      },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    validator(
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
    describeRoute({
      tags: ['ai-model-tiers'],
      description: 'Delete a model tier.',
      security: [{ apiKey: [] }],
      responses: { '204': { description: 'Default Response' } },
    }),
    validator('param', type({ id: type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    validator('query', type({ 'replacedBy?': type('string').and(/^[0-9a-zA-Z]{21}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-tools',
    describeRoute({
      tags: ['ai-capabilities'],
      description:
        'List the configured AI capabilities (web search, web scraping, image generation, embeddings). Secrets are never returned.',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/ai-tools',
    describeRoute({
      tags: ['ai-capabilities'],
      description:
        'Set up an AI capability with a service API key or one of your AI provider keys.',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator(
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
    describeRoute({
      tags: ['ai-capabilities'],
      description: 'Update an AI capability, for example to turn it back on with its saved key.',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    validator(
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
  .delete(
    '/v1/ai-tools/:id',
    describeRoute({
      tags: ['ai-capabilities'],
      description: 'Reset an AI capability so it falls back to the default AI provider.',
      security: [{ apiKey: [] }],
      responses: { '204': { description: 'Default Response' } },
    }),
    validator('param', type({ id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/ai-usage/overview',
    describeRoute({
      tags: ['ai-usage'],
      description: 'AI spend and calls for a period, with totals, trend and top items.',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['ai-usage'],
      description: 'AI spend broken down by project, flow, agent, user, key or model.',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['ai-usage'],
      description: 'AI spend for one project, flow, agent, user, key or model.',
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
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
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      type({
        dimension: "'project' | 'flow' | 'agent' | 'user' | 'key' | 'model'",
        id: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      }),
    ),
    validator(
      'query',
      type({
        period: "'1h' | '6h' | '12h' | '24h' | '7d' | '30d' | '90d' | 'this-month' | 'last-month'",
        scope: "'all' | 'production' | 'testing'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
