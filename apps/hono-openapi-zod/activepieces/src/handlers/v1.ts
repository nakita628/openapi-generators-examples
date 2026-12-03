import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    describeRoute({
      tags: ['folders'],
      description: 'Create a new folder',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('json', z.object({ displayName: z.string(), projectId: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator('json', z.object({ displayName: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
                z.strictObject({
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
                        backupFiles: z
                          .union([z.record(z.string(), z.string()), z.null()])
                          .exactOptional(),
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
                    backupFiles: z
                      .union([z.record(z.string(), z.string()), z.null()])
                      .exactOptional(),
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
            },
          },
        },
      },
    }),
    validator(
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
                    backupFiles: z
                      .union([z.record(z.string(), z.string()), z.null()])
                      .exactOptional(),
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
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    validator('query', z.object({ versionId: z.string().exactOptional() })),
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
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    validator(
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
    describeRoute({
      tags: ['flows'],
      description: 'Delete a flow',
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(z.any()) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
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
                z.strictObject({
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
                                z.strictObject({
                                  options: z.array(z.strictObject({ value: z.string() })),
                                }),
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
                              rows: z.array(
                                z.array(z.strictObject({ fieldId: z.string(), value: z.string() })),
                              ),
                            }),
                            z.null(),
                          ])
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  status: z.enum(['PUBLISHED', 'ARCHIVED']),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    validator('query', z.object({ versionId: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/sample-data/test-step',
    describeRoute({
      tags: ['sample-data'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator(
      'json',
      z.object({ projectId: z.string(), flowVersionId: z.string(), stepName: z.string() }),
    ),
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
                z.strictObject({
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
                      flowVersion: z
                        .strictObject({ displayName: z.string().exactOptional() })
                        .exactOptional(),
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
                      failedStep: z
                        .strictObject({ name: z.string(), displayName: z.string() })
                        .exactOptional(),
                      stepNameToTest: z.string().exactOptional(),
                      archivedAt: z.union([z.string(), z.null()]).exactOptional(),
                      stepsCount: z.number().exactOptional(),
                    }),
                  ),
                  next: z.union([z.string(), z.null()]).exactOptional(),
                  previous: z.union([z.string(), z.null()]).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
                z.strictObject({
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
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
                z.strictObject({
                  data: z.array(AppConnectionSchema),
                  next: z.union([z.string(), z.null()]).exactOptional(),
                  previous: z.union([z.string(), z.null()]).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['app-connections'],
      description: 'Upsert an app connection based on the app name',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator(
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
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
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
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    validator(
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
    describeRoute({
      tags: ['app-connections'],
      description: 'Delete an app connection',
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(z.any()) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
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
                z.strictObject({
                  data: z.array(
                    z.strictObject({
                      firstName: z.string(),
                      lastName: z.string(),
                      email: z.string(),
                    }),
                  ),
                  next: z.union([z.string(), z.null()]).exactOptional(),
                  previous: z.union([z.string(), z.null()]).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('query', z.object({ projectId: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.any()) } },
        },
      },
    }),
    validator(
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
                z.strictObject({
                  authorizationUrl: z.string(),
                  codeVerifier: z.string().exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
                z.strictObject({
                  data: z.array(VariableSchema),
                  next: z.union([z.string(), z.null()]).exactOptional(),
                  previous: z.union([z.string(), z.null()]).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    validator(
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
    describeRoute({
      tags: ['variables'],
      description: 'Delete a project variable',
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(z.any()) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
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
                z.strictObject({
                  federatedAuthProviders: z
                    .union([
                      z.strictObject({
                        saml: z.union([z.strictObject({}), z.null()]).exactOptional(),
                      }),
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
                        record: z.strictObject({
                          type: z.literal('TXT'),
                          name: z.string(),
                          value: z.string(),
                        }),
                        createdAt: z.string(),
                      }),
                      z.null(),
                    ])
                    .exactOptional(),
                  emailAuthEnabled: z.boolean(),
                  pinnedPieces: z.array(z.string()),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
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
    validator('param', z.object({ projectId: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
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
    validator('param', z.object({ projectId: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    validator('json', z.object({ disabledTools: z.array(z.string()).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/mcp-server/rotate',
    describeRoute({
      tags: ['mcp'],
      description: 'Rotate the MCP server token',
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', z.object({ projectId: z.string() })),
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
    validator('json', z.object({ disabledTools: z.array(z.string()).exactOptional() })),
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
    validator(
      'json',
      z.object({ authRequestId: z.string(), projectId: z.string().exactOptional() }),
    ),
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
    validator('param', z.object({ projectId: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    validator(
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
                z.strictObject({
                  data: z.array(UserSchema),
                  next: z.union([z.string(), z.null()]).exactOptional(),
                  previous: z.union([z.string(), z.null()]).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
                z.strictObject({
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
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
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
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    validator(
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
    describeRoute({
      tags: ['users'],
      description: 'Delete user',
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(z.any()) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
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
                z.strictObject({
                  data: z.array(UserInvitationSchema),
                  next: z.union([z.string(), z.null()]).exactOptional(),
                  previous: z.union([z.string(), z.null()]).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
                z.strictObject({
                  id: z.string(),
                  created: z.string(),
                  updated: z.string(),
                  email: z.string(),
                  status: z.enum(['PENDING', 'ACCEPTED']),
                  type: z.enum(['PLATFORM', 'PROJECT']),
                  platformId: z.string(),
                  platformRole: z
                    .union([z.enum(['ADMIN', 'MEMBER', 'OPERATOR']), z.null()])
                    .exactOptional(),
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
  .delete(
    '/v1/user-invitations/:id',
    describeRoute({
      tags: ['user-invitations'],
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(z.any()) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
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
                z.strictObject({
                  queues: z.array(
                    z.strictObject({ name: z.string(), waiting: z.number(), active: z.number() }),
                  ),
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
                z.strictObject({
                  id: z.string(),
                  created: z.string(),
                  updated: z.string(),
                  name: z.string(),
                  folderId: z.union([z.string(), z.null()]).exactOptional(),
                  projectId: z.string(),
                  externalId: z.string(),
                  status: z.union([z.enum(['ENABLED', 'DISABLED']), z.null()]).exactOptional(),
                  trigger: z
                    .union([z.enum(['ON_NEW_RECORD', 'ON_UPDATE_RECORD']), z.null()])
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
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
    describeRoute({
      tags: ['tables'],
      description: 'Delete a table',
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(z.any()) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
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
                z.strictObject({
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
                      trigger: z
                        .union([z.enum(['ON_NEW_RECORD', 'ON_UPDATE_RECORD']), z.null()])
                        .exactOptional(),
                    }),
                  ),
                  next: z.union([z.string(), z.null()]).exactOptional(),
                  previous: z.union([z.string(), z.null()]).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
                z.strictObject({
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
                                z.strictObject({
                                  options: z.array(z.strictObject({ value: z.string() })),
                                }),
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
                              rows: z.array(
                                z.array(z.strictObject({ fieldId: z.string(), value: z.string() })),
                              ),
                            }),
                            z.null(),
                          ])
                          .exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  status: z.enum(['PUBLISHED', 'ARCHIVED']),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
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
          content: { 'application/json': { schema: resolver(z.number()) } },
        },
      },
    }),
    validator('query', z.object({ projectId: z.string(), folderId: z.string().exactOptional() })),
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
                z.strictObject({
                  fields: z.array(z.strictObject({ id: z.string(), name: z.string() })),
                  rows: z.array(z.record(z.string(), z.string())),
                  name: z.string(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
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
    describeRoute({
      tags: ['tables'],
      description: 'Delete a table webhook',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', z.object({ id: z.string(), webhookId: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.any()) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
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
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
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
                z.strictObject({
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
                z.array(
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
              ),
            },
          },
        },
      },
    }),
    validator('json', z.object({ tableId: z.string(), ids: z.array(z.string()) })),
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
    validator('query', z.object({ projectId: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.strictObject({ id: z.string() })) } },
        },
      },
    }),
    validator('json', z.object({ fileId: z.string(), displayName: z.string() })),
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
    validator('query', z.object({ projectId: z.string() })),
    validator(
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
    describeRoute({
      tags: ['knowledge-base'],
      description: 'Delete a knowledge base file and all its chunks',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ projectId: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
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
    describeRoute({
      tags: ['knowledge-base'],
      description: 'List chunks for a knowledge base file, optionally filtered by embedding status',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ embedded: z.enum(['true', 'false']).exactOptional() })),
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
      z.object({
        knowledgeBaseFileIds: z.array(z.string()),
        queryEmbedding: z.array(z.number()).length(768),
        limit: z.int().min(1).max(100).default(5).exactOptional(),
        similarityThreshold: z.number().min(0).max(1).exactOptional(),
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
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    validator(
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
  .delete(
    '/v1/templates/:id',
    describeRoute({
      tags: ['templates'],
      description: 'Delete a template.',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', z.object({ id: z.string() })),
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
    describeRoute({
      tags: ['templates'],
      description: 'Create a template.',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator(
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
    describeRoute({
      tags: ['projects'],
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  data: z.array(ProjectSchema),
                  next: z.union([z.string(), z.null()]).exactOptional(),
                  previous: z.union([z.string(), z.null()]).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    validator('param', z.object({ id: z.string() })),
    validator(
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
  .delete(
    '/v1/projects/:id',
    describeRoute({
      tags: ['projects'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', z.object({ id: z.string() })),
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
                z.strictObject({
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
  .delete(
    '/v1/project-members/:id',
    describeRoute({
      tags: ['project-members'],
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(z.any()) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.strictObject({})) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['event-destinations'],
      description: 'List event destinations',
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['project-members'],
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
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
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    validator(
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
    describeRoute({
      tags: ['global-connections'],
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                z.strictObject({
                  data: z.array(AppConnectionSchema),
                  next: z.union([z.string(), z.null()]).exactOptional(),
                  previous: z.union([z.string(), z.null()]).exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['global-connections'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    validator(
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
    describeRoute({
      tags: ['global-connections'],
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: { 'application/json': { schema: resolver(z.any()) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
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
              schema: resolver(z.strictObject({ allowedEmbedOrigins: z.array(z.string()) })),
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
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator(
      'json',
      z.object({
        title: z.union([z.string(), z.null()]).exactOptional(),
        modelName: z.union([z.string(), z.null()]).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/conversations/:id',
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations/:id',
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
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
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/conversations/:id/messages',
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations/:id/messages',
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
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
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', z.object({ gateId: z.string() })),
    validator('json', z.object({ approved: z.boolean() })),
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
                z.strictObject({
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
                z.array(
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
                      z.object({
                        resourceName: z.string(),
                        apiVersion: z.string().exactOptional(),
                      }),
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
                z.array(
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
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.array(z.string())) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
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
                z.strictObject({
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
              ),
            },
          },
        },
      },
    }),
    validator('query', z.object({ surface: z.enum(['flow', 'agent', 'chat']) })),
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
            },
          },
        },
      },
    }),
    validator(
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
                z.strictObject({
                  status: z.enum(['active', 'out_of_credits', 'rejected', 'unreachable']),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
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
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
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
  .delete(
    '/v1/ai-providers/:id',
    describeRoute({
      tags: ['ai-providers'],
      description: 'Delete an AI provider key. Fails while a tier still uses it.',
      security: [{ apiKey: [] }],
      responses: { '204': { description: 'Default Response' } },
    }),
    validator('param', z.object({ id: z.string() })),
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
                z.array(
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
                    replacedBy: z
                      .union([z.string().regex(/^[0-9a-zA-Z]{21}$/), z.null()])
                      .exactOptional(),
                  }),
                ),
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
                  replacedBy: z
                    .union([z.string().regex(/^[0-9a-zA-Z]{21}$/), z.null()])
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
                z.array(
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
                    replacedBy: z
                      .union([z.string().regex(/^[0-9a-zA-Z]{21}$/), z.null()])
                      .exactOptional(),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', z.object({ tierIds: z.array(z.string().regex(/^[0-9a-zA-Z]{21}$/)).min(1) })),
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
                  replacedBy: z
                    .union([z.string().regex(/^[0-9a-zA-Z]{21}$/), z.null()])
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    validator(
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
    describeRoute({
      tags: ['ai-model-tiers'],
      description: 'Delete a model tier.',
      security: [{ apiKey: [] }],
      responses: { '204': { description: 'Default Response' } },
    }),
    validator('param', z.object({ id: z.string().regex(/^[0-9a-zA-Z]{21}$/) })),
    validator(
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
                z.array(
                  z.strictObject({
                    id: z.string(),
                    capability: z.enum([
                      'WEB_SEARCH',
                      'WEB_SCRAPING',
                      'IMAGE_GENERATION',
                      'EMBEDDINGS',
                    ]),
                    provider: z.enum(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']),
                    config: z.union([z.record(z.string(), z.any()), z.null()]),
                    enabled: z.boolean(),
                    hasApiKey: z.boolean(),
                  }),
                ),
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
    describeRoute({
      tags: ['ai-capabilities'],
      description: 'Update an AI capability, for example to turn it back on with its saved key.',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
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
  .delete(
    '/v1/ai-tools/:id',
    describeRoute({
      tags: ['ai-capabilities'],
      description: 'Reset an AI capability so it falls back to the default AI provider.',
      security: [{ apiKey: [] }],
      responses: { '204': { description: 'Default Response' } },
    }),
    validator('param', z.object({ id: z.string() })),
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
                z.strictObject({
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
                      source: z.enum([
                        'flow-steps',
                        'agent-steps',
                        'agents',
                        'chat',
                        'knowledge-base',
                      ]),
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
                z.strictObject({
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
                z.strictObject({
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
                        source: z.enum([
                          'flow-steps',
                          'agent-steps',
                          'agents',
                          'chat',
                          'knowledge-base',
                        ]),
                        spendUsd: z.number(),
                      }),
                    )
                    .exactOptional(),
                  runs: z.number().exactOptional(),
                  reportedUsd: z.number().exactOptional(),
                  estimatedUsd: z.number().exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        dimension: z.enum(['project', 'flow', 'agent', 'user', 'key', 'model']),
        id: z.string().min(1).max(512),
      }),
    ),
    validator(
      'query',
      z.object({
        period: z.enum(['1h', '6h', '12h', '24h', '7d', '30d', '90d', 'this-month', 'last-month']),
        scope: z.enum(['all', 'production', 'testing']),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
