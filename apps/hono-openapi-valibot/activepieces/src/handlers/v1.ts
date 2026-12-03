import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    describeRoute({
      tags: ['folders'],
      description: 'Create a new folder',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('json', v.object({ displayName: v.string(), projectId: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator('json', v.object({ displayName: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
                v.strictObject({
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
                              pieceVersion: v.pipe(
                                v.string(),
                                v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                              ),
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
                        backupFiles: v.optional(
                          v.union([v.record(v.string(), v.string()), v.null()]),
                        ),
                        notes: v.array(
                          v.strictObject({
                            id: v.string(),
                            content: v.string(),
                            ownerId: v.optional(v.union([v.string(), v.null()])),
                            color: v.picklist([
                              'orange',
                              'red',
                              'green',
                              'blue',
                              'purple',
                              'yellow',
                            ]),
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
                          pieceVersion: v.pipe(
                            v.string(),
                            v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                          ),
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
            },
          },
        },
      },
    }),
    validator(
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
                          pieceVersion: v.pipe(
                            v.string(),
                            v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                          ),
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
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    validator('query', v.partial(v.object({ versionId: v.string() }))),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    validator(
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
    describeRoute({
      tags: ['flows'],
      description: 'Delete a flow',
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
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
                v.strictObject({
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
                              pieceVersion: v.pipe(
                                v.string(),
                                v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                              ),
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
                              color: v.picklist([
                                'orange',
                                'red',
                                'green',
                                'blue',
                                'purple',
                                'yellow',
                              ]),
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
                                v.strictObject({
                                  options: v.array(v.strictObject({ value: v.string() })),
                                }),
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
                              rows: v.array(
                                v.array(v.strictObject({ fieldId: v.string(), value: v.string() })),
                              ),
                            }),
                            v.null(),
                          ]),
                        ),
                      }),
                    ),
                  ),
                  status: v.picklist(['PUBLISHED', 'ARCHIVED']),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    validator('query', v.partial(v.object({ versionId: v.string() }))),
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
      v.object({ projectId: v.string(), flowVersionId: v.string(), stepName: v.string() }),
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
                v.strictObject({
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
                      flowVersion: v.optional(
                        v.partial(v.strictObject({ displayName: v.string() })),
                      ),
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
                      failedStep: v.optional(
                        v.strictObject({ name: v.string(), displayName: v.string() }),
                      ),
                      stepNameToTest: v.optional(v.string()),
                      archivedAt: v.optional(v.union([v.string(), v.null()])),
                      stepsCount: v.optional(v.number()),
                    }),
                  ),
                  next: v.optional(v.union([v.string(), v.null()])),
                  previous: v.optional(v.union([v.string(), v.null()])),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
                v.strictObject({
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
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
                v.strictObject({
                  data: v.array(AppConnectionSchema),
                  next: v.optional(v.union([v.string(), v.null()])),
                  previous: v.optional(v.union([v.string(), v.null()])),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['app-connections'],
      description: 'Upsert an app connection based on the app name',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator(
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
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    validator(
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
    describeRoute({
      tags: ['app-connections'],
      description: 'Delete an app connection',
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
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
                v.strictObject({
                  data: v.array(
                    v.strictObject({
                      firstName: v.string(),
                      lastName: v.string(),
                      email: v.string(),
                    }),
                  ),
                  next: v.optional(v.union([v.string(), v.null()])),
                  previous: v.optional(v.union([v.string(), v.null()])),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('query', v.object({ projectId: v.string() })),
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
          content: {
            'application/json': {
              schema: resolver(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)),
            },
          },
        },
      },
    }),
    validator(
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
                v.strictObject({
                  authorizationUrl: v.string(),
                  codeVerifier: v.optional(v.string()),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
                v.strictObject({
                  data: v.array(VariableSchema),
                  next: v.optional(v.union([v.string(), v.null()])),
                  previous: v.optional(v.union([v.string(), v.null()])),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    validator(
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
    describeRoute({
      tags: ['variables'],
      description: 'Delete a project variable',
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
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
                v.strictObject({
                  federatedAuthProviders: v.optional(
                    v.union([
                      v.partial(
                        v.strictObject({
                          saml: v.union([v.partial(v.strictObject({})), v.null()]),
                        }),
                      ),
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
                        record: v.strictObject({
                          type: v.literal('TXT'),
                          name: v.string(),
                          value: v.string(),
                        }),
                        createdAt: v.string(),
                      }),
                      v.null(),
                    ]),
                  ),
                  emailAuthEnabled: v.boolean(),
                  pinnedPieces: v.array(v.string()),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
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
    validator('param', v.object({ projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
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
    validator('param', v.object({ projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    validator('json', v.partial(v.object({ disabledTools: v.array(v.string()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/mcp-server/rotate',
    describeRoute({
      tags: ['mcp'],
      description: 'Rotate the MCP server token',
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', v.object({ projectId: v.string() })),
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
    validator('json', v.partial(v.object({ disabledTools: v.array(v.string()) }))),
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
    validator('json', v.object({ authRequestId: v.string(), projectId: v.optional(v.string()) })),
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
    validator('param', v.object({ projectId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    validator(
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
                v.strictObject({
                  data: v.array(UserSchema),
                  next: v.optional(v.union([v.string(), v.null()])),
                  previous: v.optional(v.union([v.string(), v.null()])),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
                v.strictObject({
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
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    validator(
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
    describeRoute({
      tags: ['users'],
      description: 'Delete user',
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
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
                v.strictObject({
                  data: v.array(UserInvitationSchema),
                  next: v.optional(v.union([v.string(), v.null()])),
                  previous: v.optional(v.union([v.string(), v.null()])),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
                v.strictObject({
                  id: v.string(),
                  created: v.string(),
                  updated: v.string(),
                  email: v.string(),
                  status: v.picklist(['PENDING', 'ACCEPTED']),
                  type: v.picklist(['PLATFORM', 'PROJECT']),
                  platformId: v.string(),
                  platformRole: v.optional(
                    v.union([v.picklist(['ADMIN', 'MEMBER', 'OPERATOR']), v.null()]),
                  ),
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
  .delete(
    '/v1/user-invitations/:id',
    describeRoute({
      tags: ['user-invitations'],
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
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
                v.strictObject({
                  queues: v.array(
                    v.strictObject({ name: v.string(), waiting: v.number(), active: v.number() }),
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
                v.strictObject({
                  id: v.string(),
                  created: v.string(),
                  updated: v.string(),
                  name: v.string(),
                  folderId: v.optional(v.union([v.string(), v.null()])),
                  projectId: v.string(),
                  externalId: v.string(),
                  status: v.optional(v.union([v.picklist(['ENABLED', 'DISABLED']), v.null()])),
                  trigger: v.optional(
                    v.union([v.picklist(['ON_NEW_RECORD', 'ON_UPDATE_RECORD']), v.null()]),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    describeRoute({
      tags: ['tables'],
      description: 'Delete a table',
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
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
                v.strictObject({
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
                      trigger: v.optional(
                        v.union([v.picklist(['ON_NEW_RECORD', 'ON_UPDATE_RECORD']), v.null()]),
                      ),
                    }),
                  ),
                  next: v.optional(v.union([v.string(), v.null()])),
                  previous: v.optional(v.union([v.string(), v.null()])),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
                v.strictObject({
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
                              pieceVersion: v.pipe(
                                v.string(),
                                v.regex(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                              ),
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
                              color: v.picklist([
                                'orange',
                                'red',
                                'green',
                                'blue',
                                'purple',
                                'yellow',
                              ]),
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
                                v.strictObject({
                                  options: v.array(v.strictObject({ value: v.string() })),
                                }),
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
                              rows: v.array(
                                v.array(v.strictObject({ fieldId: v.string(), value: v.string() })),
                              ),
                            }),
                            v.null(),
                          ]),
                        ),
                      }),
                    ),
                  ),
                  status: v.picklist(['PUBLISHED', 'ARCHIVED']),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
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
          content: { 'application/json': { schema: resolver(v.number()) } },
        },
      },
    }),
    validator('query', v.object({ projectId: v.string(), folderId: v.optional(v.string()) })),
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
                v.strictObject({
                  fields: v.array(v.strictObject({ id: v.string(), name: v.string() })),
                  rows: v.array(v.record(v.string(), v.string())),
                  name: v.string(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    describeRoute({
      tags: ['tables'],
      description: 'Delete a table webhook',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', v.object({ id: v.string(), webhookId: v.string() })),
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
          content: {
            'application/json': {
              schema: resolver(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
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
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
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
                v.strictObject({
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
                v.array(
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
              ),
            },
          },
        },
      },
    }),
    validator('json', v.object({ tableId: v.string(), ids: v.array(v.string()) })),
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
    validator('query', v.object({ projectId: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.strictObject({ id: v.string() })) } },
        },
      },
    }),
    validator('json', v.object({ fileId: v.string(), displayName: v.string() })),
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
    validator('query', v.object({ projectId: v.string() })),
    validator(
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
    describeRoute({
      tags: ['knowledge-base'],
      description: 'Delete a knowledge base file and all its chunks',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('query', v.object({ projectId: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
    describeRoute({
      tags: ['knowledge-base'],
      description: 'List chunks for a knowledge base file, optionally filtered by embedding status',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('query', v.partial(v.object({ embedded: v.picklist(['true', 'false']) }))),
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
      v.object({
        knowledgeBaseFileIds: v.array(v.string()),
        queryEmbedding: v.pipe(v.array(v.number()), v.length(768)),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 5),
        similarityThreshold: v.optional(v.pipe(v.number(), v.minValue(0), v.maxValue(1))),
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
    validator('param', v.object({ id: v.string() })),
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
  .delete(
    '/v1/templates/:id',
    describeRoute({
      tags: ['templates'],
      description: 'Delete a template.',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', v.object({ id: v.string() })),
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
    describeRoute({
      tags: ['templates'],
      description: 'Create a template.',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator(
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
    describeRoute({
      tags: ['projects'],
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  data: v.array(ProjectSchema),
                  next: v.optional(v.union([v.string(), v.null()])),
                  previous: v.optional(v.union([v.string(), v.null()])),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    validator('param', v.object({ id: v.string() })),
    validator(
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
  .delete(
    '/v1/projects/:id',
    describeRoute({
      tags: ['projects'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', v.object({ id: v.string() })),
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
                v.strictObject({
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
  .delete(
    '/v1/project-members/:id',
    describeRoute({
      tags: ['project-members'],
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.partial(v.strictObject({}))) } },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['event-destinations'],
      description: 'List event destinations',
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['project-members'],
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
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
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    validator(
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
    describeRoute({
      tags: ['global-connections'],
      security: [{ apiKey: [] }],
      responses: {
        '200': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(
                v.strictObject({
                  data: v.array(AppConnectionSchema),
                  next: v.optional(v.union([v.string(), v.null()])),
                  previous: v.optional(v.union([v.string(), v.null()])),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
    describeRoute({
      tags: ['global-connections'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    validator(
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
    describeRoute({
      tags: ['global-connections'],
      security: [{ apiKey: [] }],
      responses: {
        '204': {
          description: 'Default Response',
          content: {
            'application/json': {
              schema: resolver(v.custom<unknown>((input) => !v.safeParse(v.any(), input).success)),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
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
              schema: resolver(v.strictObject({ allowedEmbedOrigins: v.array(v.string()) })),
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
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator(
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
  .get(
    '/v1/agents/conversations/:id',
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations/:id',
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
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
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/conversations/:id/messages',
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', v.object({ id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations/:id/messages',
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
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
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', v.object({ gateId: v.string() })),
    validator('json', v.object({ approved: v.boolean() })),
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
                v.strictObject({
                  id: v.string(),
                  created: v.string(),
                  updated: v.string(),
                  platformId: v.string(),
                  isProductTelemetryEnabled: v.boolean(),
                  isInfraSetupTelemetryEnabled: v.boolean(),
                  maxBarrierSignals: v.pipe(
                    v.number(),
                    v.integer(),
                    v.minValue(1),
                    v.maxValue(10000),
                  ),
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
                v.array(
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
                v.array(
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
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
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
          content: { 'application/json': { schema: resolver(v.array(v.string())) } },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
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
                v.strictObject({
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
              ),
            },
          },
        },
      },
    }),
    validator('query', v.object({ surface: v.picklist(['flow', 'agent', 'chat']) })),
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
            },
          },
        },
      },
    }),
    validator(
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
                v.strictObject({
                  status: v.picklist(['active', 'out_of_credits', 'rejected', 'unreachable']),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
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
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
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
  .delete(
    '/v1/ai-providers/:id',
    describeRoute({
      tags: ['ai-providers'],
      description: 'Delete an AI provider key. Fails while a tier still uses it.',
      security: [{ apiKey: [] }],
      responses: { '204': { description: 'Default Response' } },
    }),
    validator('param', v.object({ id: v.string() })),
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
                v.array(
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
                    replacedBy: v.optional(
                      v.union([v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)), v.null()]),
                    ),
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
                  replacedBy: v.optional(
                    v.union([v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)), v.null()]),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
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
                v.array(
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
                    replacedBy: v.optional(
                      v.union([v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)), v.null()]),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      v.object({
        tierIds: v.pipe(v.array(v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/))), v.minLength(1)),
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
                  replacedBy: v.optional(
                    v.union([v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)), v.null()]),
                  ),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    validator(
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
    describeRoute({
      tags: ['ai-model-tiers'],
      description: 'Delete a model tier.',
      security: [{ apiKey: [] }],
      responses: { '204': { description: 'Default Response' } },
    }),
    validator('param', v.object({ id: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
    validator(
      'query',
      v.partial(v.object({ replacedBy: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]{21}$/)) })),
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
                v.array(
                  v.strictObject({
                    id: v.string(),
                    capability: v.picklist([
                      'WEB_SEARCH',
                      'WEB_SCRAPING',
                      'IMAGE_GENERATION',
                      'EMBEDDINGS',
                    ]),
                    provider: v.picklist(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']),
                    config: v.union([v.record(v.string(), v.any()), v.null()]),
                    enabled: v.boolean(),
                    hasApiKey: v.boolean(),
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
    describeRoute({
      tags: ['ai-capabilities'],
      description: 'Update an AI capability, for example to turn it back on with its saved key.',
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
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
  .delete(
    '/v1/ai-tools/:id',
    describeRoute({
      tags: ['ai-capabilities'],
      description: 'Reset an AI capability so it falls back to the default AI provider.',
      security: [{ apiKey: [] }],
      responses: { '204': { description: 'Default Response' } },
    }),
    validator('param', v.object({ id: v.string() })),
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
                v.strictObject({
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
                      source: v.picklist([
                        'flow-steps',
                        'agent-steps',
                        'agents',
                        'chat',
                        'knowledge-base',
                      ]),
                      spendUsd: v.number(),
                    }),
                  ),
                  top: v.pipe(
                    v.record(
                      v.string(),
                      v.array(
                        v.strictObject({
                          dimension: v.picklist([
                            'project',
                            'flow',
                            'agent',
                            'user',
                            'key',
                            'model',
                          ]),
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
                v.strictObject({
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
              ),
            },
          },
        },
      },
    }),
    validator(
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
                v.strictObject({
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
                          dimension: v.picklist([
                            'project',
                            'flow',
                            'agent',
                            'user',
                            'key',
                            'model',
                          ]),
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
                        source: v.picklist([
                          'flow-steps',
                          'agent-steps',
                          'agents',
                          'chat',
                          'knowledge-base',
                        ]),
                        spendUsd: v.number(),
                      }),
                    ),
                  ),
                  runs: v.optional(v.number()),
                  reportedUsd: v.optional(v.number()),
                  estimatedUsd: v.optional(v.number()),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        dimension: v.picklist(['project', 'flow', 'agent', 'user', 'key', 'model']),
        id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
      }),
    ),
    validator(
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
