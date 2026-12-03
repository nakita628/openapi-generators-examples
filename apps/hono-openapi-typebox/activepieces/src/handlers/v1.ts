import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          projectId: Type.String(),
        }),
      ),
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
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ displayName: Type.String(), projectId: Type.String() })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ displayName: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Array(
                        Type.Object(
                          {
                            id: Type.String(),
                            created: Type.String(),
                            updated: Type.String(),
                            projectId: Type.String(),
                            externalId: Type.String(),
                            ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            folderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            status: Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')]),
                            publishedVersionId: Type.Optional(
                              Type.Union([Type.String(), Type.Null()]),
                            ),
                            metadata: Type.Optional(
                              Type.Union([
                                Type.Record(Type.String(), Type.Any(), {
                                  propertyNames: Type.String(),
                                }),
                                Type.Null(),
                              ]),
                            ),
                            operationStatus: Type.Union([
                              Type.Literal('NONE'),
                              Type.Literal('DELETING'),
                              Type.Literal('ENABLING'),
                              Type.Literal('DISABLING'),
                            ]),
                            timeSavedPerRun: Type.Optional(
                              Type.Union([Type.Number(), Type.Null()]),
                            ),
                            templateId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            version: Type.Object(
                              {
                                id: Type.String(),
                                created: Type.String(),
                                updated: Type.String(),
                                flowId: Type.String(),
                                displayName: Type.String(),
                                trigger: Type.Union([
                                  Type.Object(
                                    {
                                      name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                                      valid: Type.Boolean(),
                                      displayName: Type.String(),
                                      nextAction: Type.Optional(Type.Any()),
                                      lastUpdatedDate: Type.String(),
                                      type: Type.Literal('PIECE_TRIGGER'),
                                      settings: Type.Object(
                                        {
                                          sampleData: Type.Optional(
                                            Type.Object(
                                              {
                                                sampleDataFileId: Type.Optional(Type.String()),
                                                sampleDataInputFileId: Type.Optional(Type.String()),
                                                lastTestDate: Type.Optional(Type.String()),
                                              },
                                              { additionalProperties: false },
                                            ),
                                          ),
                                          propertySettings: Type.Record(
                                            Type.String(),
                                            Type.Object(
                                              {
                                                type: Type.Union([
                                                  Type.Literal('MANUAL'),
                                                  Type.Literal('DYNAMIC'),
                                                ]),
                                                schema: Type.Optional(Type.Any()),
                                              },
                                              { additionalProperties: false },
                                            ),
                                            { propertyNames: Type.String() },
                                          ),
                                          customLogoUrl: Type.Optional(Type.String()),
                                          pieceName: Type.String(),
                                          pieceVersion: Type.String({
                                            pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$',
                                          }),
                                          triggerName: Type.Optional(Type.String()),
                                          input: Type.Record(Type.String(), Type.Any(), {
                                            propertyNames: Type.String(),
                                          }),
                                        },
                                        { additionalProperties: false },
                                      ),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.Object(
                                    {
                                      name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                                      valid: Type.Boolean(),
                                      displayName: Type.String(),
                                      nextAction: Type.Optional(Type.Any()),
                                      lastUpdatedDate: Type.String(),
                                      type: Type.Literal('EMPTY'),
                                      settings: Type.Any(),
                                    },
                                    { additionalProperties: false },
                                  ),
                                ]),
                                updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                valid: Type.Boolean(),
                                schemaVersion: Type.Optional(
                                  Type.Union([Type.String(), Type.Null()]),
                                ),
                                agentIds: Type.Array(Type.String()),
                                state: Type.Union([Type.Literal('LOCKED'), Type.Literal('DRAFT')]),
                                connectionIds: Type.Array(Type.String()),
                                backupFiles: Type.Optional(
                                  Type.Union([
                                    Type.Record(Type.String(), Type.String(), {
                                      propertyNames: Type.String(),
                                    }),
                                    Type.Null(),
                                  ]),
                                ),
                                notes: Type.Array(
                                  Type.Object(
                                    {
                                      id: Type.String(),
                                      content: Type.String(),
                                      ownerId: Type.Optional(
                                        Type.Union([Type.String(), Type.Null()]),
                                      ),
                                      color: Type.Union([
                                        Type.Literal('orange'),
                                        Type.Literal('red'),
                                        Type.Literal('green'),
                                        Type.Literal('blue'),
                                        Type.Literal('purple'),
                                        Type.Literal('yellow'),
                                      ]),
                                      position: Type.Object(
                                        { x: Type.Number(), y: Type.Number() },
                                        { additionalProperties: false },
                                      ),
                                      size: Type.Object(
                                        { width: Type.Number(), height: Type.Number() },
                                        { additionalProperties: false },
                                      ),
                                      createdAt: Type.String(),
                                      updatedAt: Type.String(),
                                    },
                                    { additionalProperties: false },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                            triggerSource: Type.Optional(
                              Type.Object(
                                {
                                  schedule: Type.Optional(
                                    Type.Union([
                                      Type.Object(
                                        {
                                          type: Type.Literal('CRON_EXPRESSION'),
                                          cronExpression: Type.String(),
                                          timezone: Type.String(),
                                        },
                                        { additionalProperties: false },
                                      ),
                                      Type.Null(),
                                    ]),
                                  ),
                                },
                                { additionalProperties: false },
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          folderId: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          status: Type.Optional(
            Type.Array(Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')])),
          ),
          projectId: Type.String(),
          name: Type.Optional(Type.String()),
          agentExternalIds: Type.Optional(Type.Array(Type.String())),
          versionState: Type.Optional(Type.Union([Type.Literal('LOCKED'), Type.Literal('DRAFT')])),
          connectionExternalIds: Type.Optional(Type.Array(Type.String())),
          externalIds: Type.Optional(Type.Array(Type.String())),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.String(),
                      created: Type.String(),
                      updated: Type.String(),
                      projectId: Type.String(),
                      externalId: Type.String(),
                      ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      folderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      status: Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')]),
                      publishedVersionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      metadata: Type.Optional(
                        Type.Union([
                          Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
                          Type.Null(),
                        ]),
                      ),
                      operationStatus: Type.Union([
                        Type.Literal('NONE'),
                        Type.Literal('DELETING'),
                        Type.Literal('ENABLING'),
                        Type.Literal('DISABLING'),
                      ]),
                      timeSavedPerRun: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                      templateId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      version: Type.Object(
                        {
                          id: Type.String(),
                          created: Type.String(),
                          updated: Type.String(),
                          flowId: Type.String(),
                          displayName: Type.String(),
                          trigger: Type.Union([
                            Type.Object(
                              {
                                name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                                valid: Type.Boolean(),
                                displayName: Type.String(),
                                nextAction: Type.Optional(Type.Any()),
                                lastUpdatedDate: Type.String(),
                                type: Type.Literal('PIECE_TRIGGER'),
                                settings: Type.Object(
                                  {
                                    sampleData: Type.Optional(
                                      Type.Object(
                                        {
                                          sampleDataFileId: Type.Optional(Type.String()),
                                          sampleDataInputFileId: Type.Optional(Type.String()),
                                          lastTestDate: Type.Optional(Type.String()),
                                        },
                                        { additionalProperties: false },
                                      ),
                                    ),
                                    propertySettings: Type.Record(
                                      Type.String(),
                                      Type.Object(
                                        {
                                          type: Type.Union([
                                            Type.Literal('MANUAL'),
                                            Type.Literal('DYNAMIC'),
                                          ]),
                                          schema: Type.Optional(Type.Any()),
                                        },
                                        { additionalProperties: false },
                                      ),
                                      { propertyNames: Type.String() },
                                    ),
                                    customLogoUrl: Type.Optional(Type.String()),
                                    pieceName: Type.String(),
                                    pieceVersion: Type.String({
                                      pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$',
                                    }),
                                    triggerName: Type.Optional(Type.String()),
                                    input: Type.Record(Type.String(), Type.Any(), {
                                      propertyNames: Type.String(),
                                    }),
                                  },
                                  { additionalProperties: false },
                                ),
                              },
                              { additionalProperties: false },
                            ),
                            Type.Object(
                              {
                                name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                                valid: Type.Boolean(),
                                displayName: Type.String(),
                                nextAction: Type.Optional(Type.Any()),
                                lastUpdatedDate: Type.String(),
                                type: Type.Literal('EMPTY'),
                                settings: Type.Any(),
                              },
                              { additionalProperties: false },
                            ),
                          ]),
                          updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          valid: Type.Boolean(),
                          schemaVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          agentIds: Type.Array(Type.String()),
                          state: Type.Union([Type.Literal('LOCKED'), Type.Literal('DRAFT')]),
                          connectionIds: Type.Array(Type.String()),
                          backupFiles: Type.Optional(
                            Type.Union([
                              Type.Record(Type.String(), Type.String(), {
                                propertyNames: Type.String(),
                              }),
                              Type.Null(),
                            ]),
                          ),
                          notes: Type.Array(
                            Type.Object(
                              {
                                id: Type.String(),
                                content: Type.String(),
                                ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                color: Type.Union([
                                  Type.Literal('orange'),
                                  Type.Literal('red'),
                                  Type.Literal('green'),
                                  Type.Literal('blue'),
                                  Type.Literal('purple'),
                                  Type.Literal('yellow'),
                                ]),
                                position: Type.Object(
                                  { x: Type.Number(), y: Type.Number() },
                                  { additionalProperties: false },
                                ),
                                size: Type.Object(
                                  { width: Type.Number(), height: Type.Number() },
                                  { additionalProperties: false },
                                ),
                                createdAt: Type.String(),
                                updatedAt: Type.String(),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                      triggerSource: Type.Optional(
                        Type.Object(
                          {
                            schedule: Type.Optional(
                              Type.Union([
                                Type.Object(
                                  {
                                    type: Type.Literal('CRON_EXPRESSION'),
                                    cronExpression: Type.String(),
                                    timezone: Type.String(),
                                  },
                                  { additionalProperties: false },
                                ),
                                Type.Null(),
                              ]),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          displayName: Type.String(),
          folderId: Type.Optional(Type.String()),
          folderName: Type.Optional(Type.String()),
          projectId: Type.String(),
          templateId: Type.Optional(Type.String()),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.String(),
                      created: Type.String(),
                      updated: Type.String(),
                      projectId: Type.String(),
                      externalId: Type.String(),
                      ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      folderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      status: Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')]),
                      publishedVersionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      metadata: Type.Optional(
                        Type.Union([
                          Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
                          Type.Null(),
                        ]),
                      ),
                      operationStatus: Type.Union([
                        Type.Literal('NONE'),
                        Type.Literal('DELETING'),
                        Type.Literal('ENABLING'),
                        Type.Literal('DISABLING'),
                      ]),
                      timeSavedPerRun: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                      templateId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      version: Type.Object(
                        {
                          id: Type.String(),
                          created: Type.String(),
                          updated: Type.String(),
                          flowId: Type.String(),
                          displayName: Type.String(),
                          trigger: Type.Union([
                            Type.Object(
                              {
                                name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                                valid: Type.Boolean(),
                                displayName: Type.String(),
                                nextAction: Type.Optional(Type.Any()),
                                lastUpdatedDate: Type.String(),
                                type: Type.Literal('PIECE_TRIGGER'),
                                settings: Type.Object(
                                  {
                                    sampleData: Type.Optional(
                                      Type.Object(
                                        {
                                          sampleDataFileId: Type.Optional(Type.String()),
                                          sampleDataInputFileId: Type.Optional(Type.String()),
                                          lastTestDate: Type.Optional(Type.String()),
                                        },
                                        { additionalProperties: false },
                                      ),
                                    ),
                                    propertySettings: Type.Record(
                                      Type.String(),
                                      Type.Object(
                                        {
                                          type: Type.Union([
                                            Type.Literal('MANUAL'),
                                            Type.Literal('DYNAMIC'),
                                          ]),
                                          schema: Type.Optional(Type.Any()),
                                        },
                                        { additionalProperties: false },
                                      ),
                                      { propertyNames: Type.String() },
                                    ),
                                    customLogoUrl: Type.Optional(Type.String()),
                                    pieceName: Type.String(),
                                    pieceVersion: Type.String({
                                      pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$',
                                    }),
                                    triggerName: Type.Optional(Type.String()),
                                    input: Type.Record(Type.String(), Type.Any(), {
                                      propertyNames: Type.String(),
                                    }),
                                  },
                                  { additionalProperties: false },
                                ),
                              },
                              { additionalProperties: false },
                            ),
                            Type.Object(
                              {
                                name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                                valid: Type.Boolean(),
                                displayName: Type.String(),
                                nextAction: Type.Optional(Type.Any()),
                                lastUpdatedDate: Type.String(),
                                type: Type.Literal('EMPTY'),
                                settings: Type.Any(),
                              },
                              { additionalProperties: false },
                            ),
                          ]),
                          updatedBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          valid: Type.Boolean(),
                          schemaVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          agentIds: Type.Array(Type.String()),
                          state: Type.Union([Type.Literal('LOCKED'), Type.Literal('DRAFT')]),
                          connectionIds: Type.Array(Type.String()),
                          backupFiles: Type.Optional(
                            Type.Union([
                              Type.Record(Type.String(), Type.String(), {
                                propertyNames: Type.String(),
                              }),
                              Type.Null(),
                            ]),
                          ),
                          notes: Type.Array(
                            Type.Object(
                              {
                                id: Type.String(),
                                content: Type.String(),
                                ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                color: Type.Union([
                                  Type.Literal('orange'),
                                  Type.Literal('red'),
                                  Type.Literal('green'),
                                  Type.Literal('blue'),
                                  Type.Literal('purple'),
                                  Type.Literal('yellow'),
                                ]),
                                position: Type.Object(
                                  { x: Type.Number(), y: Type.Number() },
                                  { additionalProperties: false },
                                ),
                                size: Type.Object(
                                  { width: Type.Number(), height: Type.Number() },
                                  { additionalProperties: false },
                                ),
                                createdAt: Type.String(),
                                updatedAt: Type.String(),
                              },
                              { additionalProperties: false },
                            ),
                          ),
                        },
                        { additionalProperties: false },
                      ),
                      triggerSource: Type.Optional(
                        Type.Object(
                          {
                            schedule: Type.Optional(
                              Type.Union([
                                Type.Object(
                                  {
                                    type: Type.Literal('CRON_EXPRESSION'),
                                    cronExpression: Type.String(),
                                    timezone: Type.String(),
                                  },
                                  { additionalProperties: false },
                                ),
                                Type.Null(),
                              ]),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ versionId: Type.Optional(Type.String()) })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            {
              type: Type.Literal('MOVE_ACTION'),
              request: Type.Object({
                name: Type.String(),
                newParentStep: Type.String(),
                stepLocationRelativeToNewParent: Type.Optional(
                  Type.Union([
                    Type.Literal('AFTER'),
                    Type.Literal('INSIDE_LOOP'),
                    Type.Literal('INSIDE_BRANCH'),
                  ]),
                ),
                branchIndex: Type.Optional(Type.Number()),
              }),
            },
            { description: 'Move Action' },
          ),
          Type.Object(
            {
              type: Type.Literal('CHANGE_STATUS'),
              request: Type.Object({
                status: Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')]),
              }),
            },
            { description: 'Change Status' },
          ),
          Type.Object(
            {
              type: Type.Literal('LOCK_AND_PUBLISH'),
              request: Type.Object({
                status: Type.Optional(
                  Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')]),
                ),
              }),
            },
            { description: 'Lock and Publish' },
          ),
          Type.Object(
            {
              type: Type.Literal('USE_AS_DRAFT'),
              request: Type.Object({ versionId: Type.String() }),
            },
            { description: 'Copy as Draft' },
          ),
          Type.Object(
            { type: Type.Literal('LOCK_FLOW'), request: Type.Object({}) },
            { description: 'Lock Flow' },
          ),
          Type.Object(
            {
              type: Type.Literal('IMPORT_FLOW'),
              request: Type.Object({
                displayName: Type.String(),
                trigger: Type.Union([
                  Type.Object({
                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                    valid: Type.Boolean(),
                    displayName: Type.String(),
                    nextAction: Type.Optional(Type.Any()),
                    lastUpdatedDate: Type.String(),
                    type: Type.Literal('PIECE_TRIGGER'),
                    settings: Type.Object({
                      sampleData: Type.Optional(
                        Type.Object({
                          sampleDataFileId: Type.Optional(Type.String()),
                          sampleDataInputFileId: Type.Optional(Type.String()),
                          lastTestDate: Type.Optional(Type.String()),
                        }),
                      ),
                      propertySettings: Type.Record(
                        Type.String(),
                        Type.Object({
                          type: Type.Union([Type.Literal('MANUAL'), Type.Literal('DYNAMIC')]),
                          schema: Type.Optional(Type.Any()),
                        }),
                        { propertyNames: Type.String() },
                      ),
                      customLogoUrl: Type.Optional(Type.String()),
                      pieceName: Type.String(),
                      pieceVersion: Type.String({ pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$' }),
                      triggerName: Type.Optional(Type.String()),
                      input: Type.Record(Type.String(), Type.Any(), {
                        propertyNames: Type.String(),
                      }),
                    }),
                  }),
                  Type.Object({
                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                    valid: Type.Boolean(),
                    displayName: Type.String(),
                    nextAction: Type.Optional(Type.Any()),
                    lastUpdatedDate: Type.String(),
                    type: Type.Literal('EMPTY'),
                    settings: Type.Any(),
                  }),
                ]),
                schemaVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                notes: Type.Optional(
                  Type.Union([
                    Type.Array(
                      Type.Object({
                        id: Type.String(),
                        content: Type.String(),
                        ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        color: Type.Union([
                          Type.Literal('orange'),
                          Type.Literal('red'),
                          Type.Literal('green'),
                          Type.Literal('blue'),
                          Type.Literal('purple'),
                          Type.Literal('yellow'),
                        ]),
                        position: Type.Object({ x: Type.Number(), y: Type.Number() }),
                        size: Type.Object({ width: Type.Number(), height: Type.Number() }),
                        createdAt: Type.String(),
                        updatedAt: Type.String(),
                      }),
                    ),
                    Type.Null(),
                  ]),
                ),
              }),
            },
            { description: 'Import Flow' },
          ),
          Type.Object(
            {
              type: Type.Literal('CHANGE_NAME'),
              request: Type.Object({ displayName: Type.String() }),
            },
            { description: 'Change Name' },
          ),
          Type.Object(
            {
              type: Type.Literal('DELETE_ACTION'),
              request: Type.Object({ names: Type.Array(Type.String()) }),
            },
            { description: 'Delete Action' },
          ),
          Type.Object(
            {
              type: Type.Literal('UPDATE_ACTION'),
              request: Type.Union([
                Type.Intersect([
                  Type.Object({
                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                    valid: Type.Boolean(),
                    displayName: Type.String(),
                    skip: Type.Optional(Type.Boolean()),
                    type: Type.Literal('CODE'),
                  }),
                  Type.Object({
                    settings: Type.Object({
                      customLogoUrl: Type.Optional(Type.String()),
                      sourceCode: Type.Object({ packageJson: Type.String(), code: Type.String() }),
                      input: Type.Record(Type.String(), Type.Any(), {
                        propertyNames: Type.String(),
                      }),
                      errorHandlingOptions: Type.Optional(
                        Type.Object({
                          continueOnFailure: Type.Optional(
                            Type.Object({ value: Type.Optional(Type.Boolean()) }),
                          ),
                          retryOnFailure: Type.Optional(
                            Type.Object({ value: Type.Optional(Type.Boolean()) }),
                          ),
                        }),
                      ),
                    }),
                  }),
                ]),
                Type.Intersect([
                  Type.Object({
                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                    valid: Type.Boolean(),
                    displayName: Type.String(),
                    skip: Type.Optional(Type.Boolean()),
                    type: Type.Literal('LOOP_ON_ITEMS'),
                  }),
                  Type.Object({
                    settings: Type.Object({
                      customLogoUrl: Type.Optional(Type.String()),
                      items: Type.String(),
                    }),
                  }),
                ]),
                Type.Intersect([
                  Type.Object({
                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                    valid: Type.Boolean(),
                    displayName: Type.String(),
                    skip: Type.Optional(Type.Boolean()),
                    type: Type.Literal('PIECE'),
                  }),
                  Type.Object({
                    settings: Type.Object({
                      customLogoUrl: Type.Optional(Type.String()),
                      propertySettings: Type.Record(
                        Type.String(),
                        Type.Object({
                          type: Type.Union([Type.Literal('MANUAL'), Type.Literal('DYNAMIC')]),
                          schema: Type.Optional(Type.Any()),
                        }),
                        { propertyNames: Type.String() },
                      ),
                      pieceName: Type.String(),
                      pieceVersion: Type.String({ pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$' }),
                      actionName: Type.Optional(Type.String()),
                      input: Type.Record(Type.String(), Type.Any(), {
                        propertyNames: Type.String(),
                      }),
                      errorHandlingOptions: Type.Optional(
                        Type.Object({
                          continueOnFailure: Type.Optional(
                            Type.Object({ value: Type.Optional(Type.Boolean()) }),
                          ),
                          retryOnFailure: Type.Optional(
                            Type.Object({ value: Type.Optional(Type.Boolean()) }),
                          ),
                        }),
                      ),
                    }),
                  }),
                ]),
                Type.Intersect([
                  Type.Object({
                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                    valid: Type.Boolean(),
                    displayName: Type.String(),
                    skip: Type.Optional(Type.Boolean()),
                    type: Type.Literal('ROUTER'),
                  }),
                  Type.Object({
                    settings: Type.Object({
                      customLogoUrl: Type.Optional(Type.String()),
                      branches: Type.Array(
                        Type.Union([
                          Type.Object({
                            conditions: Type.Array(
                              Type.Array(
                                Type.Union([
                                  Type.Object({
                                    firstValue: Type.String(),
                                    secondValue: Type.String(),
                                    caseSensitive: Type.Optional(Type.Boolean()),
                                    operator: Type.Optional(
                                      Type.Union([
                                        Type.Literal('TEXT_CONTAINS'),
                                        Type.Literal('TEXT_DOES_NOT_CONTAIN'),
                                        Type.Literal('TEXT_EXACTLY_MATCHES'),
                                        Type.Literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                        Type.Literal('TEXT_START_WITH'),
                                        Type.Literal('TEXT_DOES_NOT_START_WITH'),
                                        Type.Literal('TEXT_ENDS_WITH'),
                                        Type.Literal('TEXT_DOES_NOT_END_WITH'),
                                        Type.Literal('LIST_CONTAINS'),
                                        Type.Literal('LIST_DOES_NOT_CONTAIN'),
                                      ]),
                                    ),
                                  }),
                                  Type.Object({
                                    firstValue: Type.String(),
                                    secondValue: Type.String(),
                                    operator: Type.Optional(
                                      Type.Union([
                                        Type.Literal('NUMBER_IS_GREATER_THAN'),
                                        Type.Literal('NUMBER_IS_LESS_THAN'),
                                        Type.Literal('NUMBER_IS_EQUAL_TO'),
                                      ]),
                                    ),
                                  }),
                                  Type.Object({
                                    firstValue: Type.String(),
                                    secondValue: Type.String(),
                                    operator: Type.Optional(
                                      Type.Union([
                                        Type.Literal('DATE_IS_BEFORE'),
                                        Type.Literal('DATE_IS_EQUAL'),
                                        Type.Literal('DATE_IS_AFTER'),
                                      ]),
                                    ),
                                  }),
                                  Type.Object({
                                    firstValue: Type.String(),
                                    operator: Type.Optional(
                                      Type.Union([
                                        Type.Literal('EXISTS'),
                                        Type.Literal('DOES_NOT_EXIST'),
                                        Type.Literal('BOOLEAN_IS_TRUE'),
                                        Type.Literal('BOOLEAN_IS_FALSE'),
                                        Type.Literal('LIST_IS_EMPTY'),
                                        Type.Literal('LIST_IS_NOT_EMPTY'),
                                      ]),
                                    ),
                                  }),
                                ]),
                              ),
                            ),
                            branchType: Type.Literal('CONDITION'),
                            branchName: Type.String(),
                          }),
                          Type.Object({
                            branchType: Type.Literal('FALLBACK'),
                            branchName: Type.String(),
                          }),
                        ]),
                      ),
                      executionType: Type.Union([
                        Type.Literal('EXECUTE_ALL_MATCH'),
                        Type.Literal('EXECUTE_FIRST_MATCH'),
                      ]),
                    }),
                  }),
                ]),
              ]),
            },
            { description: 'Update Action' },
          ),
          Type.Object(
            {
              type: Type.Literal('ADD_ACTION'),
              request: Type.Object({
                parentStep: Type.String(),
                stepLocationRelativeToParent: Type.Optional(
                  Type.Union([
                    Type.Literal('AFTER'),
                    Type.Literal('INSIDE_LOOP'),
                    Type.Literal('INSIDE_BRANCH'),
                  ]),
                ),
                branchIndex: Type.Optional(Type.Number()),
                action: Type.Union([
                  Type.Intersect([
                    Type.Object({
                      name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                      valid: Type.Boolean(),
                      displayName: Type.String(),
                      skip: Type.Optional(Type.Boolean()),
                      type: Type.Literal('CODE'),
                    }),
                    Type.Object({
                      settings: Type.Object({
                        customLogoUrl: Type.Optional(Type.String()),
                        sourceCode: Type.Object({
                          packageJson: Type.String(),
                          code: Type.String(),
                        }),
                        input: Type.Record(Type.String(), Type.Any(), {
                          propertyNames: Type.String(),
                        }),
                        errorHandlingOptions: Type.Optional(
                          Type.Object({
                            continueOnFailure: Type.Optional(
                              Type.Object({ value: Type.Optional(Type.Boolean()) }),
                            ),
                            retryOnFailure: Type.Optional(
                              Type.Object({ value: Type.Optional(Type.Boolean()) }),
                            ),
                          }),
                        ),
                      }),
                    }),
                  ]),
                  Type.Intersect([
                    Type.Object({
                      name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                      valid: Type.Boolean(),
                      displayName: Type.String(),
                      skip: Type.Optional(Type.Boolean()),
                      type: Type.Literal('LOOP_ON_ITEMS'),
                    }),
                    Type.Object({
                      settings: Type.Object({
                        customLogoUrl: Type.Optional(Type.String()),
                        items: Type.String(),
                      }),
                    }),
                  ]),
                  Type.Intersect([
                    Type.Object({
                      name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                      valid: Type.Boolean(),
                      displayName: Type.String(),
                      skip: Type.Optional(Type.Boolean()),
                      type: Type.Literal('PIECE'),
                    }),
                    Type.Object({
                      settings: Type.Object({
                        customLogoUrl: Type.Optional(Type.String()),
                        propertySettings: Type.Record(
                          Type.String(),
                          Type.Object({
                            type: Type.Union([Type.Literal('MANUAL'), Type.Literal('DYNAMIC')]),
                            schema: Type.Optional(Type.Any()),
                          }),
                          { propertyNames: Type.String() },
                        ),
                        pieceName: Type.String(),
                        pieceVersion: Type.String({ pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$' }),
                        actionName: Type.Optional(Type.String()),
                        input: Type.Record(Type.String(), Type.Any(), {
                          propertyNames: Type.String(),
                        }),
                        errorHandlingOptions: Type.Optional(
                          Type.Object({
                            continueOnFailure: Type.Optional(
                              Type.Object({ value: Type.Optional(Type.Boolean()) }),
                            ),
                            retryOnFailure: Type.Optional(
                              Type.Object({ value: Type.Optional(Type.Boolean()) }),
                            ),
                          }),
                        ),
                      }),
                    }),
                  ]),
                  Type.Intersect([
                    Type.Object({
                      name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                      valid: Type.Boolean(),
                      displayName: Type.String(),
                      skip: Type.Optional(Type.Boolean()),
                      type: Type.Literal('ROUTER'),
                    }),
                    Type.Object({
                      settings: Type.Object({
                        customLogoUrl: Type.Optional(Type.String()),
                        branches: Type.Array(
                          Type.Union([
                            Type.Object({
                              conditions: Type.Array(
                                Type.Array(
                                  Type.Union([
                                    Type.Object({
                                      firstValue: Type.String(),
                                      secondValue: Type.String(),
                                      caseSensitive: Type.Optional(Type.Boolean()),
                                      operator: Type.Optional(
                                        Type.Union([
                                          Type.Literal('TEXT_CONTAINS'),
                                          Type.Literal('TEXT_DOES_NOT_CONTAIN'),
                                          Type.Literal('TEXT_EXACTLY_MATCHES'),
                                          Type.Literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                          Type.Literal('TEXT_START_WITH'),
                                          Type.Literal('TEXT_DOES_NOT_START_WITH'),
                                          Type.Literal('TEXT_ENDS_WITH'),
                                          Type.Literal('TEXT_DOES_NOT_END_WITH'),
                                          Type.Literal('LIST_CONTAINS'),
                                          Type.Literal('LIST_DOES_NOT_CONTAIN'),
                                        ]),
                                      ),
                                    }),
                                    Type.Object({
                                      firstValue: Type.String(),
                                      secondValue: Type.String(),
                                      operator: Type.Optional(
                                        Type.Union([
                                          Type.Literal('NUMBER_IS_GREATER_THAN'),
                                          Type.Literal('NUMBER_IS_LESS_THAN'),
                                          Type.Literal('NUMBER_IS_EQUAL_TO'),
                                        ]),
                                      ),
                                    }),
                                    Type.Object({
                                      firstValue: Type.String(),
                                      secondValue: Type.String(),
                                      operator: Type.Optional(
                                        Type.Union([
                                          Type.Literal('DATE_IS_BEFORE'),
                                          Type.Literal('DATE_IS_EQUAL'),
                                          Type.Literal('DATE_IS_AFTER'),
                                        ]),
                                      ),
                                    }),
                                    Type.Object({
                                      firstValue: Type.String(),
                                      operator: Type.Optional(
                                        Type.Union([
                                          Type.Literal('EXISTS'),
                                          Type.Literal('DOES_NOT_EXIST'),
                                          Type.Literal('BOOLEAN_IS_TRUE'),
                                          Type.Literal('BOOLEAN_IS_FALSE'),
                                          Type.Literal('LIST_IS_EMPTY'),
                                          Type.Literal('LIST_IS_NOT_EMPTY'),
                                        ]),
                                      ),
                                    }),
                                  ]),
                                ),
                              ),
                              branchType: Type.Literal('CONDITION'),
                              branchName: Type.String(),
                            }),
                            Type.Object({
                              branchType: Type.Literal('FALLBACK'),
                              branchName: Type.String(),
                            }),
                          ]),
                        ),
                        executionType: Type.Union([
                          Type.Literal('EXECUTE_ALL_MATCH'),
                          Type.Literal('EXECUTE_FIRST_MATCH'),
                        ]),
                      }),
                    }),
                  ]),
                ]),
              }),
            },
            { description: 'Add Action' },
          ),
          Type.Object(
            {
              type: Type.Literal('UPDATE_TRIGGER'),
              request: Type.Union([
                Type.Object({
                  name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                  valid: Type.Boolean(),
                  displayName: Type.String(),
                  nextAction: Type.Optional(Type.Any()),
                  type: Type.Literal('EMPTY'),
                  settings: Type.Any(),
                }),
                Type.Intersect([
                  Type.Object({
                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                    valid: Type.Boolean(),
                    displayName: Type.String(),
                    nextAction: Type.Optional(Type.Any()),
                    type: Type.Literal('PIECE_TRIGGER'),
                  }),
                  Type.Object({
                    settings: Type.Object({
                      propertySettings: Type.Record(
                        Type.String(),
                        Type.Object({
                          type: Type.Union([Type.Literal('MANUAL'), Type.Literal('DYNAMIC')]),
                          schema: Type.Optional(Type.Any()),
                        }),
                        { propertyNames: Type.String() },
                      ),
                      customLogoUrl: Type.Optional(Type.String()),
                      pieceName: Type.String(),
                      pieceVersion: Type.String({ pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$' }),
                      triggerName: Type.Optional(Type.String()),
                      input: Type.Record(Type.String(), Type.Any(), {
                        propertyNames: Type.String(),
                      }),
                    }),
                  }),
                ]),
              ]),
            },
            { description: 'Update Trigger' },
          ),
          Type.Object(
            {
              type: Type.Literal('CHANGE_FOLDER'),
              request: Type.Object({
                folderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
              }),
            },
            { description: 'Change Folder' },
          ),
          Type.Object(
            {
              type: Type.Literal('DUPLICATE_ACTION'),
              request: Type.Object({ stepName: Type.String() }),
            },
            { description: 'Duplicate Action' },
          ),
          Type.Object(
            {
              type: Type.Literal('DELETE_BRANCH'),
              request: Type.Object({ branchIndex: Type.Number(), stepName: Type.String() }),
            },
            { description: 'Delete Branch' },
          ),
          Type.Object(
            {
              type: Type.Literal('ADD_BRANCH'),
              request: Type.Object({
                branchIndex: Type.Number(),
                stepName: Type.String(),
                conditions: Type.Optional(
                  Type.Array(
                    Type.Array(
                      Type.Union([
                        Type.Object({
                          firstValue: Type.String(),
                          secondValue: Type.String(),
                          caseSensitive: Type.Optional(Type.Boolean()),
                          operator: Type.Optional(
                            Type.Union([
                              Type.Literal('TEXT_CONTAINS'),
                              Type.Literal('TEXT_DOES_NOT_CONTAIN'),
                              Type.Literal('TEXT_EXACTLY_MATCHES'),
                              Type.Literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                              Type.Literal('TEXT_START_WITH'),
                              Type.Literal('TEXT_DOES_NOT_START_WITH'),
                              Type.Literal('TEXT_ENDS_WITH'),
                              Type.Literal('TEXT_DOES_NOT_END_WITH'),
                              Type.Literal('LIST_CONTAINS'),
                              Type.Literal('LIST_DOES_NOT_CONTAIN'),
                            ]),
                          ),
                        }),
                        Type.Object({
                          firstValue: Type.String(),
                          secondValue: Type.String(),
                          operator: Type.Optional(
                            Type.Union([
                              Type.Literal('NUMBER_IS_GREATER_THAN'),
                              Type.Literal('NUMBER_IS_LESS_THAN'),
                              Type.Literal('NUMBER_IS_EQUAL_TO'),
                            ]),
                          ),
                        }),
                        Type.Object({
                          firstValue: Type.String(),
                          secondValue: Type.String(),
                          operator: Type.Optional(
                            Type.Union([
                              Type.Literal('DATE_IS_BEFORE'),
                              Type.Literal('DATE_IS_EQUAL'),
                              Type.Literal('DATE_IS_AFTER'),
                            ]),
                          ),
                        }),
                        Type.Object({
                          firstValue: Type.String(),
                          operator: Type.Optional(
                            Type.Union([
                              Type.Literal('EXISTS'),
                              Type.Literal('DOES_NOT_EXIST'),
                              Type.Literal('BOOLEAN_IS_TRUE'),
                              Type.Literal('BOOLEAN_IS_FALSE'),
                              Type.Literal('LIST_IS_EMPTY'),
                              Type.Literal('LIST_IS_NOT_EMPTY'),
                            ]),
                          ),
                        }),
                      ]),
                    ),
                  ),
                ),
                branchName: Type.String(),
              }),
            },
            { description: 'Add Branch' },
          ),
          Type.Object(
            {
              type: Type.Literal('DUPLICATE_BRANCH'),
              request: Type.Object({ branchIndex: Type.Number(), stepName: Type.String() }),
            },
            { description: 'Duplicate Branch' },
          ),
          Type.Object(
            {
              type: Type.Literal('SET_SKIP_ACTION'),
              request: Type.Object({ names: Type.Array(Type.String()), skip: Type.Boolean() }),
            },
            { description: 'Skip Action' },
          ),
          Type.Object(
            {
              type: Type.Literal('UPDATE_METADATA'),
              request: Type.Object({
                metadata: Type.Optional(
                  Type.Union([
                    Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
                    Type.Null(),
                  ]),
                ),
              }),
            },
            { description: 'Update Metadata' },
          ),
          Type.Object({
            type: Type.Literal('MOVE_BRANCH'),
            request: Type.Object({
              sourceBranchIndex: Type.Number(),
              targetBranchIndex: Type.Number(),
              stepName: Type.String(),
            }),
          }),
          Type.Object({
            type: Type.Literal('SAVE_SAMPLE_DATA'),
            request: Type.Object({
              stepName: Type.String(),
              payload: Type.Any(),
              type: Type.Union([Type.Literal('INPUT'), Type.Literal('OUTPUT')]),
            }),
          }),
          Type.Object(
            {
              type: Type.Literal('UPDATE_MINUTES_SAVED'),
              request: Type.Object({
                timeSavedPerRun: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
              }),
            },
            { description: 'Update Minutes Saved' },
          ),
          Type.Object(
            {
              type: Type.Literal('UPDATE_OWNER'),
              request: Type.Object({ ownerId: Type.String() }),
            },
            { description: 'Update Owner' },
          ),
          Type.Object(
            {
              type: Type.Literal('UPDATE_NOTE'),
              request: Type.Object({
                id: Type.String(),
                content: Type.String(),
                ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                color: Type.Union([
                  Type.Literal('orange'),
                  Type.Literal('red'),
                  Type.Literal('green'),
                  Type.Literal('blue'),
                  Type.Literal('purple'),
                  Type.Literal('yellow'),
                ]),
                position: Type.Object({ x: Type.Number(), y: Type.Number() }),
                size: Type.Object({ width: Type.Number(), height: Type.Number() }),
              }),
            },
            { description: 'Update Note' },
          ),
          Type.Object(
            { type: Type.Literal('DELETE_NOTE'), request: Type.Object({ id: Type.String() }) },
            { description: 'Delete Note' },
          ),
          Type.Object(
            {
              type: Type.Literal('ADD_NOTE'),
              request: Type.Object({
                id: Type.String(),
                content: Type.String(),
                color: Type.Union([
                  Type.Literal('orange'),
                  Type.Literal('red'),
                  Type.Literal('green'),
                  Type.Literal('blue'),
                  Type.Literal('purple'),
                  Type.Literal('yellow'),
                ]),
                position: Type.Object({ x: Type.Number(), y: Type.Number() }),
                size: Type.Object({ width: Type.Number(), height: Type.Number() }),
              }),
            },
            { description: 'Add Note' },
          ),
          Type.Object(
            {
              type: Type.Literal('UPDATE_SAMPLE_DATA_INFO'),
              request: Type.Object({
                stepName: Type.String(),
                sampleDataSettings: Type.Optional(
                  Type.Union([
                    Type.Object({
                      sampleDataFileId: Type.Optional(Type.String()),
                      sampleDataInputFileId: Type.Optional(Type.String()),
                    }),
                    Type.Null(),
                  ]),
                ),
              }),
            },
            { description: 'Update Sample Data Info' },
          ),
        ]),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      name: Type.String(),
                      type: Type.Union([
                        Type.Literal('OFFICIAL'),
                        Type.Literal('SHARED'),
                        Type.Literal('CUSTOM'),
                      ]),
                      summary: Type.String(),
                      description: Type.String(),
                      tags: Type.Array(
                        Type.Object(
                          {
                            title: Type.String(),
                            color: Type.String({ pattern: '^#[0-9A-Fa-f]{6}$' }),
                            icon: Type.Optional(Type.String()),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      blogUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      metadata: Type.Optional(
                        Type.Union([
                          Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
                          Type.Null(),
                        ]),
                      ),
                      author: Type.String(),
                      categories: Type.Array(Type.String()),
                      pieces: Type.Array(Type.String()),
                      flows: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              displayName: Type.String(),
                              trigger: Type.Union([
                                Type.Object(
                                  {
                                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                                    valid: Type.Boolean(),
                                    displayName: Type.String(),
                                    nextAction: Type.Optional(Type.Any()),
                                    lastUpdatedDate: Type.String(),
                                    type: Type.Literal('PIECE_TRIGGER'),
                                    settings: Type.Object(
                                      {
                                        sampleData: Type.Optional(
                                          Type.Object(
                                            {
                                              sampleDataFileId: Type.Optional(Type.String()),
                                              sampleDataInputFileId: Type.Optional(Type.String()),
                                              lastTestDate: Type.Optional(Type.String()),
                                            },
                                            { additionalProperties: false },
                                          ),
                                        ),
                                        propertySettings: Type.Record(
                                          Type.String(),
                                          Type.Object(
                                            {
                                              type: Type.Union([
                                                Type.Literal('MANUAL'),
                                                Type.Literal('DYNAMIC'),
                                              ]),
                                              schema: Type.Optional(Type.Any()),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          { propertyNames: Type.String() },
                                        ),
                                        customLogoUrl: Type.Optional(Type.String()),
                                        pieceName: Type.String(),
                                        pieceVersion: Type.String({
                                          pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$',
                                        }),
                                        triggerName: Type.Optional(Type.String()),
                                        input: Type.Record(Type.String(), Type.Any(), {
                                          propertyNames: Type.String(),
                                        }),
                                      },
                                      { additionalProperties: false },
                                    ),
                                  },
                                  { additionalProperties: false },
                                ),
                                Type.Object(
                                  {
                                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                                    valid: Type.Boolean(),
                                    displayName: Type.String(),
                                    nextAction: Type.Optional(Type.Any()),
                                    lastUpdatedDate: Type.String(),
                                    type: Type.Literal('EMPTY'),
                                    settings: Type.Any(),
                                  },
                                  { additionalProperties: false },
                                ),
                              ]),
                              valid: Type.Boolean(),
                              schemaVersion: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              description: Type.Optional(Type.String()),
                              notes: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      id: Type.String(),
                                      content: Type.String(),
                                      ownerId: Type.Optional(
                                        Type.Union([Type.String(), Type.Null()]),
                                      ),
                                      color: Type.Union([
                                        Type.Literal('orange'),
                                        Type.Literal('red'),
                                        Type.Literal('green'),
                                        Type.Literal('blue'),
                                        Type.Literal('purple'),
                                        Type.Literal('yellow'),
                                      ]),
                                      position: Type.Object(
                                        { x: Type.Number(), y: Type.Number() },
                                        { additionalProperties: false },
                                      ),
                                      size: Type.Object(
                                        { width: Type.Number(), height: Type.Number() },
                                        { additionalProperties: false },
                                      ),
                                      createdAt: Type.String(),
                                      updatedAt: Type.String(),
                                    },
                                    { additionalProperties: false },
                                  ),
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      ),
                      tables: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              name: Type.String(),
                              externalId: Type.String(),
                              fields: Type.Array(
                                Type.Object(
                                  {
                                    name: Type.String(),
                                    type: Type.String(),
                                    data: Type.Optional(
                                      Type.Union([
                                        Type.Object(
                                          {
                                            options: Type.Array(
                                              Type.Object(
                                                { value: Type.String() },
                                                { additionalProperties: false },
                                              ),
                                            ),
                                          },
                                          { additionalProperties: false },
                                        ),
                                        Type.Null(),
                                      ]),
                                    ),
                                    externalId: Type.String(),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                              status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              trigger: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              data: Type.Optional(
                                Type.Union([
                                  Type.Object(
                                    {
                                      type: Type.Literal('CSV'),
                                      rows: Type.Array(
                                        Type.Array(
                                          Type.Object(
                                            { fieldId: Type.String(), value: Type.String() },
                                            { additionalProperties: false },
                                          ),
                                        ),
                                      ),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.Null(),
                                ]),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      ),
                      status: Type.Union([Type.Literal('PUBLISHED'), Type.Literal('ARCHIVED')]),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ versionId: Type.Optional(Type.String()) })),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String(),
          flowVersionId: Type.String(),
          stepName: Type.String(),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          flowId: Type.String(),
          flowVersionId: Type.String(),
          stepName: Type.String(),
          projectId: Type.String(),
          type: Type.Union([Type.Literal('INPUT'), Type.Literal('OUTPUT')]),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Array(
                        Type.Object(
                          {
                            id: Type.String(),
                            created: Type.String(),
                            updated: Type.String(),
                            projectId: Type.String(),
                            flowId: Type.String(),
                            parentRunId: Type.Optional(Type.String()),
                            failParentOnFailure: Type.Boolean(),
                            triggeredBy: Type.Optional(Type.String()),
                            tags: Type.Optional(Type.Array(Type.String())),
                            flowVersionId: Type.String(),
                            flowVersion: Type.Optional(
                              Type.Object(
                                { displayName: Type.Optional(Type.String()) },
                                { additionalProperties: false },
                              ),
                            ),
                            logsFileId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            status: Type.Union([
                              Type.Literal('FAILED'),
                              Type.Literal('QUOTA_EXCEEDED'),
                              Type.Literal('INTERNAL_ERROR'),
                              Type.Literal('PAUSED'),
                              Type.Literal('QUEUED'),
                              Type.Literal('RUNNING'),
                              Type.Literal('SUCCEEDED'),
                              Type.Literal('MEMORY_LIMIT_EXCEEDED'),
                              Type.Literal('TIMEOUT'),
                              Type.Literal('CANCELED'),
                              Type.Literal('LOG_SIZE_EXCEEDED'),
                            ]),
                            startTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            finishTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            environment: Type.Union([
                              Type.Literal('PRODUCTION'),
                              Type.Literal('TESTING'),
                            ]),
                            failedStep: Type.Optional(
                              Type.Object(
                                { name: Type.String(), displayName: Type.String() },
                                { additionalProperties: false },
                              ),
                            ),
                            stepNameToTest: Type.Optional(Type.String()),
                            archivedAt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            stepsCount: Type.Optional(Type.Number()),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          flowId: Type.Optional(Type.Array(Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }))),
          tags: Type.Optional(Type.Array(Type.String())),
          status: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('FAILED'),
                Type.Literal('QUOTA_EXCEEDED'),
                Type.Literal('INTERNAL_ERROR'),
                Type.Literal('PAUSED'),
                Type.Literal('QUEUED'),
                Type.Literal('RUNNING'),
                Type.Literal('SUCCEEDED'),
                Type.Literal('MEMORY_LIMIT_EXCEEDED'),
                Type.Literal('TIMEOUT'),
                Type.Literal('CANCELED'),
                Type.Literal('LOG_SIZE_EXCEEDED'),
              ]),
            ),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          createdAfter: Type.Optional(Type.String()),
          createdBefore: Type.Optional(Type.String()),
          projectId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
          failedStepName: Type.Optional(Type.String()),
          flowRunIds: Type.Optional(Type.Array(Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }))),
          includeArchived: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Array(
                        Type.Object(
                          {
                            status: Type.Union([
                              Type.Literal('FAILED'),
                              Type.Literal('QUOTA_EXCEEDED'),
                              Type.Literal('INTERNAL_ERROR'),
                              Type.Literal('PAUSED'),
                              Type.Literal('QUEUED'),
                              Type.Literal('RUNNING'),
                              Type.Literal('SUCCEEDED'),
                              Type.Literal('MEMORY_LIMIT_EXCEEDED'),
                              Type.Literal('TIMEOUT'),
                              Type.Literal('CANCELED'),
                              Type.Literal('LOG_SIZE_EXCEEDED'),
                            ]),
                            count: Type.Number(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
          createdAfter: Type.Optional(Type.String()),
          createdBefore: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(FlowRunSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
          flowRunIds: Type.Optional(Type.Array(Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }))),
          excludeFlowRunIds: Type.Optional(
            Type.Array(Type.String({ pattern: '^[0-9a-zA-Z]{21}$' })),
          ),
          status: Type.Optional(
            Type.Array(Type.Union([Type.Literal('PAUSED'), Type.Literal('QUEUED')])),
          ),
          flowId: Type.Optional(Type.Array(Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }))),
          createdAfter: Type.Optional(Type.String()),
          createdBefore: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Array(AppConnectionSchema),
                      next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          projectId: Type.String(),
          scope: Type.Optional(Type.Union([Type.Literal('PROJECT'), Type.Literal('PLATFORM')])),
          pieceName: Type.Optional(Type.Array(Type.String())),
          displayName: Type.Optional(Type.String()),
          status: Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('ACTIVE'), Type.Literal('MISSING'), Type.Literal('ERROR')]),
            ),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            {
              externalId: Type.String(),
              displayName: Type.String(),
              pieceName: Type.String(),
              projectId: Type.String(),
              metadata: Type.Optional(
                Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
              ),
              pieceVersion: Type.Optional(Type.String()),
              type: Type.Literal('SECRET_TEXT'),
              value: Type.Object({
                type: Type.Literal('SECRET_TEXT'),
                secret_text: Type.String({ minLength: 1 }),
              }),
            },
            { description: 'Secret Text' },
          ),
          Type.Object(
            {
              externalId: Type.String(),
              displayName: Type.String(),
              pieceName: Type.String(),
              projectId: Type.String(),
              metadata: Type.Optional(
                Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
              ),
              pieceVersion: Type.Optional(Type.String()),
              type: Type.Literal('OAUTH2'),
              value: Type.Object({
                client_id: Type.String({ minLength: 1 }),
                code: Type.String({ minLength: 1 }),
                code_challenge: Type.Optional(Type.String()),
                scope: Type.String(),
                authorization_method: Type.Optional(
                  Type.Union([Type.Literal('HEADER'), Type.Literal('BODY')]),
                ),
                client_secret: Type.String({ minLength: 1 }),
                grant_type: Type.Optional(
                  Type.Union([
                    Type.Literal('authorization_code'),
                    Type.Literal('client_credentials'),
                  ]),
                ),
                props: Type.Optional(
                  Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
                ),
                redirect_url: Type.String({ minLength: 1 }),
                type: Type.Literal('OAUTH2'),
              }),
            },
            { description: 'OAuth2' },
          ),
          Type.Object(
            {
              externalId: Type.String(),
              displayName: Type.String(),
              pieceName: Type.String(),
              projectId: Type.String(),
              metadata: Type.Optional(
                Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
              ),
              pieceVersion: Type.Optional(Type.String()),
              type: Type.Literal('CLOUD_OAUTH2'),
              value: Type.Object({
                client_id: Type.String({ minLength: 1 }),
                code: Type.String({ minLength: 1 }),
                code_challenge: Type.Optional(Type.String()),
                scope: Type.String(),
                authorization_method: Type.Optional(
                  Type.Union([Type.Literal('HEADER'), Type.Literal('BODY')]),
                ),
                props: Type.Optional(
                  Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
                ),
                type: Type.Literal('CLOUD_OAUTH2'),
              }),
            },
            { description: 'Cloud OAuth2' },
          ),
          Type.Object(
            {
              externalId: Type.String(),
              displayName: Type.String(),
              pieceName: Type.String(),
              projectId: Type.String(),
              metadata: Type.Optional(
                Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
              ),
              pieceVersion: Type.Optional(Type.String()),
              type: Type.Literal('PLATFORM_OAUTH2'),
              value: Type.Object({
                client_id: Type.String({ minLength: 1 }),
                code: Type.String({ minLength: 1 }),
                code_challenge: Type.Optional(Type.String()),
                scope: Type.String(),
                authorization_method: Type.Optional(
                  Type.Union([Type.Literal('HEADER'), Type.Literal('BODY')]),
                ),
                props: Type.Optional(
                  Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
                ),
                type: Type.Literal('PLATFORM_OAUTH2'),
                redirect_url: Type.String({ minLength: 1 }),
              }),
            },
            { description: 'Platform OAuth2' },
          ),
          Type.Object(
            {
              externalId: Type.String(),
              displayName: Type.String(),
              pieceName: Type.String(),
              projectId: Type.String(),
              metadata: Type.Optional(
                Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
              ),
              pieceVersion: Type.Optional(Type.String()),
              type: Type.Literal('BASIC_AUTH'),
              value: Type.Object({
                username: Type.String({ minLength: 1 }),
                password: Type.String({ minLength: 1 }),
                type: Type.Literal('BASIC_AUTH'),
              }),
            },
            { description: 'Basic Auth' },
          ),
          Type.Object(
            {
              externalId: Type.String(),
              displayName: Type.String(),
              pieceName: Type.String(),
              projectId: Type.String(),
              metadata: Type.Optional(
                Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
              ),
              pieceVersion: Type.Optional(Type.String()),
              type: Type.Literal('CUSTOM_AUTH'),
              value: Type.Object({
                type: Type.Literal('CUSTOM_AUTH'),
                props: Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
              }),
            },
            { description: 'Custom Auth' },
          ),
          Type.Object(
            {
              externalId: Type.String(),
              displayName: Type.String(),
              pieceName: Type.String(),
              projectId: Type.String(),
              metadata: Type.Optional(
                Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
              ),
              pieceVersion: Type.Optional(Type.String()),
              type: Type.Literal('NO_AUTH'),
              value: Type.Object({ type: Type.Literal('NO_AUTH') }),
            },
            { description: 'No Auth' },
          ),
          Type.Object(
            {
              externalId: Type.String(),
              displayName: Type.String(),
              pieceName: Type.String(),
              projectId: Type.String(),
              metadata: Type.Optional(
                Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
              ),
              pieceVersion: Type.Optional(Type.String()),
              type: Type.Literal('PLACEHOLDER'),
            },
            { description: 'Placeholder' },
          ),
        ]),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppConnectionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Array(
                        Type.Object(
                          {
                            firstName: Type.String(),
                            lastName: Type.String(),
                            email: Type.String(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          sourceAppConnectionId: Type.String(),
          targetAppConnectionId: Type.String(),
          projectId: Type.String(),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    { authorizationUrl: Type.String(), codeVerifier: Type.Optional(Type.String()) },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          pieceName: Type.String(),
          pieceVersion: Type.Optional(Type.String()),
          projectId: Type.Optional(Type.String()),
          clientId: Type.String(),
          redirectUrl: Type.String(),
          props: Type.Optional(
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Array(VariableSchema),
                      next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String(),
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String()),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String(),
          name: Type.String({ pattern: '^[a-zA-Z0-9_]+$', minLength: 1 }),
          value: Type.String({ minLength: 1 }),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(VariableSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          value: Type.Optional(Type.String({ minLength: 1 })),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      federatedAuthProviders: Type.Optional(
                        Type.Union([
                          Type.Object(
                            {
                              saml: Type.Optional(
                                Type.Union([
                                  Type.Object({}, { additionalProperties: false }),
                                  Type.Null(),
                                ]),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Null(),
                        ]),
                      ),
                      plan: Type.Object(
                        {
                          plan: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          includedAiCredits: Type.Number(),
                          lastFreeAiCreditsRenewalDate: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          tablesEnabled: Type.Boolean(),
                          eventStreamingEnabled: Type.Boolean(),
                          aiCreditsAutoTopUpState: Type.Union([
                            Type.Literal('enabled'),
                            Type.Literal('disabled'),
                          ]),
                          aiCreditsAutoTopUpThreshold: Type.Optional(
                            Type.Union([Type.Number(), Type.Null()]),
                          ),
                          aiCreditsAutoTopUpCreditsToAdd: Type.Optional(
                            Type.Union([Type.Number(), Type.Null()]),
                          ),
                          maxAutoTopUpCreditsMonthly: Type.Optional(
                            Type.Union([Type.Number(), Type.Null()]),
                          ),
                          environmentsEnabled: Type.Boolean(),
                          analyticsEnabled: Type.Boolean(),
                          showPoweredBy: Type.Boolean(),
                          auditLogEnabled: Type.Boolean(),
                          embeddingEnabled: Type.Boolean(),
                          agentsEnabled: Type.Boolean(),
                          aiProvidersEnabled: Type.Boolean(),
                          chatEnabled: Type.Boolean(),
                          managePiecesEnabled: Type.Boolean(),
                          manageTemplatesEnabled: Type.Boolean(),
                          customAppearanceEnabled: Type.Boolean(),
                          teamProjectsLimit: Type.Union([
                            Type.Literal('NONE'),
                            Type.Literal('ONE'),
                            Type.Literal('UNLIMITED'),
                          ]),
                          projectRolesEnabled: Type.Boolean(),
                          globalConnectionsEnabled: Type.Boolean(),
                          customRolesEnabled: Type.Boolean(),
                          apiKeysEnabled: Type.Boolean(),
                          ssoEnabled: Type.Boolean(),
                          secretManagersEnabled: Type.Boolean(),
                          scimEnabled: Type.Boolean(),
                          licenseKey: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          licenseExpiresAt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          stripeCustomerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                          stripeSubscriptionId: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          stripeSubscriptionStatus: Type.Optional(
                            Type.Union([Type.String(), Type.Null()]),
                          ),
                          stripeSubscriptionStartDate: Type.Optional(
                            Type.Union([Type.Number(), Type.Null()]),
                          ),
                          stripeSubscriptionEndDate: Type.Optional(
                            Type.Union([Type.Number(), Type.Null()]),
                          ),
                          stripeSubscriptionCancelDate: Type.Optional(
                            Type.Union([Type.Number(), Type.Null()]),
                          ),
                          projectsLimit: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                          activeFlowsLimit: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                          dedicatedWorkers: Type.Optional(
                            Type.Union([
                              Type.Object(
                                { trustedEnvironment: Type.Boolean() },
                                { additionalProperties: false },
                              ),
                              Type.Null(),
                            ]),
                          ),
                          canary: Type.Boolean(),
                          customDomainsEnabled: Type.Boolean(),
                          workerGroupId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        },
                        { additionalProperties: false },
                      ),
                      usage: Type.Optional(
                        Type.Object(
                          {
                            totalAiCreditsUsed: Type.Number(),
                            totalAiCreditsUsedThisMonth: Type.Number(),
                            aiCreditsRemaining: Type.Number(),
                            aiCreditsLimit: Type.Number(),
                            activeFlows: Type.Number(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      id: Type.String(),
                      created: Type.String(),
                      updated: Type.String(),
                      ownerId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
                      name: Type.String(),
                      primaryColor: Type.String(),
                      logoIconUrl: Type.String(),
                      fullLogoUrl: Type.String(),
                      favIconUrl: Type.String(),
                      filteredPieceNames: Type.Array(Type.String()),
                      filteredPieceBehavior: Type.Union([
                        Type.Literal('ALLOWED'),
                        Type.Literal('BLOCKED'),
                      ]),
                      cloudAuthEnabled: Type.Boolean(),
                      googleAuthEnabled: Type.Boolean(),
                      enforceAllowedAuthDomains: Type.Boolean(),
                      allowedAuthDomains: Type.Array(Type.String()),
                      allowedEmbedOrigins: Type.Array(Type.String()),
                      ssoDomain: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      ssoDomainVerification: Type.Optional(
                        Type.Union([
                          Type.Object(
                            {
                              status: Type.Union([
                                Type.Literal('PENDING_VERIFICATION'),
                                Type.Literal('VERIFIED'),
                              ]),
                              record: Type.Object(
                                {
                                  type: Type.Literal('TXT'),
                                  name: Type.String(),
                                  value: Type.String(),
                                },
                                { additionalProperties: false },
                              ),
                              createdAt: Type.String(),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Null(),
                        ]),
                      ),
                      emailAuthEnabled: Type.Boolean(),
                      pinnedPieces: Type.Array(Type.String()),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ disabledTools: Type.Optional(Type.Array(Type.String())) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/projects/:projectId/mcp-server/rotate',
    describeRoute({
      tags: ['mcp'],
      description: 'Rotate the MCP server token',
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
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
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ disabledTools: Type.Optional(Type.Array(Type.String())) })),
    ),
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
      toStandardSchemaV1(
        Type.Object({ authRequestId: Type.String(), projectId: Type.Optional(Type.String()) }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          type: Type.Literal('MCP'),
          toolName: Type.String({ minLength: 1 }),
          serverUrl: Type.String({ format: 'uri' }),
          protocol: Type.Union([
            Type.Literal('sse'),
            Type.Literal('streamable-http'),
            Type.Literal('http'),
          ]),
          auth: Type.Union([
            Type.Object({ type: Type.Literal('none') }),
            Type.Object({ type: Type.Literal('access_token'), accessToken: Type.String() }),
            Type.Object({
              type: Type.Literal('api_key'),
              apiKey: Type.String(),
              apiKeyHeader: Type.String(),
            }),
            Type.Object({
              type: Type.Literal('headers'),
              headers: Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
            }),
          ]),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Array(UserSchema),
                      next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          externalId: Type.Optional(Type.String()),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.String(),
                      email: Type.String(),
                      firstName: Type.String(),
                      status: Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE')]),
                      externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      platformId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      platformRole: Type.Union([
                        Type.Literal('ADMIN'),
                        Type.Literal('MEMBER'),
                        Type.Literal('OPERATOR'),
                      ]),
                      lastName: Type.String(),
                      created: Type.String(),
                      updated: Type.String(),
                      lastActiveDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      imageUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      badges: Type.Array(
                        Type.Object(
                          { name: Type.String(), created: Type.String() },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UserSchema)) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(Type.Union([Type.Literal('ACTIVE'), Type.Literal('INACTIVE')])),
          platformRole: Type.Optional(
            Type.Union([Type.Literal('ADMIN'), Type.Literal('MEMBER'), Type.Literal('OPERATOR')]),
          ),
          externalId: Type.Optional(Type.String()),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Array(UserInvitationSchema),
                      next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          type: Type.Union([Type.Literal('PLATFORM'), Type.Literal('PROJECT')]),
          projectId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          status: Type.Optional(Type.Union([Type.Literal('PENDING'), Type.Literal('ACCEPTED')])),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.String(),
                      created: Type.String(),
                      updated: Type.String(),
                      email: Type.String(),
                      status: Type.Union([Type.Literal('PENDING'), Type.Literal('ACCEPTED')]),
                      type: Type.Union([Type.Literal('PLATFORM'), Type.Literal('PROJECT')]),
                      platformId: Type.String(),
                      platformRole: Type.Optional(
                        Type.Union([
                          Type.Union([
                            Type.Literal('ADMIN'),
                            Type.Literal('MEMBER'),
                            Type.Literal('OPERATOR'),
                          ]),
                          Type.Null(),
                        ]),
                      ),
                      projectId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      projectRoleId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      projectRole: Type.Optional(
                        Type.Union([
                          Type.Object(
                            {
                              id: Type.String(),
                              created: Type.String(),
                              updated: Type.String(),
                              name: Type.String(),
                              permissions: Type.Array(Type.String()),
                              platformId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              type: Type.String(),
                              userCount: Type.Optional(Type.Number()),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Null(),
                        ]),
                      ),
                      link: Type.Optional(Type.String()),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({
            type: Type.Literal('PROJECT'),
            email: Type.String(),
            projectId: Type.String(),
            projectRole: Type.String(),
          }),
          Type.Object({
            type: Type.Literal('PLATFORM'),
            email: Type.String(),
            platformRole: Type.Union([
              Type.Literal('ADMIN'),
              Type.Literal('MEMBER'),
              Type.Literal('OPERATOR'),
            ]),
          }),
        ]),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      queues: Type.Array(
                        Type.Object(
                          { name: Type.String(), waiting: Type.Number(), active: Type.Number() },
                          { additionalProperties: false },
                        ),
                      ),
                    },
                    { additionalProperties: false },
                  ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.String(),
                      created: Type.String(),
                      updated: Type.String(),
                      name: Type.String(),
                      folderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      projectId: Type.String(),
                      externalId: Type.String(),
                      status: Type.Optional(
                        Type.Union([
                          Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')]),
                          Type.Null(),
                        ]),
                      ),
                      trigger: Type.Optional(
                        Type.Union([
                          Type.Union([
                            Type.Literal('ON_NEW_RECORD'),
                            Type.Literal('ON_UPDATE_RECORD'),
                          ]),
                          Type.Null(),
                        ]),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          trigger: Type.Optional(
            Type.Union([Type.Literal('ON_NEW_RECORD'), Type.Literal('ON_UPDATE_RECORD')]),
          ),
          status: Type.Optional(Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')])),
          folderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Array(
                        Type.Object(
                          {
                            id: Type.String(),
                            created: Type.String(),
                            updated: Type.String(),
                            name: Type.String(),
                            folderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            projectId: Type.String(),
                            externalId: Type.String(),
                            status: Type.Optional(
                              Type.Union([
                                Type.Union([Type.Literal('ENABLED'), Type.Literal('DISABLED')]),
                                Type.Null(),
                              ]),
                            ),
                            trigger: Type.Optional(
                              Type.Union([
                                Type.Union([
                                  Type.Literal('ON_NEW_RECORD'),
                                  Type.Literal('ON_UPDATE_RECORD'),
                                ]),
                                Type.Null(),
                              ]),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String(),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          externalIds: Type.Optional(Type.Array(Type.String())),
          folderId: Type.Optional(Type.String()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      name: Type.String(),
                      type: Type.Union([
                        Type.Literal('OFFICIAL'),
                        Type.Literal('SHARED'),
                        Type.Literal('CUSTOM'),
                      ]),
                      summary: Type.String(),
                      description: Type.String(),
                      tags: Type.Array(
                        Type.Object(
                          {
                            title: Type.String(),
                            color: Type.String({ pattern: '^#[0-9A-Fa-f]{6}$' }),
                            icon: Type.Optional(Type.String()),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      blogUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      metadata: Type.Optional(
                        Type.Union([
                          Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
                          Type.Null(),
                        ]),
                      ),
                      author: Type.String(),
                      categories: Type.Array(Type.String()),
                      pieces: Type.Array(Type.String()),
                      flows: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              displayName: Type.String(),
                              trigger: Type.Union([
                                Type.Object(
                                  {
                                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                                    valid: Type.Boolean(),
                                    displayName: Type.String(),
                                    nextAction: Type.Optional(Type.Any()),
                                    lastUpdatedDate: Type.String(),
                                    type: Type.Literal('PIECE_TRIGGER'),
                                    settings: Type.Object(
                                      {
                                        sampleData: Type.Optional(
                                          Type.Object(
                                            {
                                              sampleDataFileId: Type.Optional(Type.String()),
                                              sampleDataInputFileId: Type.Optional(Type.String()),
                                              lastTestDate: Type.Optional(Type.String()),
                                            },
                                            { additionalProperties: false },
                                          ),
                                        ),
                                        propertySettings: Type.Record(
                                          Type.String(),
                                          Type.Object(
                                            {
                                              type: Type.Union([
                                                Type.Literal('MANUAL'),
                                                Type.Literal('DYNAMIC'),
                                              ]),
                                              schema: Type.Optional(Type.Any()),
                                            },
                                            { additionalProperties: false },
                                          ),
                                          { propertyNames: Type.String() },
                                        ),
                                        customLogoUrl: Type.Optional(Type.String()),
                                        pieceName: Type.String(),
                                        pieceVersion: Type.String({
                                          pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$',
                                        }),
                                        triggerName: Type.Optional(Type.String()),
                                        input: Type.Record(Type.String(), Type.Any(), {
                                          propertyNames: Type.String(),
                                        }),
                                      },
                                      { additionalProperties: false },
                                    ),
                                  },
                                  { additionalProperties: false },
                                ),
                                Type.Object(
                                  {
                                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                                    valid: Type.Boolean(),
                                    displayName: Type.String(),
                                    nextAction: Type.Optional(Type.Any()),
                                    lastUpdatedDate: Type.String(),
                                    type: Type.Literal('EMPTY'),
                                    settings: Type.Any(),
                                  },
                                  { additionalProperties: false },
                                ),
                              ]),
                              valid: Type.Boolean(),
                              schemaVersion: Type.Optional(
                                Type.Union([Type.String(), Type.Null()]),
                              ),
                              description: Type.Optional(Type.String()),
                              notes: Type.Optional(
                                Type.Array(
                                  Type.Object(
                                    {
                                      id: Type.String(),
                                      content: Type.String(),
                                      ownerId: Type.Optional(
                                        Type.Union([Type.String(), Type.Null()]),
                                      ),
                                      color: Type.Union([
                                        Type.Literal('orange'),
                                        Type.Literal('red'),
                                        Type.Literal('green'),
                                        Type.Literal('blue'),
                                        Type.Literal('purple'),
                                        Type.Literal('yellow'),
                                      ]),
                                      position: Type.Object(
                                        { x: Type.Number(), y: Type.Number() },
                                        { additionalProperties: false },
                                      ),
                                      size: Type.Object(
                                        { width: Type.Number(), height: Type.Number() },
                                        { additionalProperties: false },
                                      ),
                                      createdAt: Type.String(),
                                      updatedAt: Type.String(),
                                    },
                                    { additionalProperties: false },
                                  ),
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      ),
                      tables: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              name: Type.String(),
                              externalId: Type.String(),
                              fields: Type.Array(
                                Type.Object(
                                  {
                                    name: Type.String(),
                                    type: Type.String(),
                                    data: Type.Optional(
                                      Type.Union([
                                        Type.Object(
                                          {
                                            options: Type.Array(
                                              Type.Object(
                                                { value: Type.String() },
                                                { additionalProperties: false },
                                              ),
                                            ),
                                          },
                                          { additionalProperties: false },
                                        ),
                                        Type.Null(),
                                      ]),
                                    ),
                                    externalId: Type.String(),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                              status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              trigger: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                              data: Type.Optional(
                                Type.Union([
                                  Type.Object(
                                    {
                                      type: Type.Literal('CSV'),
                                      rows: Type.Array(
                                        Type.Array(
                                          Type.Object(
                                            { fieldId: Type.String(), value: Type.String() },
                                            { additionalProperties: false },
                                          ),
                                        ),
                                      ),
                                    },
                                    { additionalProperties: false },
                                  ),
                                  Type.Null(),
                                ]),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      ),
                      status: Type.Union([Type.Literal('PUBLISHED'), Type.Literal('ARCHIVED')]),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Number())) } },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ projectId: Type.String(), folderId: Type.Optional(Type.String()) }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      fields: Type.Array(
                        Type.Object(
                          { id: Type.String(), name: Type.String() },
                          { additionalProperties: false },
                        ),
                      ),
                      rows: Type.Array(
                        Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
                      ),
                      name: Type.String(),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          events: Type.Array(
            Type.Union([
              Type.Literal('RECORD_CREATED'),
              Type.Literal('RECORD_UPDATED'),
              Type.Literal('RECORD_DELETED'),
            ]),
          ),
          webhookUrl: Type.String(),
          flowId: Type.String(),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String(), webhookId: Type.String() })),
    ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.String(),
                      created: Type.String(),
                      updated: Type.String(),
                      tableId: Type.String(),
                      projectId: Type.String(),
                      cells: Type.Record(
                        Type.String(),
                        Type.Object(
                          {
                            updated: Type.String(),
                            created: Type.String(),
                            value: Type.Any(),
                            fieldName: Type.String(),
                          },
                          { additionalProperties: false },
                        ),
                        { propertyNames: Type.String() },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          cells: Type.Optional(
            Type.Array(
              Type.Object({
                fieldId: Type.String(),
                value: Type.Union([Type.String(), Type.Null()]),
              }),
            ),
          ),
          tableId: Type.String(),
          agentUpdate: Type.Optional(Type.Boolean()),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Array(
                        Type.Object(
                          {
                            id: Type.String(),
                            created: Type.String(),
                            updated: Type.String(),
                            tableId: Type.String(),
                            projectId: Type.String(),
                            cells: Type.Record(
                              Type.String(),
                              Type.Object(
                                {
                                  updated: Type.String(),
                                  created: Type.String(),
                                  value: Type.Any(),
                                  fieldName: Type.String(),
                                },
                                { additionalProperties: false },
                              ),
                              { propertyNames: Type.String() },
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          tableId: Type.String(),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          filters: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Object({
                  fieldId: Type.String(),
                  operator: Type.Literal('eq'),
                  value: Type.String(),
                }),
                Type.Object({
                  fieldId: Type.String(),
                  operator: Type.Literal('neq'),
                  value: Type.String(),
                }),
                Type.Object({
                  fieldId: Type.String(),
                  operator: Type.Literal('gt'),
                  value: Type.String(),
                }),
                Type.Object({
                  fieldId: Type.String(),
                  operator: Type.Literal('gte'),
                  value: Type.String(),
                }),
                Type.Object({
                  fieldId: Type.String(),
                  operator: Type.Literal('lt'),
                  value: Type.String(),
                }),
                Type.Object({
                  fieldId: Type.String(),
                  operator: Type.Literal('lte'),
                  value: Type.String(),
                }),
                Type.Object({
                  fieldId: Type.String(),
                  operator: Type.Literal('co'),
                  value: Type.String(),
                }),
                Type.Object({ fieldId: Type.String(), operator: Type.Literal('exists') }),
                Type.Object({ fieldId: Type.String(), operator: Type.Literal('not_exists') }),
              ]),
            ),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object(
                      {
                        id: Type.String(),
                        created: Type.String(),
                        updated: Type.String(),
                        tableId: Type.String(),
                        projectId: Type.String(),
                        cells: Type.Record(
                          Type.String(),
                          Type.Object(
                            {
                              updated: Type.String(),
                              created: Type.String(),
                              value: Type.Any(),
                              fieldName: Type.String(),
                            },
                            { additionalProperties: false },
                          ),
                          { propertyNames: Type.String() },
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ tableId: Type.String(), ids: Type.Array(Type.String()) })),
    ),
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
    validator('query', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ id: Type.String() }, { additionalProperties: false }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ fileId: Type.String(), displayName: Type.String() })),
    ),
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
    validator('query', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          file: Type.Object({
            filename: Type.String(),
            data: Type.Any(),
            type: Type.Literal('file'),
            mimetype: Type.Optional(Type.String()),
          }),
          displayName: Type.String(),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ projectId: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          chunks: Type.Array(
            Type.Object({
              id: Type.Optional(Type.String()),
              content: Type.Optional(Type.String()),
              embedding: Type.Optional(Type.Array(Type.Number(), { minItems: 768, maxItems: 768 })),
              chunkIndex: Type.Optional(Type.Number()),
              metadata: Type.Optional(
                Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
              ),
            }),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          embedded: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
        }),
      ),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          knowledgeBaseFileIds: Type.Array(Type.String()),
          queryEmbedding: Type.Array(Type.Number(), { minItems: 768, maxItems: 768 }),
          limit: Type.Optional(Type.Integer({ minimum: 1, maximum: 100, default: 5 })),
          similarityThreshold: Type.Optional(Type.Number({ minimum: 0, maximum: 1 })),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String()),
          summary: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          tags: Type.Optional(
            Type.Array(
              Type.Object({
                title: Type.String(),
                color: Type.String({ pattern: '^#[0-9A-Fa-f]{6}$' }),
                icon: Type.Optional(Type.String()),
              }),
            ),
          ),
          blogUrl: Type.Optional(Type.String()),
          metadata: Type.Optional(
            Type.Union([
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
              Type.Null(),
            ]),
          ),
          status: Type.Optional(Type.Union([Type.Literal('PUBLISHED'), Type.Literal('ARCHIVED')])),
          categories: Type.Optional(Type.Array(Type.String())),
          flows: Type.Optional(
            Type.Array(
              Type.Object({
                displayName: Type.String(),
                trigger: Type.Union([
                  Type.Object({
                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                    valid: Type.Boolean(),
                    displayName: Type.String(),
                    nextAction: Type.Optional(Type.Any()),
                    lastUpdatedDate: Type.String(),
                    type: Type.Literal('PIECE_TRIGGER'),
                    settings: Type.Object({
                      sampleData: Type.Optional(
                        Type.Object({
                          sampleDataFileId: Type.Optional(Type.String()),
                          sampleDataInputFileId: Type.Optional(Type.String()),
                          lastTestDate: Type.Optional(Type.String()),
                        }),
                      ),
                      propertySettings: Type.Record(
                        Type.String(),
                        Type.Object({
                          type: Type.Union([Type.Literal('MANUAL'), Type.Literal('DYNAMIC')]),
                          schema: Type.Optional(Type.Any()),
                        }),
                        { propertyNames: Type.String() },
                      ),
                      customLogoUrl: Type.Optional(Type.String()),
                      pieceName: Type.String(),
                      pieceVersion: Type.String({ pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$' }),
                      triggerName: Type.Optional(Type.String()),
                      input: Type.Record(Type.String(), Type.Any(), {
                        propertyNames: Type.String(),
                      }),
                    }),
                  }),
                  Type.Object({
                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                    valid: Type.Boolean(),
                    displayName: Type.String(),
                    nextAction: Type.Optional(Type.Any()),
                    lastUpdatedDate: Type.String(),
                    type: Type.Literal('EMPTY'),
                    settings: Type.Any(),
                  }),
                ]),
                valid: Type.Boolean(),
                schemaVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                description: Type.Optional(Type.String()),
                notes: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.String(),
                      content: Type.String(),
                      ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      color: Type.Union([
                        Type.Literal('orange'),
                        Type.Literal('red'),
                        Type.Literal('green'),
                        Type.Literal('blue'),
                        Type.Literal('purple'),
                        Type.Literal('yellow'),
                      ]),
                      position: Type.Object({ x: Type.Number(), y: Type.Number() }),
                      size: Type.Object({ width: Type.Number(), height: Type.Number() }),
                      createdAt: Type.String(),
                      updatedAt: Type.String(),
                    }),
                  ),
                ),
              }),
            ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
      toStandardSchemaV1(
        Type.Object({
          type: Type.Optional(
            Type.Union([Type.Literal('OFFICIAL'), Type.Literal('SHARED'), Type.Literal('CUSTOM')]),
          ),
          pieces: Type.Optional(Type.Array(Type.String())),
          tags: Type.Optional(Type.Array(Type.String())),
          search: Type.Optional(Type.String()),
          category: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          name: Type.String(),
          summary: Type.String(),
          description: Type.String(),
          tags: Type.Optional(
            Type.Array(
              Type.Object({
                title: Type.String(),
                color: Type.String({ pattern: '^#[0-9A-Fa-f]{6}$' }),
                icon: Type.Optional(Type.String()),
              }),
            ),
          ),
          blogUrl: Type.Optional(Type.String()),
          metadata: Type.Optional(
            Type.Union([
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
              Type.Null(),
            ]),
          ),
          author: Type.String(),
          categories: Type.Array(Type.String()),
          type: Type.Union([
            Type.Literal('OFFICIAL'),
            Type.Literal('SHARED'),
            Type.Literal('CUSTOM'),
          ]),
          flows: Type.Optional(
            Type.Array(
              Type.Object({
                displayName: Type.String(),
                trigger: Type.Union([
                  Type.Object({
                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                    valid: Type.Boolean(),
                    displayName: Type.String(),
                    nextAction: Type.Optional(Type.Any()),
                    lastUpdatedDate: Type.String(),
                    type: Type.Literal('PIECE_TRIGGER'),
                    settings: Type.Object({
                      sampleData: Type.Optional(
                        Type.Object({
                          sampleDataFileId: Type.Optional(Type.String()),
                          sampleDataInputFileId: Type.Optional(Type.String()),
                          lastTestDate: Type.Optional(Type.String()),
                        }),
                      ),
                      propertySettings: Type.Record(
                        Type.String(),
                        Type.Object({
                          type: Type.Union([Type.Literal('MANUAL'), Type.Literal('DYNAMIC')]),
                          schema: Type.Optional(Type.Any()),
                        }),
                        { propertyNames: Type.String() },
                      ),
                      customLogoUrl: Type.Optional(Type.String()),
                      pieceName: Type.String(),
                      pieceVersion: Type.String({ pattern: '^([~^])?[0-9]+\\.[0-9]+\\.[0-9]+$' }),
                      triggerName: Type.Optional(Type.String()),
                      input: Type.Record(Type.String(), Type.Any(), {
                        propertyNames: Type.String(),
                      }),
                    }),
                  }),
                  Type.Object({
                    name: Type.String({ pattern: '^[a-zA-Z_][a-zA-Z0-9_]*$' }),
                    valid: Type.Boolean(),
                    displayName: Type.String(),
                    nextAction: Type.Optional(Type.Any()),
                    lastUpdatedDate: Type.String(),
                    type: Type.Literal('EMPTY'),
                    settings: Type.Any(),
                  }),
                ]),
                valid: Type.Boolean(),
                schemaVersion: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                description: Type.Optional(Type.String()),
                notes: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.String(),
                      content: Type.String(),
                      ownerId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      color: Type.Union([
                        Type.Literal('orange'),
                        Type.Literal('red'),
                        Type.Literal('green'),
                        Type.Literal('blue'),
                        Type.Literal('purple'),
                        Type.Literal('yellow'),
                      ]),
                      position: Type.Object({ x: Type.Number(), y: Type.Number() }),
                      size: Type.Object({ width: Type.Number(), height: Type.Number() }),
                      createdAt: Type.String(),
                      updatedAt: Type.String(),
                    }),
                  ),
                ),
              }),
            ),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Array(ProjectSchema),
                      next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          externalId: Type.Optional(Type.String()),
          externalUserId: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
          displayName: Type.Optional(Type.String()),
          types: Type.Optional(
            Type.Array(Type.Union([Type.Literal('TEAM'), Type.Literal('PERSONAL')])),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProjectSchema)) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          displayName: Type.String({ pattern: '^[^./]+$' }),
          externalId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          metadata: Type.Optional(
            Type.Union([
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
              Type.Null(),
            ]),
          ),
          maxConcurrentJobs: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
          globalConnectionExternalIds: Type.Optional(Type.Array(Type.String())),
          alertReceiverEmail: Type.Optional(
            Type.Union([
              Type.String({
                format: 'email',
                pattern:
                  "^(?!\\.)(?!.*\\.\\.)([A-Za-z0-9_'+\\-\\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\\-]*\\.)+[A-Za-z]{2,}$",
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProjectSchema)) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          releasesEnabled: Type.Optional(Type.Boolean()),
          displayName: Type.Optional(Type.String({ pattern: '^[^./]+$' })),
          externalId: Type.Optional(Type.String()),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          ),
          icon: Type.Optional(
            Type.Object({
              color: Type.Union([
                Type.Literal('RED'),
                Type.Literal('BLUE'),
                Type.Literal('YELLOW'),
                Type.Literal('PURPLE'),
                Type.Literal('GREEN'),
                Type.Literal('PINK'),
                Type.Literal('VIOLET'),
                Type.Literal('ORANGE'),
                Type.Literal('DARK_GREEN'),
                Type.Literal('CYAN'),
                Type.Literal('LAVENDER'),
                Type.Literal('DEEP_ORANGE'),
              ]),
            }),
          ),
          plan: Type.Optional(
            Type.Object({
              pieces: Type.Optional(Type.Array(Type.String())),
              piecesFilterType: Type.Optional(
                Type.Union([Type.Literal('NONE'), Type.Literal('ALLOWED')]),
              ),
            }),
          ),
          globalConnectionExternalIds: Type.Optional(Type.Array(Type.String())),
          maxConcurrentJobs: Type.Optional(
            Type.Union([
              Type.Integer({ exclusiveMinimum: 0, maximum: 9007199254740991 }),
              Type.Null(),
            ]),
          ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Array(
                        Type.Object(
                          {
                            id: Type.String(),
                            created: Type.String(),
                            updated: Type.String(),
                            platformId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
                            userId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
                            projectId: Type.String(),
                            projectRoleId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
                            user: UserSchema,
                            projectRole: Type.Object(
                              {
                                id: Type.String(),
                                created: Type.String(),
                                updated: Type.String(),
                                name: Type.String(),
                                permissions: Type.Array(Type.String()),
                                platformId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                type: Type.String(),
                                userCount: Type.Optional(Type.Number()),
                              },
                              { additionalProperties: false },
                            ),
                            project: Type.Object(
                              { id: Type.String(), displayName: Type.String() },
                              { additionalProperties: false },
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String(),
          projectRoleId: Type.Optional(Type.String()),
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({}, { additionalProperties: false })),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object(
            {
              packageType: Type.Literal('ARCHIVE'),
              scope: Type.Literal('PLATFORM'),
              pieceName: Type.String({ minLength: 1 }),
              pieceVersion: Type.String({ pattern: '^[0-9]+\\.[0-9]+\\.[0-9]+$' }),
              pieceArchive: Type.Object({
                filename: Type.String(),
                data: Type.Any(),
                type: Type.Literal('file'),
                mimetype: Type.Optional(Type.String()),
              }),
            },
            { description: 'Private Piece' },
          ),
          Type.Object(
            {
              packageType: Type.Literal('REGISTRY'),
              scope: Type.Literal('PLATFORM'),
              pieceName: Type.String({ minLength: 1 }),
              pieceVersion: Type.String({ pattern: '^[0-9]+\\.[0-9]+\\.[0-9]+$' }),
            },
            { description: 'NPM Piece' },
          ),
        ]),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(GitRepoSchema)) } },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          projectId: Type.String({ minLength: 1 }),
          remoteUrl: Type.String({ pattern: '^git@[A-Za-z0-9.-]+:[A-Za-z0-9._/-]+(\\.git)?$' }),
          branch: Type.String({ pattern: '^(?!-)[A-Za-z0-9._/-]{1,255}$' }),
          branchType: Type.Union([Type.Literal('PRODUCTION'), Type.Literal('DEVELOPMENT')]),
          sshPrivateKey: Type.String({ minLength: 1 }),
          slug: Type.String({ pattern: '^(?!\\.{1,2}$)[A-Za-z0-9._-]{1,128}$' }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Array(
                        Type.Union([
                          Type.Object(
                            {
                              id: Type.String(),
                              created: Type.String(),
                              updated: Type.String(),
                              platformId: Type.String(),
                              events: Type.Array(
                                Type.Union([
                                  Type.Literal('flow.created'),
                                  Type.Literal('flow.deleted'),
                                  Type.Literal('flow.updated'),
                                  Type.Literal('flow.published'),
                                  Type.Literal('flow.activated'),
                                  Type.Literal('flow.deactivated'),
                                  Type.Literal('flow.run.resumed'),
                                  Type.Literal('flow.run.started'),
                                  Type.Literal('flow.run.finished'),
                                  Type.Literal('flow.run.retried'),
                                  Type.Literal('folder.created'),
                                  Type.Literal('folder.updated'),
                                  Type.Literal('folder.deleted'),
                                  Type.Literal('connection.upserted'),
                                  Type.Literal('connection.deleted'),
                                  Type.Literal('user.signed.up'),
                                  Type.Literal('user.signed.in'),
                                  Type.Literal('user.password.reset'),
                                  Type.Literal('user.email.verified'),
                                  Type.Literal('signing.key.created'),
                                  Type.Literal('project.role.created'),
                                  Type.Literal('project.role.deleted'),
                                  Type.Literal('project.role.updated'),
                                  Type.Literal('project.release.created'),
                                ]),
                              ),
                              url: Type.String({ format: 'uri' }),
                              scope: Type.Literal('PLATFORM'),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Object(
                            {
                              id: Type.String(),
                              created: Type.String(),
                              updated: Type.String(),
                              platformId: Type.String(),
                              events: Type.Array(
                                Type.Union([
                                  Type.Literal('flow.created'),
                                  Type.Literal('flow.deleted'),
                                  Type.Literal('flow.updated'),
                                  Type.Literal('flow.published'),
                                  Type.Literal('flow.activated'),
                                  Type.Literal('flow.deactivated'),
                                  Type.Literal('flow.run.resumed'),
                                  Type.Literal('flow.run.started'),
                                  Type.Literal('flow.run.finished'),
                                  Type.Literal('flow.run.retried'),
                                  Type.Literal('folder.created'),
                                  Type.Literal('folder.updated'),
                                  Type.Literal('folder.deleted'),
                                  Type.Literal('connection.upserted'),
                                  Type.Literal('connection.deleted'),
                                  Type.Literal('user.signed.up'),
                                  Type.Literal('user.signed.in'),
                                  Type.Literal('user.password.reset'),
                                  Type.Literal('user.email.verified'),
                                  Type.Literal('signing.key.created'),
                                  Type.Literal('project.role.created'),
                                  Type.Literal('project.role.deleted'),
                                  Type.Literal('project.role.updated'),
                                  Type.Literal('project.release.created'),
                                ]),
                              ),
                              url: Type.String({ format: 'uri' }),
                              scope: Type.Literal('PROJECT'),
                              projectId: Type.String(),
                            },
                            { additionalProperties: false },
                          ),
                        ]),
                      ),
                      next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Array(
                        Type.Object(
                          {
                            id: Type.String(),
                            created: Type.String(),
                            updated: Type.String(),
                            platformId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
                            userId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
                            projectId: Type.String(),
                            projectRoleId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
                            user: UserSchema,
                            projectRole: Type.Object(
                              {
                                id: Type.String(),
                                created: Type.String(),
                                updated: Type.String(),
                                name: Type.String(),
                                permissions: Type.Array(Type.String()),
                                platformId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                                type: Type.String(),
                                userCount: Type.Optional(Type.Number()),
                              },
                              { additionalProperties: false },
                            ),
                            project: Type.Object(
                              { id: Type.String(), displayName: Type.String() },
                              { additionalProperties: false },
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ProjectReleaseSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({
            type: Type.Literal('ROLLBACK'),
            name: Type.String(),
            description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            selectedFlowsIds: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
            projectId: Type.String(),
            projectReleaseId: Type.String(),
          }),
          Type.Object({
            type: Type.Literal('PROJECT'),
            name: Type.String(),
            description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            selectedFlowsIds: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
            projectId: Type.String(),
            targetProjectId: Type.String(),
          }),
          Type.Object({
            type: Type.Literal('GIT'),
            name: Type.String(),
            description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            selectedFlowsIds: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
            projectId: Type.String(),
          }),
        ]),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Array(AppConnectionSchema),
                      next: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      previous: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          scope: Type.Optional(Type.Union([Type.Literal('PROJECT'), Type.Literal('PLATFORM')])),
          pieceName: Type.Optional(Type.Array(Type.String())),
          displayName: Type.Optional(Type.String()),
          status: Type.Optional(
            Type.Array(
              Type.Union([Type.Literal('ACTIVE'), Type.Literal('MISSING'), Type.Literal('ERROR')]),
            ),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppConnectionSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({
            displayName: Type.String(),
            pieceName: Type.String(),
            metadata: Type.Optional(
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            ),
            pieceVersion: Type.Optional(Type.String()),
            type: Type.Literal('SECRET_TEXT'),
            value: Type.Object({
              type: Type.Literal('SECRET_TEXT'),
              secret_text: Type.String({ minLength: 1 }),
            }),
            scope: Type.Literal('PLATFORM'),
            projectIds: Type.Array(Type.String()),
            externalId: Type.Optional(Type.String()),
            preSelectForNewProjects: Type.Optional(Type.Boolean()),
          }),
          Type.Object({
            displayName: Type.String(),
            pieceName: Type.String(),
            metadata: Type.Optional(
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            ),
            pieceVersion: Type.Optional(Type.String()),
            type: Type.Literal('OAUTH2'),
            value: Type.Object({
              client_id: Type.String({ minLength: 1 }),
              code: Type.String({ minLength: 1 }),
              code_challenge: Type.Optional(Type.String()),
              scope: Type.String(),
              authorization_method: Type.Optional(
                Type.Union([Type.Literal('HEADER'), Type.Literal('BODY')]),
              ),
              client_secret: Type.String({ minLength: 1 }),
              grant_type: Type.Optional(
                Type.Union([
                  Type.Literal('authorization_code'),
                  Type.Literal('client_credentials'),
                ]),
              ),
              props: Type.Optional(
                Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
              ),
              redirect_url: Type.String({ minLength: 1 }),
              type: Type.Literal('OAUTH2'),
            }),
            scope: Type.Literal('PLATFORM'),
            projectIds: Type.Array(Type.String()),
            externalId: Type.Optional(Type.String()),
            preSelectForNewProjects: Type.Optional(Type.Boolean()),
          }),
          Type.Object({
            displayName: Type.String(),
            pieceName: Type.String(),
            metadata: Type.Optional(
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            ),
            pieceVersion: Type.Optional(Type.String()),
            type: Type.Literal('CLOUD_OAUTH2'),
            value: Type.Object({
              client_id: Type.String({ minLength: 1 }),
              code: Type.String({ minLength: 1 }),
              code_challenge: Type.Optional(Type.String()),
              scope: Type.String(),
              authorization_method: Type.Optional(
                Type.Union([Type.Literal('HEADER'), Type.Literal('BODY')]),
              ),
              props: Type.Optional(
                Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
              ),
              type: Type.Literal('CLOUD_OAUTH2'),
            }),
            scope: Type.Literal('PLATFORM'),
            projectIds: Type.Array(Type.String()),
            externalId: Type.Optional(Type.String()),
            preSelectForNewProjects: Type.Optional(Type.Boolean()),
          }),
          Type.Object({
            displayName: Type.String(),
            pieceName: Type.String(),
            metadata: Type.Optional(
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            ),
            pieceVersion: Type.Optional(Type.String()),
            type: Type.Literal('PLATFORM_OAUTH2'),
            value: Type.Object({
              client_id: Type.String({ minLength: 1 }),
              code: Type.String({ minLength: 1 }),
              code_challenge: Type.Optional(Type.String()),
              scope: Type.String(),
              authorization_method: Type.Optional(
                Type.Union([Type.Literal('HEADER'), Type.Literal('BODY')]),
              ),
              props: Type.Optional(
                Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
              ),
              type: Type.Literal('PLATFORM_OAUTH2'),
              redirect_url: Type.String({ minLength: 1 }),
            }),
            scope: Type.Literal('PLATFORM'),
            projectIds: Type.Array(Type.String()),
            externalId: Type.Optional(Type.String()),
            preSelectForNewProjects: Type.Optional(Type.Boolean()),
          }),
          Type.Object({
            displayName: Type.String(),
            pieceName: Type.String(),
            metadata: Type.Optional(
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            ),
            pieceVersion: Type.Optional(Type.String()),
            type: Type.Literal('BASIC_AUTH'),
            value: Type.Object({
              username: Type.String({ minLength: 1 }),
              password: Type.String({ minLength: 1 }),
              type: Type.Literal('BASIC_AUTH'),
            }),
            scope: Type.Literal('PLATFORM'),
            projectIds: Type.Array(Type.String()),
            externalId: Type.Optional(Type.String()),
            preSelectForNewProjects: Type.Optional(Type.Boolean()),
          }),
          Type.Object({
            displayName: Type.String(),
            pieceName: Type.String(),
            metadata: Type.Optional(
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            ),
            pieceVersion: Type.Optional(Type.String()),
            type: Type.Literal('CUSTOM_AUTH'),
            value: Type.Object({
              type: Type.Literal('CUSTOM_AUTH'),
              props: Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            }),
            scope: Type.Literal('PLATFORM'),
            projectIds: Type.Array(Type.String()),
            externalId: Type.Optional(Type.String()),
            preSelectForNewProjects: Type.Optional(Type.Boolean()),
          }),
          Type.Object({
            displayName: Type.String(),
            pieceName: Type.String(),
            metadata: Type.Optional(
              Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
            ),
            pieceVersion: Type.Optional(Type.String()),
            type: Type.Literal('NO_AUTH'),
            value: Type.Object({ type: Type.Literal('NO_AUTH') }),
            scope: Type.Literal('PLATFORM'),
            projectIds: Type.Array(Type.String()),
            externalId: Type.Optional(Type.String()),
            preSelectForNewProjects: Type.Optional(Type.Boolean()),
          }),
        ]),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          projectIds: Type.Optional(Type.Array(Type.String())),
          metadata: Type.Optional(
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          ),
          preSelectForNewProjects: Type.Optional(Type.Boolean()),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Any())) } },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    { allowedEmbedOrigins: Type.Array(Type.String()) },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', toStandardSchemaV1(EmbeddingInputSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          modelName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations/:id',
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          title: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          modelName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/conversations/:id/messages',
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations/:id/messages',
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          content: Type.String({ maxLength: 51200 }),
          files: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.String({ minLength: 1, maxLength: 255 }),
                mimeType: Type.Union([
                  Type.Literal('image/png'),
                  Type.Literal('image/jpeg'),
                  Type.Literal('image/gif'),
                  Type.Literal('image/webp'),
                  Type.Literal('text/plain'),
                  Type.Literal('text/csv'),
                  Type.Literal('text/markdown'),
                  Type.Literal('application/json'),
                  Type.Literal('application/pdf'),
                ]),
                data: Type.String({ maxLength: 13981014 }),
              }),
              { maxItems: 10 },
            ),
          ),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ gateId: Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ approved: Type.Boolean() }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.String(),
                      created: Type.String(),
                      updated: Type.String(),
                      platformId: Type.String(),
                      isProductTelemetryEnabled: Type.Boolean(),
                      isInfraSetupTelemetryEnabled: Type.Boolean(),
                      maxBarrierSignals: Type.Integer({ minimum: 1, maximum: 10000 }),
                      aiSpecificModelsVisible: Type.Boolean(),
                      defaultChatModel: Type.Optional(
                        Type.Union([
                          Type.Union([
                            Type.Object(
                              { type: Type.Literal('tier'), tierId: Type.String() },
                              { additionalProperties: false },
                            ),
                            Type.Object(
                              {
                                type: Type.Literal('model'),
                                provider: Type.Union([
                                  Type.Literal('openai'),
                                  Type.Literal('openrouter'),
                                  Type.Literal('anthropic'),
                                  Type.Literal('azure'),
                                  Type.Literal('google'),
                                  Type.Literal('activepieces'),
                                  Type.Literal('cloudflare-gateway'),
                                  Type.Literal('custom'),
                                  Type.Literal('bedrock'),
                                  Type.Literal('vertex'),
                                  Type.Literal('mistral'),
                                  Type.Literal('xai'),
                                  Type.Literal('deepseek'),
                                  Type.Literal('zai'),
                                  Type.Literal('qwen'),
                                  Type.Literal('minimax'),
                                  Type.Literal('moonshot'),
                                  Type.Literal('meta'),
                                  Type.Literal('nvidia'),
                                ]),
                                providerConfigId: Type.String(),
                                modelId: Type.String(),
                              },
                              { additionalProperties: false },
                            ),
                          ]),
                          Type.Null(),
                        ]),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          isProductTelemetryEnabled: Type.Optional(Type.Boolean()),
          isInfraSetupTelemetryEnabled: Type.Optional(Type.Boolean()),
          maxBarrierSignals: Type.Optional(Type.Integer({ minimum: 1, maximum: 10000 })),
          aiSpecificModelsVisible: Type.Optional(Type.Boolean()),
          defaultChatModel: Type.Optional(
            Type.Union([
              Type.Union([
                Type.Object({ type: Type.Literal('tier'), tierId: Type.String() }),
                Type.Object({
                  type: Type.Literal('model'),
                  provider: Type.Union([
                    Type.Literal('openai'),
                    Type.Literal('openrouter'),
                    Type.Literal('anthropic'),
                    Type.Literal('azure'),
                    Type.Literal('google'),
                    Type.Literal('activepieces'),
                    Type.Literal('cloudflare-gateway'),
                    Type.Literal('custom'),
                    Type.Literal('bedrock'),
                    Type.Literal('vertex'),
                    Type.Literal('mistral'),
                    Type.Literal('xai'),
                    Type.Literal('deepseek'),
                    Type.Literal('zai'),
                    Type.Literal('qwen'),
                    Type.Literal('minimax'),
                    Type.Literal('moonshot'),
                    Type.Literal('meta'),
                    Type.Literal('nvidia'),
                  ]),
                  providerConfigId: Type.String(),
                  modelId: Type.String(),
                }),
              ]),
              Type.Null(),
            ]),
          ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      id: Type.String(),
                      name: Type.String(),
                      provider: Type.Union([
                        Type.Literal('openai'),
                        Type.Literal('openrouter'),
                        Type.Literal('anthropic'),
                        Type.Literal('azure'),
                        Type.Literal('google'),
                        Type.Literal('activepieces'),
                        Type.Literal('cloudflare-gateway'),
                        Type.Literal('custom'),
                        Type.Literal('bedrock'),
                        Type.Literal('vertex'),
                        Type.Literal('mistral'),
                        Type.Literal('xai'),
                        Type.Literal('deepseek'),
                        Type.Literal('zai'),
                        Type.Literal('qwen'),
                        Type.Literal('minimax'),
                        Type.Literal('moonshot'),
                        Type.Literal('meta'),
                        Type.Literal('nvidia'),
                      ]),
                      config: Type.Union([
                        Type.Object({
                          apiKeyHeader: Type.String(),
                          baseUrl: Type.String(),
                          models: Type.Array(
                            Type.Object({
                              modelId: Type.String(),
                              modelName: Type.String(),
                              modelType: Type.Union([Type.Literal('image'), Type.Literal('text')]),
                            }),
                          ),
                          defaultHeaders: Type.Optional(
                            Type.Record(Type.String(), Type.String(), {
                              propertyNames: Type.String(),
                            }),
                          ),
                          apiStyle: Type.Optional(
                            Type.Union([Type.Literal('chat'), Type.Literal('responses')]),
                          ),
                        }),
                        Type.Object({
                          accountId: Type.String(),
                          gatewayId: Type.String(),
                          models: Type.Array(
                            Type.Object({
                              modelId: Type.String(),
                              modelName: Type.String(),
                              modelType: Type.Union([Type.Literal('image'), Type.Literal('text')]),
                            }),
                          ),
                          vertexProject: Type.Optional(Type.String()),
                          vertexRegion: Type.Optional(Type.String()),
                        }),
                        Type.Object({
                          resourceName: Type.String(),
                          apiVersion: Type.Optional(Type.String()),
                        }),
                        Type.Object({
                          project: Type.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
                          region: Type.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
                          models: Type.Array(
                            Type.Object({
                              modelId: Type.String(),
                              modelName: Type.String(),
                              modelType: Type.Union([Type.Literal('image'), Type.Literal('text')]),
                            }),
                          ),
                        }),
                        Type.Object({ region: Type.String({ minLength: 1 }) }),
                        Type.Object({}),
                        Type.Object({}),
                        Type.Object({}),
                        Type.Object({}),
                        Type.Object({}),
                        Type.Object({}),
                        Type.Object({}),
                      ]),
                      enabledForChat: Type.Boolean(),
                      modelScope: Type.Union([Type.Literal('all'), Type.Literal('selected')]),
                      modelIds: Type.Array(Type.String()),
                      projectScope: Type.Union([
                        Type.Literal('all'),
                        Type.Literal('selected'),
                        Type.Literal('except'),
                      ]),
                      projectIds: Type.Array(Type.String()),
                      status: Type.Union([
                        Type.Literal('active'),
                        Type.Literal('out_of_credits'),
                        Type.Literal('rejected'),
                        Type.Literal('unreachable'),
                      ]),
                      statusReason: Type.Union([Type.String(), Type.Null()]),
                      statusUpdated: Type.Union([Type.String(), Type.Null()]),
                    }),
                  ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object(
                      {
                        id: Type.String(),
                        name: Type.String(),
                        type: Type.Union([Type.Literal('image'), Type.Literal('text')]),
                        metadata: Type.Optional(
                          Type.Object(
                            {
                              contextTokens: Type.Optional(Type.Number()),
                              maxOutputTokens: Type.Optional(Type.Number()),
                              releaseDate: Type.Optional(Type.String()),
                              inputCostPerMillionTokens: Type.Optional(Type.Number()),
                              outputCostPerMillionTokens: Type.Optional(Type.Number()),
                              cacheReadCostPerMillionTokens: Type.Optional(Type.Number()),
                              cacheWriteCostPerMillionTokens: Type.Optional(Type.Number()),
                              supportsToolCalling: Type.Optional(Type.Boolean()),
                              supportsReasoning: Type.Optional(Type.Boolean()),
                              supportsVision: Type.Optional(Type.Boolean()),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(Type.String()))) },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      tiers: Type.Array(
                        Type.Object(
                          {
                            id: Type.String(),
                            name: Type.String(),
                            emoji: Type.String(),
                            description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                            isDefault: Type.Boolean(),
                            isFast: Type.Boolean(),
                            main: Type.Object(
                              {
                                provider: Type.Union([
                                  Type.Literal('openai'),
                                  Type.Literal('openrouter'),
                                  Type.Literal('anthropic'),
                                  Type.Literal('azure'),
                                  Type.Literal('google'),
                                  Type.Literal('activepieces'),
                                  Type.Literal('cloudflare-gateway'),
                                  Type.Literal('custom'),
                                  Type.Literal('bedrock'),
                                  Type.Literal('vertex'),
                                  Type.Literal('mistral'),
                                  Type.Literal('xai'),
                                  Type.Literal('deepseek'),
                                  Type.Literal('zai'),
                                  Type.Literal('qwen'),
                                  Type.Literal('minimax'),
                                  Type.Literal('moonshot'),
                                  Type.Literal('meta'),
                                  Type.Literal('nvidia'),
                                ]),
                                modelId: Type.String(),
                                name: Type.String(),
                                keyName: Type.String(),
                                metadata: Type.Optional(
                                  Type.Object(
                                    {
                                      contextTokens: Type.Optional(Type.Number()),
                                      maxOutputTokens: Type.Optional(Type.Number()),
                                      releaseDate: Type.Optional(Type.String()),
                                      inputCostPerMillionTokens: Type.Optional(Type.Number()),
                                      outputCostPerMillionTokens: Type.Optional(Type.Number()),
                                      cacheReadCostPerMillionTokens: Type.Optional(Type.Number()),
                                      cacheWriteCostPerMillionTokens: Type.Optional(Type.Number()),
                                      supportsToolCalling: Type.Optional(Type.Boolean()),
                                      supportsReasoning: Type.Optional(Type.Boolean()),
                                      supportsVision: Type.Optional(Type.Boolean()),
                                    },
                                    { additionalProperties: false },
                                  ),
                                ),
                              },
                              { additionalProperties: false },
                            ),
                            fallbacks: Type.Array(
                              Type.Object(
                                {
                                  provider: Type.Union([
                                    Type.Literal('openai'),
                                    Type.Literal('openrouter'),
                                    Type.Literal('anthropic'),
                                    Type.Literal('azure'),
                                    Type.Literal('google'),
                                    Type.Literal('activepieces'),
                                    Type.Literal('cloudflare-gateway'),
                                    Type.Literal('custom'),
                                    Type.Literal('bedrock'),
                                    Type.Literal('vertex'),
                                    Type.Literal('mistral'),
                                    Type.Literal('xai'),
                                    Type.Literal('deepseek'),
                                    Type.Literal('zai'),
                                    Type.Literal('qwen'),
                                    Type.Literal('minimax'),
                                    Type.Literal('moonshot'),
                                    Type.Literal('meta'),
                                    Type.Literal('nvidia'),
                                  ]),
                                  modelId: Type.String(),
                                  name: Type.String(),
                                  keyName: Type.String(),
                                  metadata: Type.Optional(
                                    Type.Object(
                                      {
                                        contextTokens: Type.Optional(Type.Number()),
                                        maxOutputTokens: Type.Optional(Type.Number()),
                                        releaseDate: Type.Optional(Type.String()),
                                        inputCostPerMillionTokens: Type.Optional(Type.Number()),
                                        outputCostPerMillionTokens: Type.Optional(Type.Number()),
                                        cacheReadCostPerMillionTokens: Type.Optional(Type.Number()),
                                        cacheWriteCostPerMillionTokens: Type.Optional(
                                          Type.Number(),
                                        ),
                                        supportsToolCalling: Type.Optional(Type.Boolean()),
                                        supportsReasoning: Type.Optional(Type.Boolean()),
                                        supportsVision: Type.Optional(Type.Boolean()),
                                      },
                                      { additionalProperties: false },
                                    ),
                                  ),
                                },
                                { additionalProperties: false },
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      credits: Type.Optional(
                        Type.Union([
                          Type.Object(
                            {
                              providerConfigId: Type.String(),
                              defaultTierId: Type.String(),
                              tiers: Type.Array(
                                Type.Object(
                                  {
                                    id: Type.String(),
                                    label: Type.String(),
                                    model: Type.Object(
                                      {
                                        provider: Type.Union([
                                          Type.Literal('openai'),
                                          Type.Literal('openrouter'),
                                          Type.Literal('anthropic'),
                                          Type.Literal('azure'),
                                          Type.Literal('google'),
                                          Type.Literal('activepieces'),
                                          Type.Literal('cloudflare-gateway'),
                                          Type.Literal('custom'),
                                          Type.Literal('bedrock'),
                                          Type.Literal('vertex'),
                                          Type.Literal('mistral'),
                                          Type.Literal('xai'),
                                          Type.Literal('deepseek'),
                                          Type.Literal('zai'),
                                          Type.Literal('qwen'),
                                          Type.Literal('minimax'),
                                          Type.Literal('moonshot'),
                                          Type.Literal('meta'),
                                          Type.Literal('nvidia'),
                                        ]),
                                        modelId: Type.String(),
                                        name: Type.String(),
                                        keyName: Type.String(),
                                        metadata: Type.Optional(
                                          Type.Object(
                                            {
                                              contextTokens: Type.Optional(Type.Number()),
                                              maxOutputTokens: Type.Optional(Type.Number()),
                                              releaseDate: Type.Optional(Type.String()),
                                              inputCostPerMillionTokens: Type.Optional(
                                                Type.Number(),
                                              ),
                                              outputCostPerMillionTokens: Type.Optional(
                                                Type.Number(),
                                              ),
                                              cacheReadCostPerMillionTokens: Type.Optional(
                                                Type.Number(),
                                              ),
                                              cacheWriteCostPerMillionTokens: Type.Optional(
                                                Type.Number(),
                                              ),
                                              supportsToolCalling: Type.Optional(Type.Boolean()),
                                              supportsReasoning: Type.Optional(Type.Boolean()),
                                              supportsVision: Type.Optional(Type.Boolean()),
                                            },
                                            { additionalProperties: false },
                                          ),
                                        ),
                                      },
                                      { additionalProperties: false },
                                    ),
                                  },
                                  { additionalProperties: false },
                                ),
                              ),
                            },
                            { additionalProperties: false },
                          ),
                          Type.Null(),
                        ]),
                      ),
                      keys: Type.Array(
                        Type.Object(
                          {
                            providerConfigId: Type.String(),
                            provider: Type.Union([
                              Type.Literal('openai'),
                              Type.Literal('openrouter'),
                              Type.Literal('anthropic'),
                              Type.Literal('azure'),
                              Type.Literal('google'),
                              Type.Literal('activepieces'),
                              Type.Literal('cloudflare-gateway'),
                              Type.Literal('custom'),
                              Type.Literal('bedrock'),
                              Type.Literal('vertex'),
                              Type.Literal('mistral'),
                              Type.Literal('xai'),
                              Type.Literal('deepseek'),
                              Type.Literal('zai'),
                              Type.Literal('qwen'),
                              Type.Literal('minimax'),
                              Type.Literal('moonshot'),
                              Type.Literal('meta'),
                              Type.Literal('nvidia'),
                            ]),
                            name: Type.String(),
                            models: Type.Array(
                              Type.Object(
                                {
                                  id: Type.String(),
                                  name: Type.String(),
                                  type: Type.Union([Type.Literal('image'), Type.Literal('text')]),
                                  metadata: Type.Optional(
                                    Type.Object(
                                      {
                                        contextTokens: Type.Optional(Type.Number()),
                                        maxOutputTokens: Type.Optional(Type.Number()),
                                        releaseDate: Type.Optional(Type.String()),
                                        inputCostPerMillionTokens: Type.Optional(Type.Number()),
                                        outputCostPerMillionTokens: Type.Optional(Type.Number()),
                                        cacheReadCostPerMillionTokens: Type.Optional(Type.Number()),
                                        cacheWriteCostPerMillionTokens: Type.Optional(
                                          Type.Number(),
                                        ),
                                        supportsToolCalling: Type.Optional(Type.Boolean()),
                                        supportsReasoning: Type.Optional(Type.Boolean()),
                                        supportsVision: Type.Optional(Type.Boolean()),
                                      },
                                      { additionalProperties: false },
                                    ),
                                  ),
                                },
                                { additionalProperties: false },
                              ),
                            ),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      defaultChoice: Type.Optional(
                        Type.Union([
                          Type.Union([
                            Type.Object(
                              { type: Type.Literal('tier'), tierId: Type.String() },
                              { additionalProperties: false },
                            ),
                            Type.Object(
                              {
                                type: Type.Literal('model'),
                                provider: Type.Union([
                                  Type.Literal('openai'),
                                  Type.Literal('openrouter'),
                                  Type.Literal('anthropic'),
                                  Type.Literal('azure'),
                                  Type.Literal('google'),
                                  Type.Literal('activepieces'),
                                  Type.Literal('cloudflare-gateway'),
                                  Type.Literal('custom'),
                                  Type.Literal('bedrock'),
                                  Type.Literal('vertex'),
                                  Type.Literal('mistral'),
                                  Type.Literal('xai'),
                                  Type.Literal('deepseek'),
                                  Type.Literal('zai'),
                                  Type.Literal('qwen'),
                                  Type.Literal('minimax'),
                                  Type.Literal('moonshot'),
                                  Type.Literal('meta'),
                                  Type.Literal('nvidia'),
                                ]),
                                providerConfigId: Type.String(),
                                modelId: Type.String(),
                              },
                              { additionalProperties: false },
                            ),
                          ]),
                          Type.Null(),
                        ]),
                      ),
                      movedTiers: Type.Record(Type.String(), Type.String(), {
                        propertyNames: Type.String(),
                      }),
                      specificModelsHidden: Type.Boolean(),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          surface: Type.Union([Type.Literal('flow'), Type.Literal('agent'), Type.Literal('chat')]),
        }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String(),
                    name: Type.String(),
                    provider: Type.Union([
                      Type.Literal('openai'),
                      Type.Literal('openrouter'),
                      Type.Literal('anthropic'),
                      Type.Literal('azure'),
                      Type.Literal('google'),
                      Type.Literal('activepieces'),
                      Type.Literal('cloudflare-gateway'),
                      Type.Literal('custom'),
                      Type.Literal('bedrock'),
                      Type.Literal('vertex'),
                      Type.Literal('mistral'),
                      Type.Literal('xai'),
                      Type.Literal('deepseek'),
                      Type.Literal('zai'),
                      Type.Literal('qwen'),
                      Type.Literal('minimax'),
                      Type.Literal('moonshot'),
                      Type.Literal('meta'),
                      Type.Literal('nvidia'),
                    ]),
                    config: Type.Union([
                      Type.Object({
                        apiKeyHeader: Type.String(),
                        baseUrl: Type.String(),
                        models: Type.Array(
                          Type.Object({
                            modelId: Type.String(),
                            modelName: Type.String(),
                            modelType: Type.Union([Type.Literal('image'), Type.Literal('text')]),
                          }),
                        ),
                        defaultHeaders: Type.Optional(
                          Type.Record(Type.String(), Type.String(), {
                            propertyNames: Type.String(),
                          }),
                        ),
                        apiStyle: Type.Optional(
                          Type.Union([Type.Literal('chat'), Type.Literal('responses')]),
                        ),
                      }),
                      Type.Object({
                        accountId: Type.String(),
                        gatewayId: Type.String(),
                        models: Type.Array(
                          Type.Object({
                            modelId: Type.String(),
                            modelName: Type.String(),
                            modelType: Type.Union([Type.Literal('image'), Type.Literal('text')]),
                          }),
                        ),
                        vertexProject: Type.Optional(Type.String()),
                        vertexRegion: Type.Optional(Type.String()),
                      }),
                      Type.Object({
                        resourceName: Type.String(),
                        apiVersion: Type.Optional(Type.String()),
                      }),
                      Type.Object({
                        project: Type.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
                        region: Type.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
                        models: Type.Array(
                          Type.Object({
                            modelId: Type.String(),
                            modelName: Type.String(),
                            modelType: Type.Union([Type.Literal('image'), Type.Literal('text')]),
                          }),
                        ),
                      }),
                      Type.Object({ region: Type.String({ minLength: 1 }) }),
                      Type.Object({}),
                      Type.Object({}),
                      Type.Object({}),
                      Type.Object({}),
                      Type.Object({}),
                      Type.Object({}),
                      Type.Object({}),
                    ]),
                    enabledForChat: Type.Boolean(),
                    modelScope: Type.Union([Type.Literal('all'), Type.Literal('selected')]),
                    modelIds: Type.Array(Type.String()),
                    projectScope: Type.Union([
                      Type.Literal('all'),
                      Type.Literal('selected'),
                      Type.Literal('except'),
                    ]),
                    projectIds: Type.Array(Type.String()),
                    status: Type.Union([
                      Type.Literal('active'),
                      Type.Literal('out_of_credits'),
                      Type.Literal('rejected'),
                      Type.Literal('unreachable'),
                    ]),
                    statusReason: Type.Union([Type.String(), Type.Null()]),
                    statusUpdated: Type.Union([Type.String(), Type.Null()]),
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
      toStandardSchemaV1(
        Type.Union([
          Type.Object({
            displayName: Type.String({ minLength: 1 }),
            provider: Type.Literal('openai'),
            config: Type.Object({}),
            auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
          }),
          Type.Object({
            displayName: Type.String({ minLength: 1 }),
            provider: Type.Literal('openrouter'),
            config: Type.Object({}),
            auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
          }),
          Type.Object({
            displayName: Type.String({ minLength: 1 }),
            provider: Type.Literal('anthropic'),
            config: Type.Object({}),
            auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
          }),
          Type.Object({
            displayName: Type.String({ minLength: 1 }),
            provider: Type.Literal('azure'),
            config: Type.Object({
              resourceName: Type.String(),
              apiVersion: Type.Optional(Type.String()),
            }),
            auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
          }),
          Type.Object({
            displayName: Type.String({ minLength: 1 }),
            provider: Type.Literal('google'),
            config: Type.Object({}),
            auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
          }),
          Type.Object({
            displayName: Type.String({ minLength: 1 }),
            provider: Type.Literal('cloudflare-gateway'),
            config: Type.Object({
              accountId: Type.String(),
              gatewayId: Type.String(),
              models: Type.Array(
                Type.Object({
                  modelId: Type.String(),
                  modelName: Type.String(),
                  modelType: Type.Union([Type.Literal('image'), Type.Literal('text')]),
                }),
              ),
              vertexProject: Type.Optional(Type.String()),
              vertexRegion: Type.Optional(Type.String()),
            }),
            auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
          }),
          Type.Object({
            displayName: Type.String({ minLength: 1 }),
            provider: Type.Literal('custom'),
            config: Type.Object({
              apiKeyHeader: Type.String(),
              baseUrl: Type.String(),
              models: Type.Array(
                Type.Object({
                  modelId: Type.String(),
                  modelName: Type.String(),
                  modelType: Type.Union([Type.Literal('image'), Type.Literal('text')]),
                }),
              ),
              defaultHeaders: Type.Optional(
                Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
              ),
              apiStyle: Type.Optional(
                Type.Union([Type.Literal('chat'), Type.Literal('responses')]),
              ),
            }),
            auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
          }),
          Type.Object({
            displayName: Type.String({ minLength: 1 }),
            provider: Type.Literal('activepieces'),
            config: Type.Object({}),
            auth: Type.Object(
              { apiKey: Type.String(), apiKeyHash: Type.String() },
              { additionalProperties: false },
            ),
          }),
          Type.Object({
            displayName: Type.String({ minLength: 1 }),
            provider: Type.Literal('bedrock'),
            config: Type.Object({ region: Type.String({ minLength: 1 }) }),
            auth: Type.Object(
              {
                accessKeyId: Type.String({ minLength: 1 }),
                secretAccessKey: Type.String({ minLength: 1 }),
                sessionToken: Type.Optional(Type.String()),
              },
              { additionalProperties: false },
            ),
          }),
          Type.Object({
            displayName: Type.String({ minLength: 1 }),
            provider: Type.Literal('vertex'),
            config: Type.Object({
              project: Type.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
              region: Type.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
              models: Type.Array(
                Type.Object({
                  modelId: Type.String(),
                  modelName: Type.String(),
                  modelType: Type.Union([Type.Literal('image'), Type.Literal('text')]),
                }),
              ),
            }),
            auth: Type.Object(
              { serviceAccountJson: Type.String({ minLength: 1 }) },
              { additionalProperties: false },
            ),
          }),
          Type.Object({
            displayName: Type.String({ minLength: 1 }),
            provider: Type.Literal('mistral'),
            config: Type.Object({}),
            auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
          }),
          Type.Object({
            displayName: Type.String({ minLength: 1 }),
            provider: Type.Literal('xai'),
            config: Type.Object({}),
            auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
          }),
          Type.Object({
            displayName: Type.String({ minLength: 1 }),
            provider: Type.Literal('deepseek'),
            config: Type.Object({}),
            auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
          }),
          Type.Object({
            displayName: Type.String({ minLength: 1 }),
            provider: Type.Literal('zai'),
            config: Type.Object({}),
            auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
          }),
          Type.Object({
            displayName: Type.String({ minLength: 1 }),
            provider: Type.Literal('qwen'),
            config: Type.Object({}),
            auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
          }),
          Type.Object({
            displayName: Type.String({ minLength: 1 }),
            provider: Type.Literal('minimax'),
            config: Type.Object({}),
            auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
          }),
          Type.Object({
            displayName: Type.String({ minLength: 1 }),
            provider: Type.Literal('moonshot'),
            config: Type.Object({}),
            auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
          }),
          Type.Object({
            displayName: Type.String({ minLength: 1 }),
            provider: Type.Literal('meta'),
            config: Type.Object({}),
            auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
          }),
          Type.Object({
            displayName: Type.String({ minLength: 1 }),
            provider: Type.Literal('nvidia'),
            config: Type.Object({}),
            auth: Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
          }),
        ]),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      status: Type.Union([
                        Type.Literal('active'),
                        Type.Literal('out_of_credits'),
                        Type.Literal('rejected'),
                        Type.Literal('unreachable'),
                      ]),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    id: Type.String(),
                    name: Type.String(),
                    provider: Type.Union([
                      Type.Literal('openai'),
                      Type.Literal('openrouter'),
                      Type.Literal('anthropic'),
                      Type.Literal('azure'),
                      Type.Literal('google'),
                      Type.Literal('activepieces'),
                      Type.Literal('cloudflare-gateway'),
                      Type.Literal('custom'),
                      Type.Literal('bedrock'),
                      Type.Literal('vertex'),
                      Type.Literal('mistral'),
                      Type.Literal('xai'),
                      Type.Literal('deepseek'),
                      Type.Literal('zai'),
                      Type.Literal('qwen'),
                      Type.Literal('minimax'),
                      Type.Literal('moonshot'),
                      Type.Literal('meta'),
                      Type.Literal('nvidia'),
                    ]),
                    config: Type.Union([
                      Type.Object({
                        apiKeyHeader: Type.String(),
                        baseUrl: Type.String(),
                        models: Type.Array(
                          Type.Object({
                            modelId: Type.String(),
                            modelName: Type.String(),
                            modelType: Type.Union([Type.Literal('image'), Type.Literal('text')]),
                          }),
                        ),
                        defaultHeaders: Type.Optional(
                          Type.Record(Type.String(), Type.String(), {
                            propertyNames: Type.String(),
                          }),
                        ),
                        apiStyle: Type.Optional(
                          Type.Union([Type.Literal('chat'), Type.Literal('responses')]),
                        ),
                      }),
                      Type.Object({
                        accountId: Type.String(),
                        gatewayId: Type.String(),
                        models: Type.Array(
                          Type.Object({
                            modelId: Type.String(),
                            modelName: Type.String(),
                            modelType: Type.Union([Type.Literal('image'), Type.Literal('text')]),
                          }),
                        ),
                        vertexProject: Type.Optional(Type.String()),
                        vertexRegion: Type.Optional(Type.String()),
                      }),
                      Type.Object({
                        resourceName: Type.String(),
                        apiVersion: Type.Optional(Type.String()),
                      }),
                      Type.Object({
                        project: Type.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
                        region: Type.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
                        models: Type.Array(
                          Type.Object({
                            modelId: Type.String(),
                            modelName: Type.String(),
                            modelType: Type.Union([Type.Literal('image'), Type.Literal('text')]),
                          }),
                        ),
                      }),
                      Type.Object({ region: Type.String({ minLength: 1 }) }),
                      Type.Object({}),
                      Type.Object({}),
                      Type.Object({}),
                      Type.Object({}),
                      Type.Object({}),
                      Type.Object({}),
                      Type.Object({}),
                    ]),
                    enabledForChat: Type.Boolean(),
                    modelScope: Type.Union([Type.Literal('all'), Type.Literal('selected')]),
                    modelIds: Type.Array(Type.String()),
                    projectScope: Type.Union([
                      Type.Literal('all'),
                      Type.Literal('selected'),
                      Type.Literal('except'),
                    ]),
                    projectIds: Type.Array(Type.String()),
                    status: Type.Union([
                      Type.Literal('active'),
                      Type.Literal('out_of_credits'),
                      Type.Literal('rejected'),
                      Type.Literal('unreachable'),
                    ]),
                    statusReason: Type.Union([Type.String(), Type.Null()]),
                    statusUpdated: Type.Union([Type.String(), Type.Null()]),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          displayName: Type.String({ minLength: 1 }),
          config: Type.Optional(
            Type.Union([
              Type.Object({
                apiKeyHeader: Type.String(),
                baseUrl: Type.String(),
                models: Type.Array(
                  Type.Object({
                    modelId: Type.String(),
                    modelName: Type.String(),
                    modelType: Type.Union([Type.Literal('image'), Type.Literal('text')]),
                  }),
                ),
                defaultHeaders: Type.Optional(
                  Type.Record(Type.String(), Type.String(), { propertyNames: Type.String() }),
                ),
                apiStyle: Type.Optional(
                  Type.Union([Type.Literal('chat'), Type.Literal('responses')]),
                ),
              }),
              Type.Object({
                accountId: Type.String(),
                gatewayId: Type.String(),
                models: Type.Array(
                  Type.Object({
                    modelId: Type.String(),
                    modelName: Type.String(),
                    modelType: Type.Union([Type.Literal('image'), Type.Literal('text')]),
                  }),
                ),
                vertexProject: Type.Optional(Type.String()),
                vertexRegion: Type.Optional(Type.String()),
              }),
              Type.Object({
                resourceName: Type.String(),
                apiVersion: Type.Optional(Type.String()),
              }),
              Type.Object({
                project: Type.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
                region: Type.String({ pattern: '^[a-z0-9][a-z0-9-]{0,62}$' }),
                models: Type.Array(
                  Type.Object({
                    modelId: Type.String(),
                    modelName: Type.String(),
                    modelType: Type.Union([Type.Literal('image'), Type.Literal('text')]),
                  }),
                ),
              }),
              Type.Object({ region: Type.String({ minLength: 1 }) }),
              Type.Object({}),
              Type.Object({}),
              Type.Object({}),
              Type.Object({}),
              Type.Object({}),
              Type.Object({}),
              Type.Object({}),
            ]),
          ),
          auth: Type.Optional(
            Type.Union([
              Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
              Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
              Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
              Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
              Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
              Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
              Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
              Type.Object(
                { apiKey: Type.String(), apiKeyHash: Type.String() },
                { additionalProperties: false },
              ),
              Type.Object(
                {
                  accessKeyId: Type.String({ minLength: 1 }),
                  secretAccessKey: Type.String({ minLength: 1 }),
                  sessionToken: Type.Optional(Type.String()),
                },
                { additionalProperties: false },
              ),
              Type.Object(
                { serviceAccountJson: Type.String({ minLength: 1 }) },
                { additionalProperties: false },
              ),
              Type.Object({ apiKey: Type.String() }, { additionalProperties: false }),
            ]),
          ),
          enabledForChat: Type.Optional(Type.Boolean()),
          modelScope: Type.Optional(Type.Union([Type.Literal('all'), Type.Literal('selected')])),
          modelIds: Type.Optional(Type.Array(Type.String())),
          projectScope: Type.Optional(
            Type.Union([Type.Literal('all'), Type.Literal('selected'), Type.Literal('except')]),
          ),
          projectIds: Type.Optional(Type.Array(Type.String())),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object(
                      {
                        id: Type.String(),
                        created: Type.String(),
                        updated: Type.String(),
                        platformId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
                        name: Type.String(),
                        emoji: Type.String(),
                        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        position: Type.Integer({
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        }),
                        entries: Type.Array(
                          Type.Object(
                            {
                              configId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
                              modelId: Type.String({ minLength: 1, maxLength: 256 }),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                        isDefault: Type.Boolean(),
                        isFast: Type.Boolean(),
                        thinkingBudget: Type.Optional(
                          Type.Union([
                            Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
                            Type.Null(),
                          ]),
                        ),
                        deleted: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        replacedBy: Type.Optional(
                          Type.Union([Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }), Type.Null()]),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.String(),
                      created: Type.String(),
                      updated: Type.String(),
                      platformId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
                      name: Type.String(),
                      emoji: Type.String(),
                      description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      position: Type.Integer({
                        minimum: -9007199254740991,
                        maximum: 9007199254740991,
                      }),
                      entries: Type.Array(
                        Type.Object(
                          {
                            configId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
                            modelId: Type.String({ minLength: 1, maxLength: 256 }),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      isDefault: Type.Boolean(),
                      isFast: Type.Boolean(),
                      thinkingBudget: Type.Optional(
                        Type.Union([
                          Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
                          Type.Null(),
                        ]),
                      ),
                      deleted: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      replacedBy: Type.Optional(
                        Type.Union([Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }), Type.Null()]),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.String({ minLength: 1, maxLength: 40 }),
          emoji: Type.String({
            pattern: '^(\\p{Extended_Pictographic}|\\p{Regional_Indicator})',
            minLength: 1,
            maxLength: 16,
          }),
          description: Type.Optional(Type.Union([Type.String({ maxLength: 120 }), Type.Null()])),
          entries: Type.Array(
            Type.Object({
              configId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
              modelId: Type.String({ minLength: 1, maxLength: 256 }),
            }),
            { minItems: 1, maxItems: 5 },
          ),
          thinkingBudget: Type.Optional(
            Type.Union([Type.Integer({ minimum: -9007199254740991, maximum: 64000 }), Type.Null()]),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object(
                      {
                        id: Type.String(),
                        created: Type.String(),
                        updated: Type.String(),
                        platformId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
                        name: Type.String(),
                        emoji: Type.String(),
                        description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        position: Type.Integer({
                          minimum: -9007199254740991,
                          maximum: 9007199254740991,
                        }),
                        entries: Type.Array(
                          Type.Object(
                            {
                              configId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
                              modelId: Type.String({ minLength: 1, maxLength: 256 }),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                        isDefault: Type.Boolean(),
                        isFast: Type.Boolean(),
                        thinkingBudget: Type.Optional(
                          Type.Union([
                            Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
                            Type.Null(),
                          ]),
                        ),
                        deleted: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        replacedBy: Type.Optional(
                          Type.Union([Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }), Type.Null()]),
                        ),
                      },
                      { additionalProperties: false },
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          tierIds: Type.Array(Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }), { minItems: 1 }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      id: Type.String(),
                      created: Type.String(),
                      updated: Type.String(),
                      platformId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
                      name: Type.String(),
                      emoji: Type.String(),
                      description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      position: Type.Integer({
                        minimum: -9007199254740991,
                        maximum: 9007199254740991,
                      }),
                      entries: Type.Array(
                        Type.Object(
                          {
                            configId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
                            modelId: Type.String({ minLength: 1, maxLength: 256 }),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      isDefault: Type.Boolean(),
                      isFast: Type.Boolean(),
                      thinkingBudget: Type.Optional(
                        Type.Union([
                          Type.Integer({ minimum: -9007199254740991, maximum: 9007199254740991 }),
                          Type.Null(),
                        ]),
                      ),
                      deleted: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      replacedBy: Type.Optional(
                        Type.Union([Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }), Type.Null()]),
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          name: Type.Optional(Type.String({ minLength: 1, maxLength: 40 })),
          emoji: Type.Optional(
            Type.String({
              pattern: '^(\\p{Extended_Pictographic}|\\p{Regional_Indicator})',
              minLength: 1,
              maxLength: 16,
            }),
          ),
          description: Type.Optional(Type.Union([Type.String({ maxLength: 120 }), Type.Null()])),
          entries: Type.Optional(
            Type.Array(
              Type.Object({
                configId: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }),
                modelId: Type.String({ minLength: 1, maxLength: 256 }),
              }),
              { minItems: 1, maxItems: 5 },
            ),
          ),
          thinkingBudget: Type.Optional(
            Type.Union([Type.Integer({ minimum: -9007199254740991, maximum: 64000 }), Type.Null()]),
          ),
          isDefault: Type.Optional(Type.Literal(true)),
          isFast: Type.Optional(Type.Literal(true)),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ pattern: '^[0-9a-zA-Z]{21}$' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ replacedBy: Type.Optional(Type.String({ pattern: '^[0-9a-zA-Z]{21}$' })) }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object(
                      {
                        id: Type.String(),
                        capability: Type.Union([
                          Type.Literal('WEB_SEARCH'),
                          Type.Literal('WEB_SCRAPING'),
                          Type.Literal('IMAGE_GENERATION'),
                          Type.Literal('EMBEDDINGS'),
                        ]),
                        provider: Type.Union([
                          Type.Literal('tavily'),
                          Type.Literal('firecrawl'),
                          Type.Literal('apify'),
                          Type.Literal('fal'),
                          Type.Literal('ai_provider'),
                        ]),
                        config: Type.Union([
                          Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
                          Type.Null(),
                        ]),
                        enabled: Type.Boolean(),
                        hasApiKey: Type.Boolean(),
                      },
                      { additionalProperties: false },
                    ),
                  ),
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
      toStandardSchemaV1(
        Type.Object({
          capability: Type.Union([
            Type.Literal('WEB_SEARCH'),
            Type.Literal('WEB_SCRAPING'),
            Type.Literal('IMAGE_GENERATION'),
            Type.Literal('EMBEDDINGS'),
          ]),
          provider: Type.Union([
            Type.Literal('tavily'),
            Type.Literal('firecrawl'),
            Type.Literal('apify'),
            Type.Literal('fal'),
            Type.Literal('ai_provider'),
          ]),
          auth: Type.Optional(Type.Object({ apiKey: Type.String({ minLength: 1 }) })),
          config: Type.Optional(
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          ),
          enabled: Type.Optional(Type.Boolean()),
        }),
      ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          provider: Type.Optional(
            Type.Union([
              Type.Literal('tavily'),
              Type.Literal('firecrawl'),
              Type.Literal('apify'),
              Type.Literal('fal'),
              Type.Literal('ai_provider'),
            ]),
          ),
          auth: Type.Optional(Type.Object({ apiKey: Type.String({ minLength: 1 }) })),
          config: Type.Optional(
            Type.Record(Type.String(), Type.Any(), { propertyNames: Type.String() }),
          ),
          enabled: Type.Optional(Type.Boolean()),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      history: Type.Object(
                        {
                          trackingSince: Type.Union([Type.String(), Type.Null()]),
                          hasAnyUsage: Type.Boolean(),
                          coveredDays: Type.Number(),
                          periodDays: Type.Number(),
                          currentCoverage: Type.Number(),
                          comparable: Type.Boolean(),
                        },
                        { additionalProperties: false },
                      ),
                      ranges: Type.Object(
                        {
                          current: Type.Object(
                            { start: Type.String(), end: Type.String() },
                            { additionalProperties: false },
                          ),
                          previous: Type.Object(
                            { start: Type.String(), end: Type.String() },
                            { additionalProperties: false },
                          ),
                        },
                        { additionalProperties: false },
                      ),
                      totals: Type.Object(
                        {
                          spendUsd: Type.Number(),
                          previousSpendUsd: Type.Number(),
                          calls: Type.Number(),
                          previousCalls: Type.Number(),
                          tokens: Type.Number(),
                          previousTokens: Type.Number(),
                          cacheShare: Type.Number(),
                          managedCredits: Type.Number(),
                        },
                        { additionalProperties: false },
                      ),
                      series: Type.Array(
                        Type.Object(
                          {
                            label: Type.String(),
                            spendUsd: Type.Union([Type.Number(), Type.Null()]),
                            calls: Type.Union([Type.Number(), Type.Null()]),
                            tokens: Type.Union([Type.Number(), Type.Null()]),
                            previousSpendUsd: Type.Union([Type.Number(), Type.Null()]),
                            previousCalls: Type.Union([Type.Number(), Type.Null()]),
                            previousTokens: Type.Union([Type.Number(), Type.Null()]),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      bySource: Type.Array(
                        Type.Object(
                          {
                            source: Type.Union([
                              Type.Literal('flow-steps'),
                              Type.Literal('agent-steps'),
                              Type.Literal('agents'),
                              Type.Literal('chat'),
                              Type.Literal('knowledge-base'),
                            ]),
                            spendUsd: Type.Number(),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      top: Type.Record(
                        Type.String(),
                        Type.Array(
                          Type.Object(
                            {
                              dimension: Type.Union([
                                Type.Literal('project'),
                                Type.Literal('flow'),
                                Type.Literal('agent'),
                                Type.Literal('user'),
                                Type.Literal('key'),
                                Type.Literal('model'),
                              ]),
                              id: Type.String(),
                              name: Type.Union([Type.String(), Type.Null()]),
                              parent: Type.Optional(Type.String()),
                              provider: Type.Optional(
                                Type.Union([
                                  Type.Literal('openai'),
                                  Type.Literal('openrouter'),
                                  Type.Literal('anthropic'),
                                  Type.Literal('azure'),
                                  Type.Literal('google'),
                                  Type.Literal('activepieces'),
                                  Type.Literal('cloudflare-gateway'),
                                  Type.Literal('custom'),
                                  Type.Literal('bedrock'),
                                  Type.Literal('vertex'),
                                  Type.Literal('mistral'),
                                  Type.Literal('xai'),
                                  Type.Literal('deepseek'),
                                  Type.Literal('zai'),
                                  Type.Literal('qwen'),
                                  Type.Literal('minimax'),
                                  Type.Literal('moonshot'),
                                  Type.Literal('meta'),
                                  Type.Literal('nvidia'),
                                ]),
                              ),
                              flowCount: Type.Optional(Type.Number()),
                              agentCount: Type.Optional(Type.Number()),
                              spendUsd: Type.Number(),
                              previousSpendUsd: Type.Number(),
                              calls: Type.Number(),
                              tokens: Type.Number(),
                              comparable: Type.Boolean(),
                              sharedUsd: Type.Optional(Type.Number()),
                              inputPrice: Type.Optional(Type.Number()),
                              outputPrice: Type.Optional(Type.Number()),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                        {
                          propertyNames: Type.Union([
                            Type.Literal('project'),
                            Type.Literal('flow'),
                            Type.Literal('agent'),
                            Type.Literal('user'),
                            Type.Literal('key'),
                            Type.Literal('model'),
                          ]),
                          required: ['project', 'flow', 'agent', 'user', 'key', 'model'],
                        },
                      ),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          period: Type.Union([
            Type.Literal('1h'),
            Type.Literal('6h'),
            Type.Literal('12h'),
            Type.Literal('24h'),
            Type.Literal('7d'),
            Type.Literal('30d'),
            Type.Literal('90d'),
            Type.Literal('this-month'),
            Type.Literal('last-month'),
          ]),
          scope: Type.Union([
            Type.Literal('all'),
            Type.Literal('production'),
            Type.Literal('testing'),
          ]),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      history: Type.Object(
                        {
                          trackingSince: Type.Union([Type.String(), Type.Null()]),
                          hasAnyUsage: Type.Boolean(),
                          coveredDays: Type.Number(),
                          periodDays: Type.Number(),
                          currentCoverage: Type.Number(),
                          comparable: Type.Boolean(),
                        },
                        { additionalProperties: false },
                      ),
                      ranges: Type.Object(
                        {
                          current: Type.Object(
                            { start: Type.String(), end: Type.String() },
                            { additionalProperties: false },
                          ),
                          previous: Type.Object(
                            { start: Type.String(), end: Type.String() },
                            { additionalProperties: false },
                          ),
                        },
                        { additionalProperties: false },
                      ),
                      items: Type.Array(
                        Type.Object(
                          {
                            dimension: Type.Union([
                              Type.Literal('project'),
                              Type.Literal('flow'),
                              Type.Literal('agent'),
                              Type.Literal('user'),
                              Type.Literal('key'),
                              Type.Literal('model'),
                            ]),
                            id: Type.String(),
                            name: Type.Union([Type.String(), Type.Null()]),
                            parent: Type.Optional(Type.String()),
                            provider: Type.Optional(
                              Type.Union([
                                Type.Literal('openai'),
                                Type.Literal('openrouter'),
                                Type.Literal('anthropic'),
                                Type.Literal('azure'),
                                Type.Literal('google'),
                                Type.Literal('activepieces'),
                                Type.Literal('cloudflare-gateway'),
                                Type.Literal('custom'),
                                Type.Literal('bedrock'),
                                Type.Literal('vertex'),
                                Type.Literal('mistral'),
                                Type.Literal('xai'),
                                Type.Literal('deepseek'),
                                Type.Literal('zai'),
                                Type.Literal('qwen'),
                                Type.Literal('minimax'),
                                Type.Literal('moonshot'),
                                Type.Literal('meta'),
                                Type.Literal('nvidia'),
                              ]),
                            ),
                            flowCount: Type.Optional(Type.Number()),
                            agentCount: Type.Optional(Type.Number()),
                            spendUsd: Type.Number(),
                            previousSpendUsd: Type.Number(),
                            calls: Type.Number(),
                            tokens: Type.Number(),
                            comparable: Type.Boolean(),
                            sharedUsd: Type.Optional(Type.Number()),
                            inputPrice: Type.Optional(Type.Number()),
                            outputPrice: Type.Optional(Type.Number()),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      count: Type.Number(),
                      itemsSpendUsd: Type.Number(),
                      totalSpendUsd: Type.Number(),
                      truncated: Type.Boolean(),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          period: Type.Union([
            Type.Literal('1h'),
            Type.Literal('6h'),
            Type.Literal('12h'),
            Type.Literal('24h'),
            Type.Literal('7d'),
            Type.Literal('30d'),
            Type.Literal('90d'),
            Type.Literal('this-month'),
            Type.Literal('last-month'),
          ]),
          scope: Type.Union([
            Type.Literal('all'),
            Type.Literal('production'),
            Type.Literal('testing'),
          ]),
          dimension: Type.Union([
            Type.Literal('project'),
            Type.Literal('flow'),
            Type.Literal('agent'),
            Type.Literal('user'),
            Type.Literal('key'),
            Type.Literal('model'),
          ]),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      history: Type.Object(
                        {
                          trackingSince: Type.Union([Type.String(), Type.Null()]),
                          hasAnyUsage: Type.Boolean(),
                          coveredDays: Type.Number(),
                          periodDays: Type.Number(),
                          currentCoverage: Type.Number(),
                          comparable: Type.Boolean(),
                        },
                        { additionalProperties: false },
                      ),
                      ranges: Type.Object(
                        {
                          current: Type.Object(
                            { start: Type.String(), end: Type.String() },
                            { additionalProperties: false },
                          ),
                          previous: Type.Object(
                            { start: Type.String(), end: Type.String() },
                            { additionalProperties: false },
                          ),
                        },
                        { additionalProperties: false },
                      ),
                      item: Type.Object(
                        {
                          dimension: Type.Union([
                            Type.Literal('project'),
                            Type.Literal('flow'),
                            Type.Literal('agent'),
                            Type.Literal('user'),
                            Type.Literal('key'),
                            Type.Literal('model'),
                          ]),
                          id: Type.String(),
                          name: Type.Union([Type.String(), Type.Null()]),
                          parent: Type.Optional(Type.String()),
                          provider: Type.Optional(
                            Type.Union([
                              Type.Literal('openai'),
                              Type.Literal('openrouter'),
                              Type.Literal('anthropic'),
                              Type.Literal('azure'),
                              Type.Literal('google'),
                              Type.Literal('activepieces'),
                              Type.Literal('cloudflare-gateway'),
                              Type.Literal('custom'),
                              Type.Literal('bedrock'),
                              Type.Literal('vertex'),
                              Type.Literal('mistral'),
                              Type.Literal('xai'),
                              Type.Literal('deepseek'),
                              Type.Literal('zai'),
                              Type.Literal('qwen'),
                              Type.Literal('minimax'),
                              Type.Literal('moonshot'),
                              Type.Literal('meta'),
                              Type.Literal('nvidia'),
                            ]),
                          ),
                          flowCount: Type.Optional(Type.Number()),
                          agentCount: Type.Optional(Type.Number()),
                          spendUsd: Type.Number(),
                          previousSpendUsd: Type.Number(),
                          calls: Type.Number(),
                          tokens: Type.Number(),
                          comparable: Type.Boolean(),
                          sharedUsd: Type.Optional(Type.Number()),
                          inputPrice: Type.Optional(Type.Number()),
                          outputPrice: Type.Optional(Type.Number()),
                        },
                        { additionalProperties: false },
                      ),
                      series: Type.Array(
                        Type.Object(
                          {
                            label: Type.String(),
                            spendUsd: Type.Union([Type.Number(), Type.Null()]),
                            calls: Type.Union([Type.Number(), Type.Null()]),
                            tokens: Type.Union([Type.Number(), Type.Null()]),
                            previousSpendUsd: Type.Union([Type.Number(), Type.Null()]),
                            previousCalls: Type.Union([Type.Number(), Type.Null()]),
                            previousTokens: Type.Union([Type.Number(), Type.Null()]),
                          },
                          { additionalProperties: false },
                        ),
                      ),
                      related: Type.Record(
                        Type.String(),
                        Type.Array(
                          Type.Object(
                            {
                              dimension: Type.Union([
                                Type.Literal('project'),
                                Type.Literal('flow'),
                                Type.Literal('agent'),
                                Type.Literal('user'),
                                Type.Literal('key'),
                                Type.Literal('model'),
                              ]),
                              id: Type.String(),
                              name: Type.Union([Type.String(), Type.Null()]),
                              parent: Type.Optional(Type.String()),
                              provider: Type.Optional(
                                Type.Union([
                                  Type.Literal('openai'),
                                  Type.Literal('openrouter'),
                                  Type.Literal('anthropic'),
                                  Type.Literal('azure'),
                                  Type.Literal('google'),
                                  Type.Literal('activepieces'),
                                  Type.Literal('cloudflare-gateway'),
                                  Type.Literal('custom'),
                                  Type.Literal('bedrock'),
                                  Type.Literal('vertex'),
                                  Type.Literal('mistral'),
                                  Type.Literal('xai'),
                                  Type.Literal('deepseek'),
                                  Type.Literal('zai'),
                                  Type.Literal('qwen'),
                                  Type.Literal('minimax'),
                                  Type.Literal('moonshot'),
                                  Type.Literal('meta'),
                                  Type.Literal('nvidia'),
                                ]),
                              ),
                              flowCount: Type.Optional(Type.Number()),
                              agentCount: Type.Optional(Type.Number()),
                              spendUsd: Type.Number(),
                              previousSpendUsd: Type.Number(),
                              calls: Type.Number(),
                              tokens: Type.Number(),
                              comparable: Type.Boolean(),
                              sharedUsd: Type.Optional(Type.Number()),
                              inputPrice: Type.Optional(Type.Number()),
                              outputPrice: Type.Optional(Type.Number()),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                        {
                          propertyNames: Type.Union([
                            Type.Literal('project'),
                            Type.Literal('flow'),
                            Type.Literal('agent'),
                            Type.Literal('user'),
                            Type.Literal('key'),
                            Type.Literal('model'),
                          ]),
                        },
                      ),
                      bySource: Type.Optional(
                        Type.Array(
                          Type.Object(
                            {
                              source: Type.Union([
                                Type.Literal('flow-steps'),
                                Type.Literal('agent-steps'),
                                Type.Literal('agents'),
                                Type.Literal('chat'),
                                Type.Literal('knowledge-base'),
                              ]),
                              spendUsd: Type.Number(),
                            },
                            { additionalProperties: false },
                          ),
                        ),
                      ),
                      runs: Type.Optional(Type.Number()),
                      reportedUsd: Type.Optional(Type.Number()),
                      estimatedUsd: Type.Optional(Type.Number()),
                    },
                    { additionalProperties: false },
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          dimension: Type.Union([
            Type.Literal('project'),
            Type.Literal('flow'),
            Type.Literal('agent'),
            Type.Literal('user'),
            Type.Literal('key'),
            Type.Literal('model'),
          ]),
          id: Type.String({ minLength: 1, maxLength: 512 }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          period: Type.Union([
            Type.Literal('1h'),
            Type.Literal('6h'),
            Type.Literal('12h'),
            Type.Literal('24h'),
            Type.Literal('7d'),
            Type.Literal('30d'),
            Type.Literal('90d'),
            Type.Literal('this-month'),
            Type.Literal('last-month'),
          ]),
          scope: Type.Union([
            Type.Literal('all'),
            Type.Literal('production'),
            Type.Literal('testing'),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
