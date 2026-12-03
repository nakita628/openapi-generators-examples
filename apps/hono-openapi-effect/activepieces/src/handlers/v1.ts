import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ displayName: Schema.String, projectId: Schema.String }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ displayName: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      data: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            id: Schema.String,
                            created: Schema.String,
                            updated: Schema.String,
                            projectId: Schema.String,
                            externalId: Schema.String,
                            ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                            folderId: Schema.optionalKey(
                              Schema.Union([Schema.String, Schema.Null]),
                            ),
                            status: Schema.Literals(['ENABLED', 'DISABLED']),
                            publishedVersionId: Schema.optionalKey(
                              Schema.Union([Schema.String, Schema.Null]),
                            ),
                            metadata: Schema.optionalKey(
                              Schema.Union([
                                Schema.Record(Schema.String, Schema.Unknown),
                                Schema.Null,
                              ]),
                            ),
                            operationStatus: Schema.Literals([
                              'NONE',
                              'DELETING',
                              'ENABLING',
                              'DISABLING',
                            ]),
                            timeSavedPerRun: Schema.optionalKey(
                              Schema.Union([Schema.Number, Schema.Null]),
                            ),
                            templateId: Schema.optionalKey(
                              Schema.Union([Schema.String, Schema.Null]),
                            ),
                            version: Schema.StructWithRest(
                              Schema.Struct({
                                id: Schema.String,
                                created: Schema.String,
                                updated: Schema.String,
                                flowId: Schema.String,
                                displayName: Schema.String,
                                trigger: Schema.Union([
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      name: Schema.String.check(
                                        Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                                      ),
                                      valid: Schema.Boolean,
                                      displayName: Schema.String,
                                      nextAction: Schema.optionalKey(Schema.Unknown),
                                      lastUpdatedDate: Schema.String,
                                      type: Schema.Literal('PIECE_TRIGGER'),
                                      settings: Schema.StructWithRest(
                                        Schema.Struct({
                                          sampleData: Schema.optionalKey(
                                            Schema.StructWithRest(
                                              Schema.Struct({
                                                sampleDataFileId: Schema.optionalKey(Schema.String),
                                                sampleDataInputFileId: Schema.optionalKey(
                                                  Schema.String,
                                                ),
                                                lastTestDate: Schema.optionalKey(Schema.String),
                                              }),
                                              [Schema.Record(Schema.String, Schema.Unknown)],
                                            ).check(
                                              Schema.makeFilter((input) =>
                                                Object.keys(input).every((key) =>
                                                  [
                                                    'sampleDataFileId',
                                                    'sampleDataInputFileId',
                                                    'lastTestDate',
                                                  ].includes(key),
                                                ),
                                              ),
                                            ),
                                          ),
                                          propertySettings: Schema.Record(
                                            Schema.String,
                                            Schema.StructWithRest(
                                              Schema.Struct({
                                                type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                                                schema: Schema.optionalKey(Schema.Unknown),
                                              }),
                                              [Schema.Record(Schema.String, Schema.Unknown)],
                                            ).check(
                                              Schema.makeFilter((input) =>
                                                Object.keys(input).every((key) =>
                                                  ['type', 'schema'].includes(key),
                                                ),
                                              ),
                                            ),
                                          ),
                                          customLogoUrl: Schema.optionalKey(Schema.String),
                                          pieceName: Schema.String,
                                          pieceVersion: Schema.String.check(
                                            Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                                          ),
                                          triggerName: Schema.optionalKey(Schema.String),
                                          input: Schema.Record(Schema.String, Schema.Unknown),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            [
                                              'sampleData',
                                              'propertySettings',
                                              'customLogoUrl',
                                              'pieceName',
                                              'pieceVersion',
                                              'triggerName',
                                              'input',
                                            ].includes(key),
                                          ),
                                        ),
                                      ),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        [
                                          'name',
                                          'valid',
                                          'displayName',
                                          'nextAction',
                                          'lastUpdatedDate',
                                          'type',
                                          'settings',
                                        ].includes(key),
                                      ),
                                    ),
                                  ),
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      name: Schema.String.check(
                                        Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                                      ),
                                      valid: Schema.Boolean,
                                      displayName: Schema.String,
                                      nextAction: Schema.optionalKey(Schema.Unknown),
                                      lastUpdatedDate: Schema.String,
                                      type: Schema.Literal('EMPTY'),
                                      settings: Schema.Unknown,
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        [
                                          'name',
                                          'valid',
                                          'displayName',
                                          'nextAction',
                                          'lastUpdatedDate',
                                          'type',
                                          'settings',
                                        ].includes(key),
                                      ),
                                    ),
                                  ),
                                ]),
                                updatedBy: Schema.optionalKey(
                                  Schema.Union([Schema.String, Schema.Null]),
                                ),
                                valid: Schema.Boolean,
                                schemaVersion: Schema.optionalKey(
                                  Schema.Union([Schema.String, Schema.Null]),
                                ),
                                agentIds: Schema.Array(Schema.String),
                                state: Schema.Literals(['LOCKED', 'DRAFT']),
                                connectionIds: Schema.Array(Schema.String),
                                backupFiles: Schema.optionalKey(
                                  Schema.Union([
                                    Schema.Record(Schema.String, Schema.String),
                                    Schema.Null,
                                  ]),
                                ),
                                notes: Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      id: Schema.String,
                                      content: Schema.String,
                                      ownerId: Schema.optionalKey(
                                        Schema.Union([Schema.String, Schema.Null]),
                                      ),
                                      color: Schema.Literals([
                                        'orange',
                                        'red',
                                        'green',
                                        'blue',
                                        'purple',
                                        'yellow',
                                      ]),
                                      position: Schema.StructWithRest(
                                        Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['x', 'y'].includes(key),
                                          ),
                                        ),
                                      ),
                                      size: Schema.StructWithRest(
                                        Schema.Struct({
                                          width: Schema.Number,
                                          height: Schema.Number,
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['width', 'height'].includes(key),
                                          ),
                                        ),
                                      ),
                                      createdAt: Schema.String,
                                      updatedAt: Schema.String,
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        [
                                          'id',
                                          'content',
                                          'ownerId',
                                          'color',
                                          'position',
                                          'size',
                                          'createdAt',
                                          'updatedAt',
                                        ].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'id',
                                    'created',
                                    'updated',
                                    'flowId',
                                    'displayName',
                                    'trigger',
                                    'updatedBy',
                                    'valid',
                                    'schemaVersion',
                                    'agentIds',
                                    'state',
                                    'connectionIds',
                                    'backupFiles',
                                    'notes',
                                  ].includes(key),
                                ),
                              ),
                            ),
                            triggerSource: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  schedule: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          type: Schema.Literal('CRON_EXPRESSION'),
                                          cronExpression: Schema.String,
                                          timezone: Schema.String,
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['type', 'cronExpression', 'timezone'].includes(key),
                                          ),
                                        ),
                                      ),
                                      Schema.Null,
                                    ]),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) => ['schedule'].includes(key)),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'id',
                                'created',
                                'updated',
                                'projectId',
                                'externalId',
                                'ownerId',
                                'folderId',
                                'status',
                                'publishedVersionId',
                                'metadata',
                                'operationStatus',
                                'timeSavedPerRun',
                                'templateId',
                                'version',
                                'triggerSource',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          folderId: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['ENABLED', 'DISABLED']))),
            ),
          ),
          projectId: Schema.String,
          name: Schema.optionalKey(Schema.String),
          agentExternalIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          versionState: Schema.optionalKey(Schema.Literals(['LOCKED', 'DRAFT'])),
          connectionExternalIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          externalIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.String,
                      created: Schema.String,
                      updated: Schema.String,
                      projectId: Schema.String,
                      externalId: Schema.String,
                      ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      status: Schema.Literals(['ENABLED', 'DISABLED']),
                      publishedVersionId: Schema.optionalKey(
                        Schema.Union([Schema.String, Schema.Null]),
                      ),
                      metadata: Schema.optionalKey(
                        Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
                      ),
                      operationStatus: Schema.Literals([
                        'NONE',
                        'DELETING',
                        'ENABLING',
                        'DISABLING',
                      ]),
                      timeSavedPerRun: Schema.optionalKey(
                        Schema.Union([Schema.Number, Schema.Null]),
                      ),
                      templateId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      version: Schema.StructWithRest(
                        Schema.Struct({
                          id: Schema.String,
                          created: Schema.String,
                          updated: Schema.String,
                          flowId: Schema.String,
                          displayName: Schema.String,
                          trigger: Schema.Union([
                            Schema.StructWithRest(
                              Schema.Struct({
                                name: Schema.String.check(
                                  Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                                ),
                                valid: Schema.Boolean,
                                displayName: Schema.String,
                                nextAction: Schema.optionalKey(Schema.Unknown),
                                lastUpdatedDate: Schema.String,
                                type: Schema.Literal('PIECE_TRIGGER'),
                                settings: Schema.StructWithRest(
                                  Schema.Struct({
                                    sampleData: Schema.optionalKey(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          sampleDataFileId: Schema.optionalKey(Schema.String),
                                          sampleDataInputFileId: Schema.optionalKey(Schema.String),
                                          lastTestDate: Schema.optionalKey(Schema.String),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            [
                                              'sampleDataFileId',
                                              'sampleDataInputFileId',
                                              'lastTestDate',
                                            ].includes(key),
                                          ),
                                        ),
                                      ),
                                    ),
                                    propertySettings: Schema.Record(
                                      Schema.String,
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                                          schema: Schema.optionalKey(Schema.Unknown),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['type', 'schema'].includes(key),
                                          ),
                                        ),
                                      ),
                                    ),
                                    customLogoUrl: Schema.optionalKey(Schema.String),
                                    pieceName: Schema.String,
                                    pieceVersion: Schema.String.check(
                                      Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                                    ),
                                    triggerName: Schema.optionalKey(Schema.String),
                                    input: Schema.Record(Schema.String, Schema.Unknown),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      [
                                        'sampleData',
                                        'propertySettings',
                                        'customLogoUrl',
                                        'pieceName',
                                        'pieceVersion',
                                        'triggerName',
                                        'input',
                                      ].includes(key),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'name',
                                    'valid',
                                    'displayName',
                                    'nextAction',
                                    'lastUpdatedDate',
                                    'type',
                                    'settings',
                                  ].includes(key),
                                ),
                              ),
                            ),
                            Schema.StructWithRest(
                              Schema.Struct({
                                name: Schema.String.check(
                                  Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                                ),
                                valid: Schema.Boolean,
                                displayName: Schema.String,
                                nextAction: Schema.optionalKey(Schema.Unknown),
                                lastUpdatedDate: Schema.String,
                                type: Schema.Literal('EMPTY'),
                                settings: Schema.Unknown,
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'name',
                                    'valid',
                                    'displayName',
                                    'nextAction',
                                    'lastUpdatedDate',
                                    'type',
                                    'settings',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          ]),
                          updatedBy: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                          valid: Schema.Boolean,
                          schemaVersion: Schema.optionalKey(
                            Schema.Union([Schema.String, Schema.Null]),
                          ),
                          agentIds: Schema.Array(Schema.String),
                          state: Schema.Literals(['LOCKED', 'DRAFT']),
                          connectionIds: Schema.Array(Schema.String),
                          backupFiles: Schema.optionalKey(
                            Schema.Union([
                              Schema.Record(Schema.String, Schema.String),
                              Schema.Null,
                            ]),
                          ),
                          notes: Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                id: Schema.String,
                                content: Schema.String,
                                ownerId: Schema.optionalKey(
                                  Schema.Union([Schema.String, Schema.Null]),
                                ),
                                color: Schema.Literals([
                                  'orange',
                                  'red',
                                  'green',
                                  'blue',
                                  'purple',
                                  'yellow',
                                ]),
                                position: Schema.StructWithRest(
                                  Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) => ['x', 'y'].includes(key)),
                                  ),
                                ),
                                size: Schema.StructWithRest(
                                  Schema.Struct({ width: Schema.Number, height: Schema.Number }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['width', 'height'].includes(key),
                                    ),
                                  ),
                                ),
                                createdAt: Schema.String,
                                updatedAt: Schema.String,
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'id',
                                    'content',
                                    'ownerId',
                                    'color',
                                    'position',
                                    'size',
                                    'createdAt',
                                    'updatedAt',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'id',
                              'created',
                              'updated',
                              'flowId',
                              'displayName',
                              'trigger',
                              'updatedBy',
                              'valid',
                              'schemaVersion',
                              'agentIds',
                              'state',
                              'connectionIds',
                              'backupFiles',
                              'notes',
                            ].includes(key),
                          ),
                        ),
                      ),
                      triggerSource: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            schedule: Schema.optionalKey(
                              Schema.Union([
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    type: Schema.Literal('CRON_EXPRESSION'),
                                    cronExpression: Schema.String,
                                    timezone: Schema.String,
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['type', 'cronExpression', 'timezone'].includes(key),
                                    ),
                                  ),
                                ),
                                Schema.Null,
                              ]),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['schedule'].includes(key)),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'id',
                          'created',
                          'updated',
                          'projectId',
                          'externalId',
                          'ownerId',
                          'folderId',
                          'status',
                          'publishedVersionId',
                          'metadata',
                          'operationStatus',
                          'timeSavedPerRun',
                          'templateId',
                          'version',
                          'triggerSource',
                        ].includes(key),
                      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayName: Schema.String,
          folderId: Schema.optionalKey(Schema.String),
          folderName: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          templateId: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.String,
                      created: Schema.String,
                      updated: Schema.String,
                      projectId: Schema.String,
                      externalId: Schema.String,
                      ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      status: Schema.Literals(['ENABLED', 'DISABLED']),
                      publishedVersionId: Schema.optionalKey(
                        Schema.Union([Schema.String, Schema.Null]),
                      ),
                      metadata: Schema.optionalKey(
                        Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
                      ),
                      operationStatus: Schema.Literals([
                        'NONE',
                        'DELETING',
                        'ENABLING',
                        'DISABLING',
                      ]),
                      timeSavedPerRun: Schema.optionalKey(
                        Schema.Union([Schema.Number, Schema.Null]),
                      ),
                      templateId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      version: Schema.StructWithRest(
                        Schema.Struct({
                          id: Schema.String,
                          created: Schema.String,
                          updated: Schema.String,
                          flowId: Schema.String,
                          displayName: Schema.String,
                          trigger: Schema.Union([
                            Schema.StructWithRest(
                              Schema.Struct({
                                name: Schema.String.check(
                                  Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                                ),
                                valid: Schema.Boolean,
                                displayName: Schema.String,
                                nextAction: Schema.optionalKey(Schema.Unknown),
                                lastUpdatedDate: Schema.String,
                                type: Schema.Literal('PIECE_TRIGGER'),
                                settings: Schema.StructWithRest(
                                  Schema.Struct({
                                    sampleData: Schema.optionalKey(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          sampleDataFileId: Schema.optionalKey(Schema.String),
                                          sampleDataInputFileId: Schema.optionalKey(Schema.String),
                                          lastTestDate: Schema.optionalKey(Schema.String),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            [
                                              'sampleDataFileId',
                                              'sampleDataInputFileId',
                                              'lastTestDate',
                                            ].includes(key),
                                          ),
                                        ),
                                      ),
                                    ),
                                    propertySettings: Schema.Record(
                                      Schema.String,
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                                          schema: Schema.optionalKey(Schema.Unknown),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['type', 'schema'].includes(key),
                                          ),
                                        ),
                                      ),
                                    ),
                                    customLogoUrl: Schema.optionalKey(Schema.String),
                                    pieceName: Schema.String,
                                    pieceVersion: Schema.String.check(
                                      Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                                    ),
                                    triggerName: Schema.optionalKey(Schema.String),
                                    input: Schema.Record(Schema.String, Schema.Unknown),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      [
                                        'sampleData',
                                        'propertySettings',
                                        'customLogoUrl',
                                        'pieceName',
                                        'pieceVersion',
                                        'triggerName',
                                        'input',
                                      ].includes(key),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'name',
                                    'valid',
                                    'displayName',
                                    'nextAction',
                                    'lastUpdatedDate',
                                    'type',
                                    'settings',
                                  ].includes(key),
                                ),
                              ),
                            ),
                            Schema.StructWithRest(
                              Schema.Struct({
                                name: Schema.String.check(
                                  Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                                ),
                                valid: Schema.Boolean,
                                displayName: Schema.String,
                                nextAction: Schema.optionalKey(Schema.Unknown),
                                lastUpdatedDate: Schema.String,
                                type: Schema.Literal('EMPTY'),
                                settings: Schema.Unknown,
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'name',
                                    'valid',
                                    'displayName',
                                    'nextAction',
                                    'lastUpdatedDate',
                                    'type',
                                    'settings',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          ]),
                          updatedBy: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                          valid: Schema.Boolean,
                          schemaVersion: Schema.optionalKey(
                            Schema.Union([Schema.String, Schema.Null]),
                          ),
                          agentIds: Schema.Array(Schema.String),
                          state: Schema.Literals(['LOCKED', 'DRAFT']),
                          connectionIds: Schema.Array(Schema.String),
                          backupFiles: Schema.optionalKey(
                            Schema.Union([
                              Schema.Record(Schema.String, Schema.String),
                              Schema.Null,
                            ]),
                          ),
                          notes: Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                id: Schema.String,
                                content: Schema.String,
                                ownerId: Schema.optionalKey(
                                  Schema.Union([Schema.String, Schema.Null]),
                                ),
                                color: Schema.Literals([
                                  'orange',
                                  'red',
                                  'green',
                                  'blue',
                                  'purple',
                                  'yellow',
                                ]),
                                position: Schema.StructWithRest(
                                  Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) => ['x', 'y'].includes(key)),
                                  ),
                                ),
                                size: Schema.StructWithRest(
                                  Schema.Struct({ width: Schema.Number, height: Schema.Number }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['width', 'height'].includes(key),
                                    ),
                                  ),
                                ),
                                createdAt: Schema.String,
                                updatedAt: Schema.String,
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'id',
                                    'content',
                                    'ownerId',
                                    'color',
                                    'position',
                                    'size',
                                    'createdAt',
                                    'updatedAt',
                                  ].includes(key),
                                ),
                              ),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'id',
                              'created',
                              'updated',
                              'flowId',
                              'displayName',
                              'trigger',
                              'updatedBy',
                              'valid',
                              'schemaVersion',
                              'agentIds',
                              'state',
                              'connectionIds',
                              'backupFiles',
                              'notes',
                            ].includes(key),
                          ),
                        ),
                      ),
                      triggerSource: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            schedule: Schema.optionalKey(
                              Schema.Union([
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    type: Schema.Literal('CRON_EXPRESSION'),
                                    cronExpression: Schema.String,
                                    timezone: Schema.String,
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['type', 'cronExpression', 'timezone'].includes(key),
                                    ),
                                  ),
                                ),
                                Schema.Null,
                              ]),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['schedule'].includes(key)),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'id',
                          'created',
                          'updated',
                          'projectId',
                          'externalId',
                          'ownerId',
                          'folderId',
                          'status',
                          'publishedVersionId',
                          'metadata',
                          'operationStatus',
                          'timeSavedPerRun',
                          'templateId',
                          'version',
                          'triggerSource',
                        ].includes(key),
                      ),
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.optionalKey(Schema.String) })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            type: Schema.Literal('MOVE_ACTION'),
            request: Schema.Struct({
              name: Schema.String,
              newParentStep: Schema.String,
              stepLocationRelativeToNewParent: Schema.optionalKey(
                Schema.Literals(['AFTER', 'INSIDE_LOOP', 'INSIDE_BRANCH']),
              ),
              branchIndex: Schema.optionalKey(Schema.Number),
            }),
          }).annotate({ description: 'Move Action' }),
          Schema.Struct({
            type: Schema.Literal('CHANGE_STATUS'),
            request: Schema.Struct({ status: Schema.Literals(['ENABLED', 'DISABLED']) }),
          }).annotate({ description: 'Change Status' }),
          Schema.Struct({
            type: Schema.Literal('LOCK_AND_PUBLISH'),
            request: Schema.Struct({
              status: Schema.optionalKey(Schema.Literals(['ENABLED', 'DISABLED'])),
            }),
          }).annotate({ description: 'Lock and Publish' }),
          Schema.Struct({
            type: Schema.Literal('USE_AS_DRAFT'),
            request: Schema.Struct({ versionId: Schema.String }),
          }).annotate({ description: 'Copy as Draft' }),
          Schema.Struct({ type: Schema.Literal('LOCK_FLOW'), request: Schema.Struct({}) }).annotate(
            { description: 'Lock Flow' },
          ),
          Schema.Struct({
            type: Schema.Literal('IMPORT_FLOW'),
            request: Schema.Struct({
              displayName: Schema.String,
              trigger: Schema.Union([
                Schema.Struct({
                  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: Schema.Boolean,
                  displayName: Schema.String,
                  nextAction: Schema.optionalKey(Schema.Unknown),
                  lastUpdatedDate: Schema.String,
                  type: Schema.Literal('PIECE_TRIGGER'),
                  settings: Schema.Struct({
                    sampleData: Schema.optionalKey(
                      Schema.Struct({
                        sampleDataFileId: Schema.optionalKey(Schema.String),
                        sampleDataInputFileId: Schema.optionalKey(Schema.String),
                        lastTestDate: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    propertySettings: Schema.Record(
                      Schema.String,
                      Schema.Struct({
                        type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                        schema: Schema.optionalKey(Schema.Unknown),
                      }),
                    ),
                    customLogoUrl: Schema.optionalKey(Schema.String),
                    pieceName: Schema.String,
                    pieceVersion: Schema.String.check(
                      Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                    ),
                    triggerName: Schema.optionalKey(Schema.String),
                    input: Schema.Record(Schema.String, Schema.Unknown),
                  }),
                }),
                Schema.Struct({
                  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: Schema.Boolean,
                  displayName: Schema.String,
                  nextAction: Schema.optionalKey(Schema.Unknown),
                  lastUpdatedDate: Schema.String,
                  type: Schema.Literal('EMPTY'),
                  settings: Schema.Unknown,
                }),
              ]),
              schemaVersion: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              notes: Schema.optionalKey(
                Schema.Union([
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.String,
                      content: Schema.String,
                      ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      color: Schema.Literals([
                        'orange',
                        'red',
                        'green',
                        'blue',
                        'purple',
                        'yellow',
                      ]),
                      position: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                      size: Schema.Struct({ width: Schema.Number, height: Schema.Number }),
                      createdAt: Schema.String,
                      updatedAt: Schema.String,
                    }),
                  ),
                  Schema.Null,
                ]),
              ),
            }),
          }).annotate({ description: 'Import Flow' }),
          Schema.Struct({
            type: Schema.Literal('CHANGE_NAME'),
            request: Schema.Struct({ displayName: Schema.String }),
          }).annotate({ description: 'Change Name' }),
          Schema.Struct({
            type: Schema.Literal('DELETE_ACTION'),
            request: Schema.Struct({ names: Schema.Array(Schema.String) }),
          }).annotate({ description: 'Delete Action' }),
          Schema.Struct({
            type: Schema.Literal('UPDATE_ACTION'),
            request: Schema.Union([
              Schema.Struct({
                ...Schema.Struct({
                  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: Schema.Boolean,
                  displayName: Schema.String,
                  skip: Schema.optionalKey(Schema.Boolean),
                  type: Schema.Literal('CODE'),
                }).fields,
                ...Schema.Struct({
                  settings: Schema.Struct({
                    customLogoUrl: Schema.optionalKey(Schema.String),
                    sourceCode: Schema.Struct({ packageJson: Schema.String, code: Schema.String }),
                    input: Schema.Record(Schema.String, Schema.Unknown),
                    errorHandlingOptions: Schema.optionalKey(
                      Schema.Struct({
                        continueOnFailure: Schema.optionalKey(
                          Schema.Struct({ value: Schema.optionalKey(Schema.Boolean) }),
                        ),
                        retryOnFailure: Schema.optionalKey(
                          Schema.Struct({ value: Schema.optionalKey(Schema.Boolean) }),
                        ),
                      }),
                    ),
                  }),
                }).fields,
              }),
              Schema.Struct({
                ...Schema.Struct({
                  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: Schema.Boolean,
                  displayName: Schema.String,
                  skip: Schema.optionalKey(Schema.Boolean),
                  type: Schema.Literal('LOOP_ON_ITEMS'),
                }).fields,
                ...Schema.Struct({
                  settings: Schema.Struct({
                    customLogoUrl: Schema.optionalKey(Schema.String),
                    items: Schema.String,
                  }),
                }).fields,
              }),
              Schema.Struct({
                ...Schema.Struct({
                  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: Schema.Boolean,
                  displayName: Schema.String,
                  skip: Schema.optionalKey(Schema.Boolean),
                  type: Schema.Literal('PIECE'),
                }).fields,
                ...Schema.Struct({
                  settings: Schema.Struct({
                    customLogoUrl: Schema.optionalKey(Schema.String),
                    propertySettings: Schema.Record(
                      Schema.String,
                      Schema.Struct({
                        type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                        schema: Schema.optionalKey(Schema.Unknown),
                      }),
                    ),
                    pieceName: Schema.String,
                    pieceVersion: Schema.String.check(
                      Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                    ),
                    actionName: Schema.optionalKey(Schema.String),
                    input: Schema.Record(Schema.String, Schema.Unknown),
                    errorHandlingOptions: Schema.optionalKey(
                      Schema.Struct({
                        continueOnFailure: Schema.optionalKey(
                          Schema.Struct({ value: Schema.optionalKey(Schema.Boolean) }),
                        ),
                        retryOnFailure: Schema.optionalKey(
                          Schema.Struct({ value: Schema.optionalKey(Schema.Boolean) }),
                        ),
                      }),
                    ),
                  }),
                }).fields,
              }),
              Schema.Struct({
                ...Schema.Struct({
                  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: Schema.Boolean,
                  displayName: Schema.String,
                  skip: Schema.optionalKey(Schema.Boolean),
                  type: Schema.Literal('ROUTER'),
                }).fields,
                ...Schema.Struct({
                  settings: Schema.Struct({
                    customLogoUrl: Schema.optionalKey(Schema.String),
                    branches: Schema.Array(
                      Schema.Union([
                        Schema.Struct({
                          conditions: Schema.Array(
                            Schema.Array(
                              Schema.Union([
                                Schema.Struct({
                                  firstValue: Schema.String,
                                  secondValue: Schema.String,
                                  caseSensitive: Schema.optionalKey(Schema.Boolean),
                                  operator: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal('TEXT_CONTAINS'),
                                      Schema.Literal('TEXT_DOES_NOT_CONTAIN'),
                                      Schema.Literal('TEXT_EXACTLY_MATCHES'),
                                      Schema.Literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                      Schema.Literal('TEXT_START_WITH'),
                                      Schema.Literal('TEXT_DOES_NOT_START_WITH'),
                                      Schema.Literal('TEXT_ENDS_WITH'),
                                      Schema.Literal('TEXT_DOES_NOT_END_WITH'),
                                      Schema.Literal('LIST_CONTAINS'),
                                      Schema.Literal('LIST_DOES_NOT_CONTAIN'),
                                    ]),
                                  ),
                                }),
                                Schema.Struct({
                                  firstValue: Schema.String,
                                  secondValue: Schema.String,
                                  operator: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal('NUMBER_IS_GREATER_THAN'),
                                      Schema.Literal('NUMBER_IS_LESS_THAN'),
                                      Schema.Literal('NUMBER_IS_EQUAL_TO'),
                                    ]),
                                  ),
                                }),
                                Schema.Struct({
                                  firstValue: Schema.String,
                                  secondValue: Schema.String,
                                  operator: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal('DATE_IS_BEFORE'),
                                      Schema.Literal('DATE_IS_EQUAL'),
                                      Schema.Literal('DATE_IS_AFTER'),
                                    ]),
                                  ),
                                }),
                                Schema.Struct({
                                  firstValue: Schema.String,
                                  operator: Schema.optionalKey(
                                    Schema.Union([
                                      Schema.Literal('EXISTS'),
                                      Schema.Literal('DOES_NOT_EXIST'),
                                      Schema.Literal('BOOLEAN_IS_TRUE'),
                                      Schema.Literal('BOOLEAN_IS_FALSE'),
                                      Schema.Literal('LIST_IS_EMPTY'),
                                      Schema.Literal('LIST_IS_NOT_EMPTY'),
                                    ]),
                                  ),
                                }),
                              ]),
                            ),
                          ),
                          branchType: Schema.Literal('CONDITION'),
                          branchName: Schema.String,
                        }),
                        Schema.Struct({
                          branchType: Schema.Literal('FALLBACK'),
                          branchName: Schema.String,
                        }),
                      ]),
                    ),
                    executionType: Schema.Literals(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
                  }),
                }).fields,
              }),
            ]),
          }).annotate({ description: 'Update Action' }),
          Schema.Struct({
            type: Schema.Literal('ADD_ACTION'),
            request: Schema.Struct({
              parentStep: Schema.String,
              stepLocationRelativeToParent: Schema.optionalKey(
                Schema.Literals(['AFTER', 'INSIDE_LOOP', 'INSIDE_BRANCH']),
              ),
              branchIndex: Schema.optionalKey(Schema.Number),
              action: Schema.Union([
                Schema.Struct({
                  ...Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    skip: Schema.optionalKey(Schema.Boolean),
                    type: Schema.Literal('CODE'),
                  }).fields,
                  ...Schema.Struct({
                    settings: Schema.Struct({
                      customLogoUrl: Schema.optionalKey(Schema.String),
                      sourceCode: Schema.Struct({
                        packageJson: Schema.String,
                        code: Schema.String,
                      }),
                      input: Schema.Record(Schema.String, Schema.Unknown),
                      errorHandlingOptions: Schema.optionalKey(
                        Schema.Struct({
                          continueOnFailure: Schema.optionalKey(
                            Schema.Struct({ value: Schema.optionalKey(Schema.Boolean) }),
                          ),
                          retryOnFailure: Schema.optionalKey(
                            Schema.Struct({ value: Schema.optionalKey(Schema.Boolean) }),
                          ),
                        }),
                      ),
                    }),
                  }).fields,
                }),
                Schema.Struct({
                  ...Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    skip: Schema.optionalKey(Schema.Boolean),
                    type: Schema.Literal('LOOP_ON_ITEMS'),
                  }).fields,
                  ...Schema.Struct({
                    settings: Schema.Struct({
                      customLogoUrl: Schema.optionalKey(Schema.String),
                      items: Schema.String,
                    }),
                  }).fields,
                }),
                Schema.Struct({
                  ...Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    skip: Schema.optionalKey(Schema.Boolean),
                    type: Schema.Literal('PIECE'),
                  }).fields,
                  ...Schema.Struct({
                    settings: Schema.Struct({
                      customLogoUrl: Schema.optionalKey(Schema.String),
                      propertySettings: Schema.Record(
                        Schema.String,
                        Schema.Struct({
                          type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                          schema: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                      pieceName: Schema.String,
                      pieceVersion: Schema.String.check(
                        Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                      ),
                      actionName: Schema.optionalKey(Schema.String),
                      input: Schema.Record(Schema.String, Schema.Unknown),
                      errorHandlingOptions: Schema.optionalKey(
                        Schema.Struct({
                          continueOnFailure: Schema.optionalKey(
                            Schema.Struct({ value: Schema.optionalKey(Schema.Boolean) }),
                          ),
                          retryOnFailure: Schema.optionalKey(
                            Schema.Struct({ value: Schema.optionalKey(Schema.Boolean) }),
                          ),
                        }),
                      ),
                    }),
                  }).fields,
                }),
                Schema.Struct({
                  ...Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    skip: Schema.optionalKey(Schema.Boolean),
                    type: Schema.Literal('ROUTER'),
                  }).fields,
                  ...Schema.Struct({
                    settings: Schema.Struct({
                      customLogoUrl: Schema.optionalKey(Schema.String),
                      branches: Schema.Array(
                        Schema.Union([
                          Schema.Struct({
                            conditions: Schema.Array(
                              Schema.Array(
                                Schema.Union([
                                  Schema.Struct({
                                    firstValue: Schema.String,
                                    secondValue: Schema.String,
                                    caseSensitive: Schema.optionalKey(Schema.Boolean),
                                    operator: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal('TEXT_CONTAINS'),
                                        Schema.Literal('TEXT_DOES_NOT_CONTAIN'),
                                        Schema.Literal('TEXT_EXACTLY_MATCHES'),
                                        Schema.Literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                                        Schema.Literal('TEXT_START_WITH'),
                                        Schema.Literal('TEXT_DOES_NOT_START_WITH'),
                                        Schema.Literal('TEXT_ENDS_WITH'),
                                        Schema.Literal('TEXT_DOES_NOT_END_WITH'),
                                        Schema.Literal('LIST_CONTAINS'),
                                        Schema.Literal('LIST_DOES_NOT_CONTAIN'),
                                      ]),
                                    ),
                                  }),
                                  Schema.Struct({
                                    firstValue: Schema.String,
                                    secondValue: Schema.String,
                                    operator: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal('NUMBER_IS_GREATER_THAN'),
                                        Schema.Literal('NUMBER_IS_LESS_THAN'),
                                        Schema.Literal('NUMBER_IS_EQUAL_TO'),
                                      ]),
                                    ),
                                  }),
                                  Schema.Struct({
                                    firstValue: Schema.String,
                                    secondValue: Schema.String,
                                    operator: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal('DATE_IS_BEFORE'),
                                        Schema.Literal('DATE_IS_EQUAL'),
                                        Schema.Literal('DATE_IS_AFTER'),
                                      ]),
                                    ),
                                  }),
                                  Schema.Struct({
                                    firstValue: Schema.String,
                                    operator: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.Literal('EXISTS'),
                                        Schema.Literal('DOES_NOT_EXIST'),
                                        Schema.Literal('BOOLEAN_IS_TRUE'),
                                        Schema.Literal('BOOLEAN_IS_FALSE'),
                                        Schema.Literal('LIST_IS_EMPTY'),
                                        Schema.Literal('LIST_IS_NOT_EMPTY'),
                                      ]),
                                    ),
                                  }),
                                ]),
                              ),
                            ),
                            branchType: Schema.Literal('CONDITION'),
                            branchName: Schema.String,
                          }),
                          Schema.Struct({
                            branchType: Schema.Literal('FALLBACK'),
                            branchName: Schema.String,
                          }),
                        ]),
                      ),
                      executionType: Schema.Literals(['EXECUTE_ALL_MATCH', 'EXECUTE_FIRST_MATCH']),
                    }),
                  }).fields,
                }),
              ]),
            }),
          }).annotate({ description: 'Add Action' }),
          Schema.Struct({
            type: Schema.Literal('UPDATE_TRIGGER'),
            request: Schema.Union([
              Schema.Struct({
                name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                valid: Schema.Boolean,
                displayName: Schema.String,
                nextAction: Schema.optionalKey(Schema.Unknown),
                type: Schema.Literal('EMPTY'),
                settings: Schema.Unknown,
              }),
              Schema.Struct({
                ...Schema.Struct({
                  name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                  valid: Schema.Boolean,
                  displayName: Schema.String,
                  nextAction: Schema.optionalKey(Schema.Unknown),
                  type: Schema.Literal('PIECE_TRIGGER'),
                }).fields,
                ...Schema.Struct({
                  settings: Schema.Struct({
                    propertySettings: Schema.Record(
                      Schema.String,
                      Schema.Struct({
                        type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                        schema: Schema.optionalKey(Schema.Unknown),
                      }),
                    ),
                    customLogoUrl: Schema.optionalKey(Schema.String),
                    pieceName: Schema.String,
                    pieceVersion: Schema.String.check(
                      Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                    ),
                    triggerName: Schema.optionalKey(Schema.String),
                    input: Schema.Record(Schema.String, Schema.Unknown),
                  }),
                }).fields,
              }),
            ]),
          }).annotate({ description: 'Update Trigger' }),
          Schema.Struct({
            type: Schema.Literal('CHANGE_FOLDER'),
            request: Schema.Struct({
              folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            }),
          }).annotate({ description: 'Change Folder' }),
          Schema.Struct({
            type: Schema.Literal('DUPLICATE_ACTION'),
            request: Schema.Struct({ stepName: Schema.String }),
          }).annotate({ description: 'Duplicate Action' }),
          Schema.Struct({
            type: Schema.Literal('DELETE_BRANCH'),
            request: Schema.Struct({ branchIndex: Schema.Number, stepName: Schema.String }),
          }).annotate({ description: 'Delete Branch' }),
          Schema.Struct({
            type: Schema.Literal('ADD_BRANCH'),
            request: Schema.Struct({
              branchIndex: Schema.Number,
              stepName: Schema.String,
              conditions: Schema.optionalKey(
                Schema.Array(
                  Schema.Array(
                    Schema.Union([
                      Schema.Struct({
                        firstValue: Schema.String,
                        secondValue: Schema.String,
                        caseSensitive: Schema.optionalKey(Schema.Boolean),
                        operator: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal('TEXT_CONTAINS'),
                            Schema.Literal('TEXT_DOES_NOT_CONTAIN'),
                            Schema.Literal('TEXT_EXACTLY_MATCHES'),
                            Schema.Literal('TEXT_DOES_NOT_EXACTLY_MATCH'),
                            Schema.Literal('TEXT_START_WITH'),
                            Schema.Literal('TEXT_DOES_NOT_START_WITH'),
                            Schema.Literal('TEXT_ENDS_WITH'),
                            Schema.Literal('TEXT_DOES_NOT_END_WITH'),
                            Schema.Literal('LIST_CONTAINS'),
                            Schema.Literal('LIST_DOES_NOT_CONTAIN'),
                          ]),
                        ),
                      }),
                      Schema.Struct({
                        firstValue: Schema.String,
                        secondValue: Schema.String,
                        operator: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal('NUMBER_IS_GREATER_THAN'),
                            Schema.Literal('NUMBER_IS_LESS_THAN'),
                            Schema.Literal('NUMBER_IS_EQUAL_TO'),
                          ]),
                        ),
                      }),
                      Schema.Struct({
                        firstValue: Schema.String,
                        secondValue: Schema.String,
                        operator: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal('DATE_IS_BEFORE'),
                            Schema.Literal('DATE_IS_EQUAL'),
                            Schema.Literal('DATE_IS_AFTER'),
                          ]),
                        ),
                      }),
                      Schema.Struct({
                        firstValue: Schema.String,
                        operator: Schema.optionalKey(
                          Schema.Union([
                            Schema.Literal('EXISTS'),
                            Schema.Literal('DOES_NOT_EXIST'),
                            Schema.Literal('BOOLEAN_IS_TRUE'),
                            Schema.Literal('BOOLEAN_IS_FALSE'),
                            Schema.Literal('LIST_IS_EMPTY'),
                            Schema.Literal('LIST_IS_NOT_EMPTY'),
                          ]),
                        ),
                      }),
                    ]),
                  ),
                ),
              ),
              branchName: Schema.String,
            }),
          }).annotate({ description: 'Add Branch' }),
          Schema.Struct({
            type: Schema.Literal('DUPLICATE_BRANCH'),
            request: Schema.Struct({ branchIndex: Schema.Number, stepName: Schema.String }),
          }).annotate({ description: 'Duplicate Branch' }),
          Schema.Struct({
            type: Schema.Literal('SET_SKIP_ACTION'),
            request: Schema.Struct({ names: Schema.Array(Schema.String), skip: Schema.Boolean }),
          }).annotate({ description: 'Skip Action' }),
          Schema.Struct({
            type: Schema.Literal('UPDATE_METADATA'),
            request: Schema.Struct({
              metadata: Schema.optionalKey(
                Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
              ),
            }),
          }).annotate({ description: 'Update Metadata' }),
          Schema.Struct({
            type: Schema.Literal('MOVE_BRANCH'),
            request: Schema.Struct({
              sourceBranchIndex: Schema.Number,
              targetBranchIndex: Schema.Number,
              stepName: Schema.String,
            }),
          }),
          Schema.Struct({
            type: Schema.Literal('SAVE_SAMPLE_DATA'),
            request: Schema.Struct({
              stepName: Schema.String,
              payload: Schema.Unknown,
              type: Schema.Literals(['INPUT', 'OUTPUT']),
            }),
          }),
          Schema.Struct({
            type: Schema.Literal('UPDATE_MINUTES_SAVED'),
            request: Schema.Struct({
              timeSavedPerRun: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
            }),
          }).annotate({ description: 'Update Minutes Saved' }),
          Schema.Struct({
            type: Schema.Literal('UPDATE_OWNER'),
            request: Schema.Struct({ ownerId: Schema.String }),
          }).annotate({ description: 'Update Owner' }),
          Schema.Struct({
            type: Schema.Literal('UPDATE_NOTE'),
            request: Schema.Struct({
              id: Schema.String,
              content: Schema.String,
              ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
              color: Schema.Literals(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
              position: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
              size: Schema.Struct({ width: Schema.Number, height: Schema.Number }),
            }),
          }).annotate({ description: 'Update Note' }),
          Schema.Struct({
            type: Schema.Literal('DELETE_NOTE'),
            request: Schema.Struct({ id: Schema.String }),
          }).annotate({ description: 'Delete Note' }),
          Schema.Struct({
            type: Schema.Literal('ADD_NOTE'),
            request: Schema.Struct({
              id: Schema.String,
              content: Schema.String,
              color: Schema.Literals(['orange', 'red', 'green', 'blue', 'purple', 'yellow']),
              position: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
              size: Schema.Struct({ width: Schema.Number, height: Schema.Number }),
            }),
          }).annotate({ description: 'Add Note' }),
          Schema.Struct({
            type: Schema.Literal('UPDATE_SAMPLE_DATA_INFO'),
            request: Schema.Struct({
              stepName: Schema.String,
              sampleDataSettings: Schema.optionalKey(
                Schema.Union([
                  Schema.Struct({
                    sampleDataFileId: Schema.optionalKey(Schema.String),
                    sampleDataInputFileId: Schema.optionalKey(Schema.String),
                  }),
                  Schema.Null,
                ]),
              ),
            }),
          }).annotate({ description: 'Update Sample Data Info' }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      name: Schema.String,
                      type: Schema.Literals(['OFFICIAL', 'SHARED', 'CUSTOM']),
                      summary: Schema.String,
                      description: Schema.String,
                      tags: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            title: Schema.String,
                            color: Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/)),
                            icon: Schema.optionalKey(Schema.String),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['title', 'color', 'icon'].includes(key),
                            ),
                          ),
                        ),
                      ),
                      blogUrl: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      metadata: Schema.optionalKey(
                        Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
                      ),
                      author: Schema.String,
                      categories: Schema.Array(Schema.String),
                      pieces: Schema.Array(Schema.String),
                      flows: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              displayName: Schema.String,
                              trigger: Schema.Union([
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    name: Schema.String.check(
                                      Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                                    ),
                                    valid: Schema.Boolean,
                                    displayName: Schema.String,
                                    nextAction: Schema.optionalKey(Schema.Unknown),
                                    lastUpdatedDate: Schema.String,
                                    type: Schema.Literal('PIECE_TRIGGER'),
                                    settings: Schema.StructWithRest(
                                      Schema.Struct({
                                        sampleData: Schema.optionalKey(
                                          Schema.StructWithRest(
                                            Schema.Struct({
                                              sampleDataFileId: Schema.optionalKey(Schema.String),
                                              sampleDataInputFileId: Schema.optionalKey(
                                                Schema.String,
                                              ),
                                              lastTestDate: Schema.optionalKey(Schema.String),
                                            }),
                                            [Schema.Record(Schema.String, Schema.Unknown)],
                                          ).check(
                                            Schema.makeFilter((input) =>
                                              Object.keys(input).every((key) =>
                                                [
                                                  'sampleDataFileId',
                                                  'sampleDataInputFileId',
                                                  'lastTestDate',
                                                ].includes(key),
                                              ),
                                            ),
                                          ),
                                        ),
                                        propertySettings: Schema.Record(
                                          Schema.String,
                                          Schema.StructWithRest(
                                            Schema.Struct({
                                              type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                                              schema: Schema.optionalKey(Schema.Unknown),
                                            }),
                                            [Schema.Record(Schema.String, Schema.Unknown)],
                                          ).check(
                                            Schema.makeFilter((input) =>
                                              Object.keys(input).every((key) =>
                                                ['type', 'schema'].includes(key),
                                              ),
                                            ),
                                          ),
                                        ),
                                        customLogoUrl: Schema.optionalKey(Schema.String),
                                        pieceName: Schema.String,
                                        pieceVersion: Schema.String.check(
                                          Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                                        ),
                                        triggerName: Schema.optionalKey(Schema.String),
                                        input: Schema.Record(Schema.String, Schema.Unknown),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          [
                                            'sampleData',
                                            'propertySettings',
                                            'customLogoUrl',
                                            'pieceName',
                                            'pieceVersion',
                                            'triggerName',
                                            'input',
                                          ].includes(key),
                                        ),
                                      ),
                                    ),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      [
                                        'name',
                                        'valid',
                                        'displayName',
                                        'nextAction',
                                        'lastUpdatedDate',
                                        'type',
                                        'settings',
                                      ].includes(key),
                                    ),
                                  ),
                                ),
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    name: Schema.String.check(
                                      Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                                    ),
                                    valid: Schema.Boolean,
                                    displayName: Schema.String,
                                    nextAction: Schema.optionalKey(Schema.Unknown),
                                    lastUpdatedDate: Schema.String,
                                    type: Schema.Literal('EMPTY'),
                                    settings: Schema.Unknown,
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      [
                                        'name',
                                        'valid',
                                        'displayName',
                                        'nextAction',
                                        'lastUpdatedDate',
                                        'type',
                                        'settings',
                                      ].includes(key),
                                    ),
                                  ),
                                ),
                              ]),
                              valid: Schema.Boolean,
                              schemaVersion: Schema.optionalKey(
                                Schema.Union([Schema.String, Schema.Null]),
                              ),
                              description: Schema.optionalKey(Schema.String),
                              notes: Schema.optionalKey(
                                Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      id: Schema.String,
                                      content: Schema.String,
                                      ownerId: Schema.optionalKey(
                                        Schema.Union([Schema.String, Schema.Null]),
                                      ),
                                      color: Schema.Literals([
                                        'orange',
                                        'red',
                                        'green',
                                        'blue',
                                        'purple',
                                        'yellow',
                                      ]),
                                      position: Schema.StructWithRest(
                                        Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['x', 'y'].includes(key),
                                          ),
                                        ),
                                      ),
                                      size: Schema.StructWithRest(
                                        Schema.Struct({
                                          width: Schema.Number,
                                          height: Schema.Number,
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['width', 'height'].includes(key),
                                          ),
                                        ),
                                      ),
                                      createdAt: Schema.String,
                                      updatedAt: Schema.String,
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        [
                                          'id',
                                          'content',
                                          'ownerId',
                                          'color',
                                          'position',
                                          'size',
                                          'createdAt',
                                          'updatedAt',
                                        ].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'displayName',
                                  'trigger',
                                  'valid',
                                  'schemaVersion',
                                  'description',
                                  'notes',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ),
                      ),
                      tables: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              name: Schema.String,
                              externalId: Schema.String,
                              fields: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    name: Schema.String,
                                    type: Schema.String,
                                    data: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.StructWithRest(
                                          Schema.Struct({
                                            options: Schema.Array(
                                              Schema.StructWithRest(
                                                Schema.Struct({ value: Schema.String }),
                                                [Schema.Record(Schema.String, Schema.Unknown)],
                                              ).check(
                                                Schema.makeFilter((input) =>
                                                  Object.keys(input).every((key) =>
                                                    ['value'].includes(key),
                                                  ),
                                                ),
                                              ),
                                            ),
                                          }),
                                          [Schema.Record(Schema.String, Schema.Unknown)],
                                        ).check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['options'].includes(key),
                                            ),
                                          ),
                                        ),
                                        Schema.Null,
                                      ]),
                                    ),
                                    externalId: Schema.String,
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['name', 'type', 'data', 'externalId'].includes(key),
                                    ),
                                  ),
                                ),
                              ),
                              status: Schema.optionalKey(
                                Schema.Union([Schema.String, Schema.Null]),
                              ),
                              trigger: Schema.optionalKey(
                                Schema.Union([Schema.String, Schema.Null]),
                              ),
                              data: Schema.optionalKey(
                                Schema.Union([
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      type: Schema.Literal('CSV'),
                                      rows: Schema.Array(
                                        Schema.Array(
                                          Schema.StructWithRest(
                                            Schema.Struct({
                                              fieldId: Schema.String,
                                              value: Schema.String,
                                            }),
                                            [Schema.Record(Schema.String, Schema.Unknown)],
                                          ).check(
                                            Schema.makeFilter((input) =>
                                              Object.keys(input).every((key) =>
                                                ['fieldId', 'value'].includes(key),
                                              ),
                                            ),
                                          ),
                                        ),
                                      ),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['type', 'rows'].includes(key),
                                      ),
                                    ),
                                  ),
                                  Schema.Null,
                                ]),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'name',
                                  'externalId',
                                  'fields',
                                  'status',
                                  'trigger',
                                  'data',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ),
                      ),
                      status: Schema.Literals(['PUBLISHED', 'ARCHIVED']),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'name',
                          'type',
                          'summary',
                          'description',
                          'tags',
                          'blogUrl',
                          'metadata',
                          'author',
                          'categories',
                          'pieces',
                          'flows',
                          'tables',
                          'status',
                        ].includes(key),
                      ),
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ versionId: Schema.optionalKey(Schema.String) })),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          flowVersionId: Schema.String,
          stepName: Schema.String,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flowId: Schema.String,
          flowVersionId: Schema.String,
          stepName: Schema.String,
          projectId: Schema.String,
          type: Schema.Literals(['INPUT', 'OUTPUT']),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      data: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            id: Schema.String,
                            created: Schema.String,
                            updated: Schema.String,
                            projectId: Schema.String,
                            flowId: Schema.String,
                            parentRunId: Schema.optionalKey(Schema.String),
                            failParentOnFailure: Schema.Boolean,
                            triggeredBy: Schema.optionalKey(Schema.String),
                            tags: Schema.optionalKey(Schema.Array(Schema.String)),
                            flowVersionId: Schema.String,
                            flowVersion: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({ displayName: Schema.optionalKey(Schema.String) }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) => ['displayName'].includes(key)),
                                ),
                              ),
                            ),
                            logsFileId: Schema.optionalKey(
                              Schema.Union([Schema.String, Schema.Null]),
                            ),
                            status: Schema.Literals([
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
                            startTime: Schema.optionalKey(
                              Schema.Union([Schema.String, Schema.Null]),
                            ),
                            finishTime: Schema.optionalKey(
                              Schema.Union([Schema.String, Schema.Null]),
                            ),
                            environment: Schema.Literals(['PRODUCTION', 'TESTING']),
                            failedStep: Schema.optionalKey(
                              Schema.StructWithRest(
                                Schema.Struct({ name: Schema.String, displayName: Schema.String }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['name', 'displayName'].includes(key),
                                  ),
                                ),
                              ),
                            ),
                            stepNameToTest: Schema.optionalKey(Schema.String),
                            archivedAt: Schema.optionalKey(
                              Schema.Union([Schema.String, Schema.Null]),
                            ),
                            stepsCount: Schema.optionalKey(Schema.Number),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'id',
                                'created',
                                'updated',
                                'projectId',
                                'flowId',
                                'parentRunId',
                                'failParentOnFailure',
                                'triggeredBy',
                                'tags',
                                'flowVersionId',
                                'flowVersion',
                                'logsFileId',
                                'status',
                                'startTime',
                                'finishTime',
                                'environment',
                                'failedStep',
                                'stepNameToTest',
                                'archivedAt',
                                'stepsCount',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          flowId: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/))),
              ),
            ),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Literals([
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
          ),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          createdAfter: Schema.optionalKey(Schema.String),
          createdBefore: Schema.optionalKey(Schema.String),
          projectId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
          failedStepName: Schema.optionalKey(Schema.String),
          flowRunIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/))),
              ),
            ),
          ),
          includeArchived: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      data: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            status: Schema.Literals([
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
                            count: Schema.Number,
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['status', 'count'].includes(key)),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['data'].includes(key)),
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
          createdAfter: Schema.optionalKey(Schema.String),
          createdBefore: Schema.optionalKey(Schema.String),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(FlowRunSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
          flowRunIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/))),
          ),
          excludeFlowRunIds: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/))),
          ),
          status: Schema.optionalKey(
            Schema.Array(Schema.Union([Schema.Literal('PAUSED'), Schema.Literal('QUEUED')])),
          ),
          flowId: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/))),
          ),
          createdAfter: Schema.optionalKey(Schema.String),
          createdBefore: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      data: Schema.Array(AppConnectionSchema),
                      next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          projectId: Schema.String,
          scope: Schema.optionalKey(Schema.Literals(['PROJECT', 'PLATFORM'])),
          pieceName: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          displayName: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['ACTIVE', 'MISSING', 'ERROR']))),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            externalId: Schema.String,
            displayName: Schema.String,
            pieceName: Schema.String,
            projectId: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('SECRET_TEXT'),
            value: Schema.Struct({
              type: Schema.Literal('SECRET_TEXT'),
              secret_text: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          }).annotate({ description: 'Secret Text' }),
          Schema.Struct({
            externalId: Schema.String,
            displayName: Schema.String,
            pieceName: Schema.String,
            projectId: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('OAUTH2'),
            value: Schema.Struct({
              client_id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code_challenge: Schema.optionalKey(Schema.String),
              scope: Schema.String,
              authorization_method: Schema.optionalKey(Schema.Literals(['HEADER', 'BODY'])),
              client_secret: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              grant_type: Schema.optionalKey(
                Schema.Literals(['authorization_code', 'client_credentials']),
              ),
              props: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              redirect_url: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              type: Schema.Literal('OAUTH2'),
            }),
          }).annotate({ description: 'OAuth2' }),
          Schema.Struct({
            externalId: Schema.String,
            displayName: Schema.String,
            pieceName: Schema.String,
            projectId: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('CLOUD_OAUTH2'),
            value: Schema.Struct({
              client_id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code_challenge: Schema.optionalKey(Schema.String),
              scope: Schema.String,
              authorization_method: Schema.optionalKey(Schema.Literals(['HEADER', 'BODY'])),
              props: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              type: Schema.Literal('CLOUD_OAUTH2'),
            }),
          }).annotate({ description: 'Cloud OAuth2' }),
          Schema.Struct({
            externalId: Schema.String,
            displayName: Schema.String,
            pieceName: Schema.String,
            projectId: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('PLATFORM_OAUTH2'),
            value: Schema.Struct({
              client_id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code_challenge: Schema.optionalKey(Schema.String),
              scope: Schema.String,
              authorization_method: Schema.optionalKey(Schema.Literals(['HEADER', 'BODY'])),
              props: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              type: Schema.Literal('PLATFORM_OAUTH2'),
              redirect_url: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          }).annotate({ description: 'Platform OAuth2' }),
          Schema.Struct({
            externalId: Schema.String,
            displayName: Schema.String,
            pieceName: Schema.String,
            projectId: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('BASIC_AUTH'),
            value: Schema.Struct({
              username: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              password: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              type: Schema.Literal('BASIC_AUTH'),
            }),
          }).annotate({ description: 'Basic Auth' }),
          Schema.Struct({
            externalId: Schema.String,
            displayName: Schema.String,
            pieceName: Schema.String,
            projectId: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('CUSTOM_AUTH'),
            value: Schema.Struct({
              type: Schema.Literal('CUSTOM_AUTH'),
              props: Schema.Record(Schema.String, Schema.Unknown),
            }),
          }).annotate({ description: 'Custom Auth' }),
          Schema.Struct({
            externalId: Schema.String,
            displayName: Schema.String,
            pieceName: Schema.String,
            projectId: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('NO_AUTH'),
            value: Schema.Struct({ type: Schema.Literal('NO_AUTH') }),
          }).annotate({ description: 'No Auth' }),
          Schema.Struct({
            externalId: Schema.String,
            displayName: Schema.String,
            pieceName: Schema.String,
            projectId: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('PLACEHOLDER'),
          }).annotate({ description: 'Placeholder' }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AppConnectionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      data: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            firstName: Schema.String,
                            lastName: Schema.String,
                            email: Schema.String,
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['firstName', 'lastName', 'email'].includes(key),
                            ),
                          ),
                        ),
                      ),
                      next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sourceAppConnectionId: Schema.String,
          targetAppConnectionId: Schema.String,
          projectId: Schema.String,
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      authorizationUrl: Schema.String,
                      codeVerifier: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['authorizationUrl', 'codeVerifier'].includes(key),
                      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pieceName: Schema.String,
          pieceVersion: Schema.optionalKey(Schema.String),
          projectId: Schema.optionalKey(Schema.String),
          clientId: Schema.String,
          redirectUrl: Schema.String,
          props: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      data: Schema.Array(VariableSchema),
                      next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          name: Schema.optionalKey(Schema.String),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VariableSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          name: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9_]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          value: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(VariableSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          value: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
          ),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      federatedAuthProviders: Schema.optionalKey(
                        Schema.Union([
                          Schema.StructWithRest(
                            Schema.Struct({
                              saml: Schema.optionalKey(
                                Schema.Union([
                                  Schema.StructWithRest(Schema.Struct({}), [
                                    Schema.Record(Schema.String, Schema.Unknown),
                                  ]).check(
                                    Schema.makeFilter((input) => Object.keys(input).length === 0),
                                  ),
                                  Schema.Null,
                                ]),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['saml'].includes(key)),
                            ),
                          ),
                          Schema.Null,
                        ]),
                      ),
                      plan: Schema.StructWithRest(
                        Schema.Struct({
                          plan: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                          includedAiCredits: Schema.Number,
                          lastFreeAiCreditsRenewalDate: Schema.optionalKey(
                            Schema.Union([Schema.String, Schema.Null]),
                          ),
                          tablesEnabled: Schema.Boolean,
                          eventStreamingEnabled: Schema.Boolean,
                          aiCreditsAutoTopUpState: Schema.Literals(['enabled', 'disabled']),
                          aiCreditsAutoTopUpThreshold: Schema.optionalKey(
                            Schema.Union([Schema.Number, Schema.Null]),
                          ),
                          aiCreditsAutoTopUpCreditsToAdd: Schema.optionalKey(
                            Schema.Union([Schema.Number, Schema.Null]),
                          ),
                          maxAutoTopUpCreditsMonthly: Schema.optionalKey(
                            Schema.Union([Schema.Number, Schema.Null]),
                          ),
                          environmentsEnabled: Schema.Boolean,
                          analyticsEnabled: Schema.Boolean,
                          showPoweredBy: Schema.Boolean,
                          auditLogEnabled: Schema.Boolean,
                          embeddingEnabled: Schema.Boolean,
                          agentsEnabled: Schema.Boolean,
                          aiProvidersEnabled: Schema.Boolean,
                          chatEnabled: Schema.Boolean,
                          managePiecesEnabled: Schema.Boolean,
                          manageTemplatesEnabled: Schema.Boolean,
                          customAppearanceEnabled: Schema.Boolean,
                          teamProjectsLimit: Schema.Literals(['NONE', 'ONE', 'UNLIMITED']),
                          projectRolesEnabled: Schema.Boolean,
                          globalConnectionsEnabled: Schema.Boolean,
                          customRolesEnabled: Schema.Boolean,
                          apiKeysEnabled: Schema.Boolean,
                          ssoEnabled: Schema.Boolean,
                          secretManagersEnabled: Schema.Boolean,
                          scimEnabled: Schema.Boolean,
                          licenseKey: Schema.optionalKey(
                            Schema.Union([Schema.String, Schema.Null]),
                          ),
                          licenseExpiresAt: Schema.optionalKey(
                            Schema.Union([Schema.String, Schema.Null]),
                          ),
                          stripeCustomerId: Schema.optionalKey(
                            Schema.Union([Schema.String, Schema.Null]),
                          ),
                          stripeSubscriptionId: Schema.optionalKey(
                            Schema.Union([Schema.String, Schema.Null]),
                          ),
                          stripeSubscriptionStatus: Schema.optionalKey(
                            Schema.Union([Schema.String, Schema.Null]),
                          ),
                          stripeSubscriptionStartDate: Schema.optionalKey(
                            Schema.Union([Schema.Number, Schema.Null]),
                          ),
                          stripeSubscriptionEndDate: Schema.optionalKey(
                            Schema.Union([Schema.Number, Schema.Null]),
                          ),
                          stripeSubscriptionCancelDate: Schema.optionalKey(
                            Schema.Union([Schema.Number, Schema.Null]),
                          ),
                          projectsLimit: Schema.optionalKey(
                            Schema.Union([Schema.Number, Schema.Null]),
                          ),
                          activeFlowsLimit: Schema.optionalKey(
                            Schema.Union([Schema.Number, Schema.Null]),
                          ),
                          dedicatedWorkers: Schema.optionalKey(
                            Schema.Union([
                              Schema.StructWithRest(
                                Schema.Struct({ trustedEnvironment: Schema.Boolean }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['trustedEnvironment'].includes(key),
                                  ),
                                ),
                              ),
                              Schema.Null,
                            ]),
                          ),
                          canary: Schema.Boolean,
                          customDomainsEnabled: Schema.Boolean,
                          workerGroupId: Schema.optionalKey(
                            Schema.Union([Schema.String, Schema.Null]),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'plan',
                              'includedAiCredits',
                              'lastFreeAiCreditsRenewalDate',
                              'tablesEnabled',
                              'eventStreamingEnabled',
                              'aiCreditsAutoTopUpState',
                              'aiCreditsAutoTopUpThreshold',
                              'aiCreditsAutoTopUpCreditsToAdd',
                              'maxAutoTopUpCreditsMonthly',
                              'environmentsEnabled',
                              'analyticsEnabled',
                              'showPoweredBy',
                              'auditLogEnabled',
                              'embeddingEnabled',
                              'agentsEnabled',
                              'aiProvidersEnabled',
                              'chatEnabled',
                              'managePiecesEnabled',
                              'manageTemplatesEnabled',
                              'customAppearanceEnabled',
                              'teamProjectsLimit',
                              'projectRolesEnabled',
                              'globalConnectionsEnabled',
                              'customRolesEnabled',
                              'apiKeysEnabled',
                              'ssoEnabled',
                              'secretManagersEnabled',
                              'scimEnabled',
                              'licenseKey',
                              'licenseExpiresAt',
                              'stripeCustomerId',
                              'stripeSubscriptionId',
                              'stripeSubscriptionStatus',
                              'stripeSubscriptionStartDate',
                              'stripeSubscriptionEndDate',
                              'stripeSubscriptionCancelDate',
                              'projectsLimit',
                              'activeFlowsLimit',
                              'dedicatedWorkers',
                              'canary',
                              'customDomainsEnabled',
                              'workerGroupId',
                            ].includes(key),
                          ),
                        ),
                      ),
                      usage: Schema.optionalKey(
                        Schema.StructWithRest(
                          Schema.Struct({
                            totalAiCreditsUsed: Schema.Number,
                            totalAiCreditsUsedThisMonth: Schema.Number,
                            aiCreditsRemaining: Schema.Number,
                            aiCreditsLimit: Schema.Number,
                            activeFlows: Schema.Number,
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'totalAiCreditsUsed',
                                'totalAiCreditsUsedThisMonth',
                                'aiCreditsRemaining',
                                'aiCreditsLimit',
                                'activeFlows',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      id: Schema.String,
                      created: Schema.String,
                      updated: Schema.String,
                      ownerId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
                      name: Schema.String,
                      primaryColor: Schema.String,
                      logoIconUrl: Schema.String,
                      fullLogoUrl: Schema.String,
                      favIconUrl: Schema.String,
                      filteredPieceNames: Schema.Array(Schema.String),
                      filteredPieceBehavior: Schema.Literals(['ALLOWED', 'BLOCKED']),
                      cloudAuthEnabled: Schema.Boolean,
                      googleAuthEnabled: Schema.Boolean,
                      enforceAllowedAuthDomains: Schema.Boolean,
                      allowedAuthDomains: Schema.Array(Schema.String),
                      allowedEmbedOrigins: Schema.Array(Schema.String),
                      ssoDomain: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      ssoDomainVerification: Schema.optionalKey(
                        Schema.Union([
                          Schema.StructWithRest(
                            Schema.Struct({
                              status: Schema.Literals(['PENDING_VERIFICATION', 'VERIFIED']),
                              record: Schema.StructWithRest(
                                Schema.Struct({
                                  type: Schema.Literal('TXT'),
                                  name: Schema.String,
                                  value: Schema.String,
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['type', 'name', 'value'].includes(key),
                                  ),
                                ),
                              ),
                              createdAt: Schema.String,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['status', 'record', 'createdAt'].includes(key),
                              ),
                            ),
                          ),
                          Schema.Null,
                        ]),
                      ),
                      emailAuthEnabled: Schema.Boolean,
                      pinnedPieces: Schema.Array(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'federatedAuthProviders',
                          'plan',
                          'usage',
                          'id',
                          'created',
                          'updated',
                          'ownerId',
                          'name',
                          'primaryColor',
                          'logoIconUrl',
                          'fullLogoUrl',
                          'favIconUrl',
                          'filteredPieceNames',
                          'filteredPieceBehavior',
                          'cloudAuthEnabled',
                          'googleAuthEnabled',
                          'enforceAllowedAuthDomains',
                          'allowedAuthDomains',
                          'allowedEmbedOrigins',
                          'ssoDomain',
                          'ssoDomainVerification',
                          'emailAuthEnabled',
                          'pinnedPieces',
                        ].includes(key),
                      ),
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ disabledTools: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ disabledTools: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authRequestId: Schema.String,
          projectId: Schema.optionalKey(Schema.String),
        }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.Literal('MCP'),
          toolName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          serverUrl: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
          protocol: Schema.Literals(['sse', 'streamable-http', 'http']),
          auth: Schema.Union([
            Schema.Struct({ type: Schema.Literal('none') }),
            Schema.Struct({ type: Schema.Literal('access_token'), accessToken: Schema.String }),
            Schema.Struct({
              type: Schema.Literal('api_key'),
              apiKey: Schema.String,
              apiKeyHeader: Schema.String,
            }),
            Schema.Struct({
              type: Schema.Literal('headers'),
              headers: Schema.Record(Schema.String, Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      data: Schema.Array(UserSchema),
                      next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          externalId: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.String,
                      email: Schema.String,
                      firstName: Schema.String,
                      status: Schema.Literals(['ACTIVE', 'INACTIVE']),
                      externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      platformId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      platformRole: Schema.Literals(['ADMIN', 'MEMBER', 'OPERATOR']),
                      lastName: Schema.String,
                      created: Schema.String,
                      updated: Schema.String,
                      lastActiveDate: Schema.optionalKey(
                        Schema.Union([Schema.String, Schema.Null]),
                      ),
                      imageUrl: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      badges: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({ name: Schema.String, created: Schema.String }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['name', 'created'].includes(key)),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'id',
                          'email',
                          'firstName',
                          'status',
                          'externalId',
                          'platformId',
                          'platformRole',
                          'lastName',
                          'created',
                          'updated',
                          'lastActiveDate',
                          'imageUrl',
                          'badges',
                        ].includes(key),
                      ),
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(UserSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.Literals(['ACTIVE', 'INACTIVE'])),
          platformRole: Schema.optionalKey(Schema.Literals(['ADMIN', 'MEMBER', 'OPERATOR'])),
          externalId: Schema.optionalKey(Schema.String),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      data: Schema.Array(UserInvitationSchema),
                      next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          type: Schema.Literals(['PLATFORM', 'PROJECT']),
          projectId: Schema.optionalKey(
            Schema.Union([
              Schema.String,
              Schema.Unknown.pipe(
                Schema.decodeTo(
                  Schema.Unknown,
                  SchemaTransformation.transform<unknown, unknown>({
                    decode: (input) => (input === 'null' ? null : input),
                    encode: (output) => output,
                  }),
                ),
                Schema.decodeTo(Schema.Null),
              ),
            ]),
          ),
          status: Schema.optionalKey(Schema.Literals(['PENDING', 'ACCEPTED'])),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.String,
                      created: Schema.String,
                      updated: Schema.String,
                      email: Schema.String,
                      status: Schema.Literals(['PENDING', 'ACCEPTED']),
                      type: Schema.Literals(['PLATFORM', 'PROJECT']),
                      platformId: Schema.String,
                      platformRole: Schema.optionalKey(
                        Schema.Union([
                          Schema.Literals(['ADMIN', 'MEMBER', 'OPERATOR']),
                          Schema.Null,
                        ]),
                      ),
                      projectId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      projectRoleId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      projectRole: Schema.optionalKey(
                        Schema.Union([
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.String,
                              created: Schema.String,
                              updated: Schema.String,
                              name: Schema.String,
                              permissions: Schema.Array(Schema.String),
                              platformId: Schema.optionalKey(
                                Schema.Union([Schema.String, Schema.Null]),
                              ),
                              type: Schema.String,
                              userCount: Schema.optionalKey(Schema.Number),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'id',
                                  'created',
                                  'updated',
                                  'name',
                                  'permissions',
                                  'platformId',
                                  'type',
                                  'userCount',
                                ].includes(key),
                              ),
                            ),
                          ),
                          Schema.Null,
                        ]),
                      ),
                      link: Schema.optionalKey(Schema.String),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'id',
                          'created',
                          'updated',
                          'email',
                          'status',
                          'type',
                          'platformId',
                          'platformRole',
                          'projectId',
                          'projectRoleId',
                          'projectRole',
                          'link',
                        ].includes(key),
                      ),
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
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            type: Schema.Literal('PROJECT'),
            email: Schema.String,
            projectId: Schema.String,
            projectRole: Schema.String,
          }),
          Schema.Struct({
            type: Schema.Literal('PLATFORM'),
            email: Schema.String,
            platformRole: Schema.Literals(['ADMIN', 'MEMBER', 'OPERATOR']),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      queues: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            name: Schema.String,
                            waiting: Schema.Number,
                            active: Schema.Number,
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['name', 'waiting', 'active'].includes(key),
                            ),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['queues'].includes(key)),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.String,
                      created: Schema.String,
                      updated: Schema.String,
                      name: Schema.String,
                      folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      projectId: Schema.String,
                      externalId: Schema.String,
                      status: Schema.optionalKey(
                        Schema.Union([Schema.Literals(['ENABLED', 'DISABLED']), Schema.Null]),
                      ),
                      trigger: Schema.optionalKey(
                        Schema.Union([
                          Schema.Literals(['ON_NEW_RECORD', 'ON_UPDATE_RECORD']),
                          Schema.Null,
                        ]),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'id',
                          'created',
                          'updated',
                          'name',
                          'folderId',
                          'projectId',
                          'externalId',
                          'status',
                          'trigger',
                        ].includes(key),
                      ),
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          trigger: Schema.optionalKey(Schema.Literals(['ON_NEW_RECORD', 'ON_UPDATE_RECORD'])),
          status: Schema.optionalKey(Schema.Literals(['ENABLED', 'DISABLED'])),
          folderId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      data: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            id: Schema.String,
                            created: Schema.String,
                            updated: Schema.String,
                            name: Schema.String,
                            folderId: Schema.optionalKey(
                              Schema.Union([Schema.String, Schema.Null]),
                            ),
                            projectId: Schema.String,
                            externalId: Schema.String,
                            status: Schema.optionalKey(
                              Schema.Union([Schema.Literals(['ENABLED', 'DISABLED']), Schema.Null]),
                            ),
                            trigger: Schema.optionalKey(
                              Schema.Union([
                                Schema.Literals(['ON_NEW_RECORD', 'ON_UPDATE_RECORD']),
                                Schema.Null,
                              ]),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'id',
                                'created',
                                'updated',
                                'name',
                                'folderId',
                                'projectId',
                                'externalId',
                                'status',
                                'trigger',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          externalIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          folderId: Schema.optionalKey(Schema.String),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      name: Schema.String,
                      type: Schema.Literals(['OFFICIAL', 'SHARED', 'CUSTOM']),
                      summary: Schema.String,
                      description: Schema.String,
                      tags: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            title: Schema.String,
                            color: Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/)),
                            icon: Schema.optionalKey(Schema.String),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['title', 'color', 'icon'].includes(key),
                            ),
                          ),
                        ),
                      ),
                      blogUrl: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      metadata: Schema.optionalKey(
                        Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
                      ),
                      author: Schema.String,
                      categories: Schema.Array(Schema.String),
                      pieces: Schema.Array(Schema.String),
                      flows: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              displayName: Schema.String,
                              trigger: Schema.Union([
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    name: Schema.String.check(
                                      Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                                    ),
                                    valid: Schema.Boolean,
                                    displayName: Schema.String,
                                    nextAction: Schema.optionalKey(Schema.Unknown),
                                    lastUpdatedDate: Schema.String,
                                    type: Schema.Literal('PIECE_TRIGGER'),
                                    settings: Schema.StructWithRest(
                                      Schema.Struct({
                                        sampleData: Schema.optionalKey(
                                          Schema.StructWithRest(
                                            Schema.Struct({
                                              sampleDataFileId: Schema.optionalKey(Schema.String),
                                              sampleDataInputFileId: Schema.optionalKey(
                                                Schema.String,
                                              ),
                                              lastTestDate: Schema.optionalKey(Schema.String),
                                            }),
                                            [Schema.Record(Schema.String, Schema.Unknown)],
                                          ).check(
                                            Schema.makeFilter((input) =>
                                              Object.keys(input).every((key) =>
                                                [
                                                  'sampleDataFileId',
                                                  'sampleDataInputFileId',
                                                  'lastTestDate',
                                                ].includes(key),
                                              ),
                                            ),
                                          ),
                                        ),
                                        propertySettings: Schema.Record(
                                          Schema.String,
                                          Schema.StructWithRest(
                                            Schema.Struct({
                                              type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                                              schema: Schema.optionalKey(Schema.Unknown),
                                            }),
                                            [Schema.Record(Schema.String, Schema.Unknown)],
                                          ).check(
                                            Schema.makeFilter((input) =>
                                              Object.keys(input).every((key) =>
                                                ['type', 'schema'].includes(key),
                                              ),
                                            ),
                                          ),
                                        ),
                                        customLogoUrl: Schema.optionalKey(Schema.String),
                                        pieceName: Schema.String,
                                        pieceVersion: Schema.String.check(
                                          Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                                        ),
                                        triggerName: Schema.optionalKey(Schema.String),
                                        input: Schema.Record(Schema.String, Schema.Unknown),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          [
                                            'sampleData',
                                            'propertySettings',
                                            'customLogoUrl',
                                            'pieceName',
                                            'pieceVersion',
                                            'triggerName',
                                            'input',
                                          ].includes(key),
                                        ),
                                      ),
                                    ),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      [
                                        'name',
                                        'valid',
                                        'displayName',
                                        'nextAction',
                                        'lastUpdatedDate',
                                        'type',
                                        'settings',
                                      ].includes(key),
                                    ),
                                  ),
                                ),
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    name: Schema.String.check(
                                      Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/),
                                    ),
                                    valid: Schema.Boolean,
                                    displayName: Schema.String,
                                    nextAction: Schema.optionalKey(Schema.Unknown),
                                    lastUpdatedDate: Schema.String,
                                    type: Schema.Literal('EMPTY'),
                                    settings: Schema.Unknown,
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      [
                                        'name',
                                        'valid',
                                        'displayName',
                                        'nextAction',
                                        'lastUpdatedDate',
                                        'type',
                                        'settings',
                                      ].includes(key),
                                    ),
                                  ),
                                ),
                              ]),
                              valid: Schema.Boolean,
                              schemaVersion: Schema.optionalKey(
                                Schema.Union([Schema.String, Schema.Null]),
                              ),
                              description: Schema.optionalKey(Schema.String),
                              notes: Schema.optionalKey(
                                Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      id: Schema.String,
                                      content: Schema.String,
                                      ownerId: Schema.optionalKey(
                                        Schema.Union([Schema.String, Schema.Null]),
                                      ),
                                      color: Schema.Literals([
                                        'orange',
                                        'red',
                                        'green',
                                        'blue',
                                        'purple',
                                        'yellow',
                                      ]),
                                      position: Schema.StructWithRest(
                                        Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['x', 'y'].includes(key),
                                          ),
                                        ),
                                      ),
                                      size: Schema.StructWithRest(
                                        Schema.Struct({
                                          width: Schema.Number,
                                          height: Schema.Number,
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      ).check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['width', 'height'].includes(key),
                                          ),
                                        ),
                                      ),
                                      createdAt: Schema.String,
                                      updatedAt: Schema.String,
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        [
                                          'id',
                                          'content',
                                          'ownerId',
                                          'color',
                                          'position',
                                          'size',
                                          'createdAt',
                                          'updatedAt',
                                        ].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'displayName',
                                  'trigger',
                                  'valid',
                                  'schemaVersion',
                                  'description',
                                  'notes',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ),
                      ),
                      tables: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              name: Schema.String,
                              externalId: Schema.String,
                              fields: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    name: Schema.String,
                                    type: Schema.String,
                                    data: Schema.optionalKey(
                                      Schema.Union([
                                        Schema.StructWithRest(
                                          Schema.Struct({
                                            options: Schema.Array(
                                              Schema.StructWithRest(
                                                Schema.Struct({ value: Schema.String }),
                                                [Schema.Record(Schema.String, Schema.Unknown)],
                                              ).check(
                                                Schema.makeFilter((input) =>
                                                  Object.keys(input).every((key) =>
                                                    ['value'].includes(key),
                                                  ),
                                                ),
                                              ),
                                            ),
                                          }),
                                          [Schema.Record(Schema.String, Schema.Unknown)],
                                        ).check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['options'].includes(key),
                                            ),
                                          ),
                                        ),
                                        Schema.Null,
                                      ]),
                                    ),
                                    externalId: Schema.String,
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['name', 'type', 'data', 'externalId'].includes(key),
                                    ),
                                  ),
                                ),
                              ),
                              status: Schema.optionalKey(
                                Schema.Union([Schema.String, Schema.Null]),
                              ),
                              trigger: Schema.optionalKey(
                                Schema.Union([Schema.String, Schema.Null]),
                              ),
                              data: Schema.optionalKey(
                                Schema.Union([
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      type: Schema.Literal('CSV'),
                                      rows: Schema.Array(
                                        Schema.Array(
                                          Schema.StructWithRest(
                                            Schema.Struct({
                                              fieldId: Schema.String,
                                              value: Schema.String,
                                            }),
                                            [Schema.Record(Schema.String, Schema.Unknown)],
                                          ).check(
                                            Schema.makeFilter((input) =>
                                              Object.keys(input).every((key) =>
                                                ['fieldId', 'value'].includes(key),
                                              ),
                                            ),
                                          ),
                                        ),
                                      ),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['type', 'rows'].includes(key),
                                      ),
                                    ),
                                  ),
                                  Schema.Null,
                                ]),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'name',
                                  'externalId',
                                  'fields',
                                  'status',
                                  'trigger',
                                  'data',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ),
                      ),
                      status: Schema.Literals(['PUBLISHED', 'ARCHIVED']),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'name',
                          'type',
                          'summary',
                          'description',
                          'tags',
                          'blogUrl',
                          'metadata',
                          'author',
                          'categories',
                          'pieces',
                          'flows',
                          'tables',
                          'status',
                        ].includes(key),
                      ),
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Number)) },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectId: Schema.String, folderId: Schema.optionalKey(Schema.String) }),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      fields: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({ id: Schema.String, name: Schema.String }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['id', 'name'].includes(key)),
                          ),
                        ),
                      ),
                      rows: Schema.Array(Schema.Record(Schema.String, Schema.String)),
                      name: Schema.String,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['fields', 'rows', 'name'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          events: Schema.Array(
            Schema.Literals(['RECORD_CREATED', 'RECORD_UPDATED', 'RECORD_DELETED']),
          ),
          webhookUrl: Schema.String,
          flowId: Schema.String,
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
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, webhookId: Schema.String })),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.String,
                      created: Schema.String,
                      updated: Schema.String,
                      tableId: Schema.String,
                      projectId: Schema.String,
                      cells: Schema.Record(
                        Schema.String,
                        Schema.StructWithRest(
                          Schema.Struct({
                            updated: Schema.String,
                            created: Schema.String,
                            value: Schema.Unknown,
                            fieldName: Schema.String,
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['updated', 'created', 'value', 'fieldName'].includes(key),
                            ),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['id', 'created', 'updated', 'tableId', 'projectId', 'cells'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cells: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                fieldId: Schema.String,
                value: Schema.Union([Schema.String, Schema.Null]),
              }),
            ),
          ),
          tableId: Schema.String,
          agentUpdate: Schema.optionalKey(Schema.Boolean),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      data: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            id: Schema.String,
                            created: Schema.String,
                            updated: Schema.String,
                            tableId: Schema.String,
                            projectId: Schema.String,
                            cells: Schema.Record(
                              Schema.String,
                              Schema.StructWithRest(
                                Schema.Struct({
                                  updated: Schema.String,
                                  created: Schema.String,
                                  value: Schema.Unknown,
                                  fieldName: Schema.String,
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['updated', 'created', 'value', 'fieldName'].includes(key),
                                  ),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'id',
                                'created',
                                'updated',
                                'tableId',
                                'projectId',
                                'cells',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tableId: Schema.String,
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          filters: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.Union([
                    Schema.Struct({
                      fieldId: Schema.String,
                      operator: Schema.Literal('eq'),
                      value: Schema.String,
                    }),
                    Schema.Struct({
                      fieldId: Schema.String,
                      operator: Schema.Literal('neq'),
                      value: Schema.String,
                    }),
                    Schema.Struct({
                      fieldId: Schema.String,
                      operator: Schema.Literal('gt'),
                      value: Schema.String,
                    }),
                    Schema.Struct({
                      fieldId: Schema.String,
                      operator: Schema.Literal('gte'),
                      value: Schema.String,
                    }),
                    Schema.Struct({
                      fieldId: Schema.String,
                      operator: Schema.Literal('lt'),
                      value: Schema.String,
                    }),
                    Schema.Struct({
                      fieldId: Schema.String,
                      operator: Schema.Literal('lte'),
                      value: Schema.String,
                    }),
                    Schema.Struct({
                      fieldId: Schema.String,
                      operator: Schema.Literal('co'),
                      value: Schema.String,
                    }),
                    Schema.Struct({ fieldId: Schema.String, operator: Schema.Literal('exists') }),
                    Schema.Struct({
                      fieldId: Schema.String,
                      operator: Schema.Literal('not_exists'),
                    }),
                  ]),
                ),
              ),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        id: Schema.String,
                        created: Schema.String,
                        updated: Schema.String,
                        tableId: Schema.String,
                        projectId: Schema.String,
                        cells: Schema.Record(
                          Schema.String,
                          Schema.StructWithRest(
                            Schema.Struct({
                              updated: Schema.String,
                              created: Schema.String,
                              value: Schema.Unknown,
                              fieldName: Schema.String,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['updated', 'created', 'value', 'fieldName'].includes(key),
                              ),
                            ),
                          ),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['id', 'created', 'updated', 'tableId', 'projectId', 'cells'].includes(
                            key,
                          ),
                        ),
                      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ tableId: Schema.String, ids: Schema.Array(Schema.String) }),
      ),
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
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({ id: Schema.String }), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['id'].includes(key)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ fileId: Schema.String, displayName: Schema.String }),
      ),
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
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.Struct({
            filename: Schema.String,
            data: Schema.Unknown,
            type: Schema.Literal('file'),
            mimetype: Schema.optionalKey(Schema.String),
          }),
          displayName: Schema.String,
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ projectId: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chunks: Schema.Array(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String),
              content: Schema.optionalKey(Schema.String),
              embedding: Schema.optionalKey(
                Schema.Array(Schema.Number).check(Schema.isBetweenLength(768, 768)),
              ),
              chunkIndex: Schema.optionalKey(Schema.Number),
              metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ embedded: Schema.optionalKey(Schema.Literals(['true', 'false'])) }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          knowledgeBaseFileIds: Schema.Array(Schema.String),
          queryEmbedding: Schema.Array(Schema.Number).check(Schema.isBetweenLength(768, 768)),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(5))),
          similarityThreshold: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1)),
          ),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          summary: Schema.optionalKey(Schema.String),
          description: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                title: Schema.String,
                color: Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/)),
                icon: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          blogUrl: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(
            Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
          ),
          status: Schema.optionalKey(Schema.Literals(['PUBLISHED', 'ARCHIVED'])),
          categories: Schema.optionalKey(Schema.Array(Schema.String)),
          flows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                displayName: Schema.String,
                trigger: Schema.Union([
                  Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    nextAction: Schema.optionalKey(Schema.Unknown),
                    lastUpdatedDate: Schema.String,
                    type: Schema.Literal('PIECE_TRIGGER'),
                    settings: Schema.Struct({
                      sampleData: Schema.optionalKey(
                        Schema.Struct({
                          sampleDataFileId: Schema.optionalKey(Schema.String),
                          sampleDataInputFileId: Schema.optionalKey(Schema.String),
                          lastTestDate: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      propertySettings: Schema.Record(
                        Schema.String,
                        Schema.Struct({
                          type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                          schema: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                      customLogoUrl: Schema.optionalKey(Schema.String),
                      pieceName: Schema.String,
                      pieceVersion: Schema.String.check(
                        Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                      ),
                      triggerName: Schema.optionalKey(Schema.String),
                      input: Schema.Record(Schema.String, Schema.Unknown),
                    }),
                  }),
                  Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    nextAction: Schema.optionalKey(Schema.Unknown),
                    lastUpdatedDate: Schema.String,
                    type: Schema.Literal('EMPTY'),
                    settings: Schema.Unknown,
                  }),
                ]),
                valid: Schema.Boolean,
                schemaVersion: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                description: Schema.optionalKey(Schema.String),
                notes: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.String,
                      content: Schema.String,
                      ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      color: Schema.Literals([
                        'orange',
                        'red',
                        'green',
                        'blue',
                        'purple',
                        'yellow',
                      ]),
                      position: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                      size: Schema.Struct({ width: Schema.Number, height: Schema.Number }),
                      createdAt: Schema.String,
                      updatedAt: Schema.String,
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals(['OFFICIAL', 'SHARED', 'CUSTOM'])),
          pieces: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          search: Schema.optionalKey(Schema.String),
          category: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String,
          summary: Schema.String,
          description: Schema.String,
          tags: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                title: Schema.String,
                color: Schema.String.check(Schema.isPattern(/^#[0-9A-Fa-f]{6}$/)),
                icon: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          blogUrl: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(
            Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
          ),
          author: Schema.String,
          categories: Schema.Array(Schema.String),
          type: Schema.Literals(['OFFICIAL', 'SHARED', 'CUSTOM']),
          flows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                displayName: Schema.String,
                trigger: Schema.Union([
                  Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    nextAction: Schema.optionalKey(Schema.Unknown),
                    lastUpdatedDate: Schema.String,
                    type: Schema.Literal('PIECE_TRIGGER'),
                    settings: Schema.Struct({
                      sampleData: Schema.optionalKey(
                        Schema.Struct({
                          sampleDataFileId: Schema.optionalKey(Schema.String),
                          sampleDataInputFileId: Schema.optionalKey(Schema.String),
                          lastTestDate: Schema.optionalKey(Schema.String),
                        }),
                      ),
                      propertySettings: Schema.Record(
                        Schema.String,
                        Schema.Struct({
                          type: Schema.Literals(['MANUAL', 'DYNAMIC']),
                          schema: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                      customLogoUrl: Schema.optionalKey(Schema.String),
                      pieceName: Schema.String,
                      pieceVersion: Schema.String.check(
                        Schema.isPattern(/^([~^])?[0-9]+\.[0-9]+\.[0-9]+$/),
                      ),
                      triggerName: Schema.optionalKey(Schema.String),
                      input: Schema.Record(Schema.String, Schema.Unknown),
                    }),
                  }),
                  Schema.Struct({
                    name: Schema.String.check(Schema.isPattern(/^[a-zA-Z_][a-zA-Z0-9_]*$/)),
                    valid: Schema.Boolean,
                    displayName: Schema.String,
                    nextAction: Schema.optionalKey(Schema.Unknown),
                    lastUpdatedDate: Schema.String,
                    type: Schema.Literal('EMPTY'),
                    settings: Schema.Unknown,
                  }),
                ]),
                valid: Schema.Boolean,
                schemaVersion: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                description: Schema.optionalKey(Schema.String),
                notes: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.String,
                      content: Schema.String,
                      ownerId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      color: Schema.Literals([
                        'orange',
                        'red',
                        'green',
                        'blue',
                        'purple',
                        'yellow',
                      ]),
                      position: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
                      size: Schema.Struct({ width: Schema.Number, height: Schema.Number }),
                      createdAt: Schema.String,
                      updatedAt: Schema.String,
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      data: Schema.Array(ProjectSchema),
                      next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          externalId: Schema.optionalKey(Schema.String),
          externalUserId: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          cursor: Schema.optionalKey(Schema.String),
          displayName: Schema.optionalKey(Schema.String),
          types: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['TEAM', 'PERSONAL']))),
            ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayName: Schema.String.check(Schema.isPattern(/^[^.\/]+$/)),
          externalId: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          metadata: Schema.optionalKey(
            Schema.Union([Schema.Record(Schema.String, Schema.Unknown), Schema.Null]),
          ),
          maxConcurrentJobs: Schema.optionalKey(Schema.Union([Schema.Number, Schema.Null])),
          globalConnectionExternalIds: Schema.optionalKey(Schema.Array(Schema.String)),
          alertReceiverEmail: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                Schema.isPattern(
                  /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-\.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9\-]*\.)+[A-Za-z]{2,}$/,
                ),
              ),
              Schema.Null,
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ProjectSchema)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          releasesEnabled: Schema.optionalKey(Schema.Boolean),
          displayName: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^.\/]+$/))),
          externalId: Schema.optionalKey(Schema.String),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          icon: Schema.optionalKey(
            Schema.Struct({
              color: Schema.Literals([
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
          ),
          plan: Schema.optionalKey(
            Schema.Struct({
              pieces: Schema.optionalKey(Schema.Array(Schema.String)),
              piecesFilterType: Schema.optionalKey(Schema.Literals(['NONE', 'ALLOWED'])),
            }),
          ),
          globalConnectionExternalIds: Schema.optionalKey(Schema.Array(Schema.String)),
          maxConcurrentJobs: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThan(0),
                Schema.isLessThanOrEqualTo(9007199254740991),
              ),
              Schema.Null,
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      data: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            id: Schema.String,
                            created: Schema.String,
                            updated: Schema.String,
                            platformId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
                            userId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
                            projectId: Schema.String,
                            projectRoleId: Schema.String.check(
                              Schema.isPattern(/^[0-9a-zA-Z]{21}$/),
                            ),
                            user: UserSchema,
                            projectRole: Schema.StructWithRest(
                              Schema.Struct({
                                id: Schema.String,
                                created: Schema.String,
                                updated: Schema.String,
                                name: Schema.String,
                                permissions: Schema.Array(Schema.String),
                                platformId: Schema.optionalKey(
                                  Schema.Union([Schema.String, Schema.Null]),
                                ),
                                type: Schema.String,
                                userCount: Schema.optionalKey(Schema.Number),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'id',
                                    'created',
                                    'updated',
                                    'name',
                                    'permissions',
                                    'platformId',
                                    'type',
                                    'userCount',
                                  ].includes(key),
                                ),
                              ),
                            ),
                            project: Schema.StructWithRest(
                              Schema.Struct({ id: Schema.String, displayName: Schema.String }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['id', 'displayName'].includes(key),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'id',
                                'created',
                                'updated',
                                'platformId',
                                'userId',
                                'projectId',
                                'projectRoleId',
                                'user',
                                'projectRole',
                                'project',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String,
          projectRoleId: Schema.optionalKey(Schema.String),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(Schema.Struct({}), [
                    Schema.Record(Schema.String, Schema.Unknown),
                  ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            packageType: Schema.Literal('ARCHIVE'),
            scope: Schema.Literal('PLATFORM'),
            pieceName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            pieceVersion: Schema.String.check(Schema.isPattern(/^[0-9]+\.[0-9]+\.[0-9]+$/)),
            pieceArchive: Schema.Struct({
              filename: Schema.String,
              data: Schema.Unknown,
              type: Schema.Literal('file'),
              mimetype: Schema.optionalKey(Schema.String),
            }),
          }).annotate({ description: 'Private Piece' }),
          Schema.Struct({
            packageType: Schema.Literal('REGISTRY'),
            scope: Schema.Literal('PLATFORM'),
            pieceName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            pieceVersion: Schema.String.check(Schema.isPattern(/^[0-9]+\.[0-9]+\.[0-9]+$/)),
          }).annotate({ description: 'NPM Piece' }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(GitRepoSchema)) },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          remoteUrl: Schema.String.check(
            Schema.isPattern(/^git@[A-Za-z0-9.-]+:[A-Za-z0-9._\/-]+(\.git)?$/),
          ),
          branch: Schema.String.check(Schema.isPattern(/^(?!-)[A-Za-z0-9._\/-]{1,255}$/)),
          branchType: Schema.Literals(['PRODUCTION', 'DEVELOPMENT']),
          sshPrivateKey: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          slug: Schema.String.check(Schema.isPattern(/^(?!\.{1,2}$)[A-Za-z0-9._-]{1,128}$/)),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      data: Schema.Array(
                        Schema.Union([
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.String,
                              created: Schema.String,
                              updated: Schema.String,
                              platformId: Schema.String,
                              events: Schema.Array(
                                Schema.Literals([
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
                              url: Schema.String.check(
                                Schema.makeFilter((input) => URL.canParse(input)),
                              ),
                              scope: Schema.Literal('PLATFORM'),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'id',
                                  'created',
                                  'updated',
                                  'platformId',
                                  'events',
                                  'url',
                                  'scope',
                                ].includes(key),
                              ),
                            ),
                          ),
                          Schema.StructWithRest(
                            Schema.Struct({
                              id: Schema.String,
                              created: Schema.String,
                              updated: Schema.String,
                              platformId: Schema.String,
                              events: Schema.Array(
                                Schema.Literals([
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
                              url: Schema.String.check(
                                Schema.makeFilter((input) => URL.canParse(input)),
                              ),
                              scope: Schema.Literal('PROJECT'),
                              projectId: Schema.String,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'id',
                                  'created',
                                  'updated',
                                  'platformId',
                                  'events',
                                  'url',
                                  'scope',
                                  'projectId',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ]),
                      ),
                      next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      data: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            id: Schema.String,
                            created: Schema.String,
                            updated: Schema.String,
                            platformId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
                            userId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
                            projectId: Schema.String,
                            projectRoleId: Schema.String.check(
                              Schema.isPattern(/^[0-9a-zA-Z]{21}$/),
                            ),
                            user: UserSchema,
                            projectRole: Schema.StructWithRest(
                              Schema.Struct({
                                id: Schema.String,
                                created: Schema.String,
                                updated: Schema.String,
                                name: Schema.String,
                                permissions: Schema.Array(Schema.String),
                                platformId: Schema.optionalKey(
                                  Schema.Union([Schema.String, Schema.Null]),
                                ),
                                type: Schema.String,
                                userCount: Schema.optionalKey(Schema.Number),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  [
                                    'id',
                                    'created',
                                    'updated',
                                    'name',
                                    'permissions',
                                    'platformId',
                                    'type',
                                    'userCount',
                                  ].includes(key),
                                ),
                              ),
                            ),
                            project: Schema.StructWithRest(
                              Schema.Struct({ id: Schema.String, displayName: Schema.String }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['id', 'displayName'].includes(key),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'id',
                                'created',
                                'updated',
                                'platformId',
                                'userId',
                                'projectId',
                                'projectRoleId',
                                'user',
                                'projectRole',
                                'project',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ProjectReleaseSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            type: Schema.Literal('ROLLBACK'),
            name: Schema.String,
            description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            selectedFlowsIds: Schema.optionalKey(
              Schema.Union([Schema.Array(Schema.String), Schema.Null]),
            ),
            projectId: Schema.String,
            projectReleaseId: Schema.String,
          }),
          Schema.Struct({
            type: Schema.Literal('PROJECT'),
            name: Schema.String,
            description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            selectedFlowsIds: Schema.optionalKey(
              Schema.Union([Schema.Array(Schema.String), Schema.Null]),
            ),
            projectId: Schema.String,
            targetProjectId: Schema.String,
          }),
          Schema.Struct({
            type: Schema.Literal('GIT'),
            name: Schema.String,
            description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
            selectedFlowsIds: Schema.optionalKey(
              Schema.Union([Schema.Array(Schema.String), Schema.Null]),
            ),
            projectId: Schema.String,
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      data: Schema.Array(AppConnectionSchema),
                      next: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      previous: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['data', 'next', 'previous'].includes(key)),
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          scope: Schema.optionalKey(Schema.Literals(['PROJECT', 'PLATFORM'])),
          pieceName: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          displayName: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['ACTIVE', 'MISSING', 'ERROR']))),
            ),
          ),
          limit: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AppConnectionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            displayName: Schema.String,
            pieceName: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('SECRET_TEXT'),
            value: Schema.Struct({
              type: Schema.Literal('SECRET_TEXT'),
              secret_text: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
            scope: Schema.Literal('PLATFORM'),
            projectIds: Schema.Array(Schema.String),
            externalId: Schema.optionalKey(Schema.String),
            preSelectForNewProjects: Schema.optionalKey(Schema.Boolean),
          }),
          Schema.Struct({
            displayName: Schema.String,
            pieceName: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('OAUTH2'),
            value: Schema.Struct({
              client_id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code_challenge: Schema.optionalKey(Schema.String),
              scope: Schema.String,
              authorization_method: Schema.optionalKey(Schema.Literals(['HEADER', 'BODY'])),
              client_secret: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              grant_type: Schema.optionalKey(
                Schema.Literals(['authorization_code', 'client_credentials']),
              ),
              props: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              redirect_url: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              type: Schema.Literal('OAUTH2'),
            }),
            scope: Schema.Literal('PLATFORM'),
            projectIds: Schema.Array(Schema.String),
            externalId: Schema.optionalKey(Schema.String),
            preSelectForNewProjects: Schema.optionalKey(Schema.Boolean),
          }),
          Schema.Struct({
            displayName: Schema.String,
            pieceName: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('CLOUD_OAUTH2'),
            value: Schema.Struct({
              client_id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code_challenge: Schema.optionalKey(Schema.String),
              scope: Schema.String,
              authorization_method: Schema.optionalKey(Schema.Literals(['HEADER', 'BODY'])),
              props: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              type: Schema.Literal('CLOUD_OAUTH2'),
            }),
            scope: Schema.Literal('PLATFORM'),
            projectIds: Schema.Array(Schema.String),
            externalId: Schema.optionalKey(Schema.String),
            preSelectForNewProjects: Schema.optionalKey(Schema.Boolean),
          }),
          Schema.Struct({
            displayName: Schema.String,
            pieceName: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('PLATFORM_OAUTH2'),
            value: Schema.Struct({
              client_id: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              code_challenge: Schema.optionalKey(Schema.String),
              scope: Schema.String,
              authorization_method: Schema.optionalKey(Schema.Literals(['HEADER', 'BODY'])),
              props: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
              type: Schema.Literal('PLATFORM_OAUTH2'),
              redirect_url: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
            scope: Schema.Literal('PLATFORM'),
            projectIds: Schema.Array(Schema.String),
            externalId: Schema.optionalKey(Schema.String),
            preSelectForNewProjects: Schema.optionalKey(Schema.Boolean),
          }),
          Schema.Struct({
            displayName: Schema.String,
            pieceName: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('BASIC_AUTH'),
            value: Schema.Struct({
              username: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              password: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
              type: Schema.Literal('BASIC_AUTH'),
            }),
            scope: Schema.Literal('PLATFORM'),
            projectIds: Schema.Array(Schema.String),
            externalId: Schema.optionalKey(Schema.String),
            preSelectForNewProjects: Schema.optionalKey(Schema.Boolean),
          }),
          Schema.Struct({
            displayName: Schema.String,
            pieceName: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('CUSTOM_AUTH'),
            value: Schema.Struct({
              type: Schema.Literal('CUSTOM_AUTH'),
              props: Schema.Record(Schema.String, Schema.Unknown),
            }),
            scope: Schema.Literal('PLATFORM'),
            projectIds: Schema.Array(Schema.String),
            externalId: Schema.optionalKey(Schema.String),
            preSelectForNewProjects: Schema.optionalKey(Schema.Boolean),
          }),
          Schema.Struct({
            displayName: Schema.String,
            pieceName: Schema.String,
            metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            pieceVersion: Schema.optionalKey(Schema.String),
            type: Schema.Literal('NO_AUTH'),
            value: Schema.Struct({ type: Schema.Literal('NO_AUTH') }),
            scope: Schema.Literal('PLATFORM'),
            projectIds: Schema.Array(Schema.String),
            externalId: Schema.optionalKey(Schema.String),
            preSelectForNewProjects: Schema.optionalKey(Schema.Boolean),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          projectIds: Schema.optionalKey(Schema.Array(Schema.String)),
          metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          preSelectForNewProjects: Schema.optionalKey(Schema.Boolean),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({ allowedEmbedOrigins: Schema.Array(Schema.String) }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['allowedEmbedOrigins'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EmbeddingInputSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          modelName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations/:id',
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          title: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
          modelName: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/agents/conversations/:id/messages',
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/agents/conversations/:id/messages',
    describeRoute({
      tags: ['agent'],
      security: [{ apiKey: [] }],
      responses: { '200': { description: 'Default Response' } },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 51200, {
              expected: 'a string of at most 51200 characters',
            }),
          ),
          files: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                name: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
                mimeType: Schema.Literals([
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
                data: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 13981014, {
                    expected: 'a string of at most 13981014 characters',
                  }),
                ),
              }),
            ).check(Schema.isMaxLength(10)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ gateId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(Schema.Struct({ approved: Schema.Boolean }))),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.String,
                      created: Schema.String,
                      updated: Schema.String,
                      platformId: Schema.String,
                      isProductTelemetryEnabled: Schema.Boolean,
                      isInfraSetupTelemetryEnabled: Schema.Boolean,
                      maxBarrierSignals: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(1),
                        Schema.isLessThanOrEqualTo(10000),
                      ),
                      aiSpecificModelsVisible: Schema.Boolean,
                      defaultChatModel: Schema.optionalKey(
                        Schema.Union([
                          Schema.Union([
                            Schema.StructWithRest(
                              Schema.Struct({
                                type: Schema.Literal('tier'),
                                tierId: Schema.String,
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) => ['type', 'tierId'].includes(key)),
                              ),
                            ),
                            Schema.StructWithRest(
                              Schema.Struct({
                                type: Schema.Literal('model'),
                                provider: Schema.Literals([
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
                                providerConfigId: Schema.String,
                                modelId: Schema.String,
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['type', 'provider', 'providerConfigId', 'modelId'].includes(key),
                                ),
                              ),
                            ),
                          ]),
                          Schema.Null,
                        ]),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'id',
                          'created',
                          'updated',
                          'platformId',
                          'isProductTelemetryEnabled',
                          'isInfraSetupTelemetryEnabled',
                          'maxBarrierSignals',
                          'aiSpecificModelsVisible',
                          'defaultChatModel',
                        ].includes(key),
                      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isProductTelemetryEnabled: Schema.optionalKey(Schema.Boolean),
          isInfraSetupTelemetryEnabled: Schema.optionalKey(Schema.Boolean),
          maxBarrierSignals: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10000),
            ),
          ),
          aiSpecificModelsVisible: Schema.optionalKey(Schema.Boolean),
          defaultChatModel: Schema.optionalKey(
            Schema.Union([
              Schema.Union([
                Schema.Struct({ type: Schema.Literal('tier'), tierId: Schema.String }),
                Schema.Struct({
                  type: Schema.Literal('model'),
                  provider: Schema.Literals([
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
                  providerConfigId: Schema.String,
                  modelId: Schema.String,
                }),
              ]),
              Schema.Null,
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.String,
                      name: Schema.String,
                      provider: Schema.Literals([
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
                      config: Schema.Union([
                        Schema.Struct({
                          apiKeyHeader: Schema.String,
                          baseUrl: Schema.String,
                          models: Schema.Array(
                            Schema.Struct({
                              modelId: Schema.String,
                              modelName: Schema.String,
                              modelType: Schema.Literals(['image', 'text']),
                            }),
                          ),
                          defaultHeaders: Schema.optionalKey(
                            Schema.Record(Schema.String, Schema.String),
                          ),
                          apiStyle: Schema.optionalKey(Schema.Literals(['chat', 'responses'])),
                        }),
                        Schema.Struct({
                          accountId: Schema.String,
                          gatewayId: Schema.String,
                          models: Schema.Array(
                            Schema.Struct({
                              modelId: Schema.String,
                              modelName: Schema.String,
                              modelType: Schema.Literals(['image', 'text']),
                            }),
                          ),
                          vertexProject: Schema.optionalKey(Schema.String),
                          vertexRegion: Schema.optionalKey(Schema.String),
                        }),
                        Schema.Struct({
                          resourceName: Schema.String,
                          apiVersion: Schema.optionalKey(Schema.String),
                        }),
                        Schema.Struct({
                          project: Schema.String.check(
                            Schema.isPattern(/^[a-z0-9][a-z0-9-]{0,62}$/),
                          ),
                          region: Schema.String.check(
                            Schema.isPattern(/^[a-z0-9][a-z0-9-]{0,62}$/),
                          ),
                          models: Schema.Array(
                            Schema.Struct({
                              modelId: Schema.String,
                              modelName: Schema.String,
                              modelType: Schema.Literals(['image', 'text']),
                            }),
                          ),
                        }),
                        Schema.Struct({
                          region: Schema.String.check(
                            Schema.makeFilter((input) => [...input].length >= 1, {
                              expected: 'a string of at least 1 character',
                            }),
                          ),
                        }),
                        Schema.Struct({}),
                        Schema.Struct({}),
                        Schema.Struct({}),
                        Schema.Struct({}),
                        Schema.Struct({}),
                        Schema.Struct({}),
                        Schema.Struct({}),
                      ]),
                      enabledForChat: Schema.Boolean,
                      modelScope: Schema.Literals(['all', 'selected']),
                      modelIds: Schema.Array(Schema.String),
                      projectScope: Schema.Literals(['all', 'selected', 'except']),
                      projectIds: Schema.Array(Schema.String),
                      status: Schema.Literals([
                        'active',
                        'out_of_credits',
                        'rejected',
                        'unreachable',
                      ]),
                      statusReason: Schema.Union([Schema.String, Schema.Null]),
                      statusUpdated: Schema.Union([Schema.String, Schema.Null]),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        id: Schema.String,
                        name: Schema.String,
                        type: Schema.Literals(['image', 'text']),
                        metadata: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              contextTokens: Schema.optionalKey(Schema.Number),
                              maxOutputTokens: Schema.optionalKey(Schema.Number),
                              releaseDate: Schema.optionalKey(Schema.String),
                              inputCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                              outputCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                              cacheReadCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                              cacheWriteCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                              supportsToolCalling: Schema.optionalKey(Schema.Boolean),
                              supportsReasoning: Schema.optionalKey(Schema.Boolean),
                              supportsVision: Schema.optionalKey(Schema.Boolean),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'contextTokens',
                                  'maxOutputTokens',
                                  'releaseDate',
                                  'inputCostPerMillionTokens',
                                  'outputCostPerMillionTokens',
                                  'cacheReadCostPerMillionTokens',
                                  'cacheWriteCostPerMillionTokens',
                                  'supportsToolCalling',
                                  'supportsReasoning',
                                  'supportsVision',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          ['id', 'name', 'type', 'metadata'].includes(key),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      tiers: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            id: Schema.String,
                            name: Schema.String,
                            emoji: Schema.String,
                            description: Schema.optionalKey(
                              Schema.Union([Schema.String, Schema.Null]),
                            ),
                            isDefault: Schema.Boolean,
                            isFast: Schema.Boolean,
                            main: Schema.StructWithRest(
                              Schema.Struct({
                                provider: Schema.Literals([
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
                                modelId: Schema.String,
                                name: Schema.String,
                                keyName: Schema.String,
                                metadata: Schema.optionalKey(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      contextTokens: Schema.optionalKey(Schema.Number),
                                      maxOutputTokens: Schema.optionalKey(Schema.Number),
                                      releaseDate: Schema.optionalKey(Schema.String),
                                      inputCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                                      outputCostPerMillionTokens: Schema.optionalKey(Schema.Number),
                                      cacheReadCostPerMillionTokens: Schema.optionalKey(
                                        Schema.Number,
                                      ),
                                      cacheWriteCostPerMillionTokens: Schema.optionalKey(
                                        Schema.Number,
                                      ),
                                      supportsToolCalling: Schema.optionalKey(Schema.Boolean),
                                      supportsReasoning: Schema.optionalKey(Schema.Boolean),
                                      supportsVision: Schema.optionalKey(Schema.Boolean),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  ).check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        [
                                          'contextTokens',
                                          'maxOutputTokens',
                                          'releaseDate',
                                          'inputCostPerMillionTokens',
                                          'outputCostPerMillionTokens',
                                          'cacheReadCostPerMillionTokens',
                                          'cacheWriteCostPerMillionTokens',
                                          'supportsToolCalling',
                                          'supportsReasoning',
                                          'supportsVision',
                                        ].includes(key),
                                      ),
                                    ),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['provider', 'modelId', 'name', 'keyName', 'metadata'].includes(
                                    key,
                                  ),
                                ),
                              ),
                            ),
                            fallbacks: Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  provider: Schema.Literals([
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
                                  modelId: Schema.String,
                                  name: Schema.String,
                                  keyName: Schema.String,
                                  metadata: Schema.optionalKey(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        contextTokens: Schema.optionalKey(Schema.Number),
                                        maxOutputTokens: Schema.optionalKey(Schema.Number),
                                        releaseDate: Schema.optionalKey(Schema.String),
                                        inputCostPerMillionTokens: Schema.optionalKey(
                                          Schema.Number,
                                        ),
                                        outputCostPerMillionTokens: Schema.optionalKey(
                                          Schema.Number,
                                        ),
                                        cacheReadCostPerMillionTokens: Schema.optionalKey(
                                          Schema.Number,
                                        ),
                                        cacheWriteCostPerMillionTokens: Schema.optionalKey(
                                          Schema.Number,
                                        ),
                                        supportsToolCalling: Schema.optionalKey(Schema.Boolean),
                                        supportsReasoning: Schema.optionalKey(Schema.Boolean),
                                        supportsVision: Schema.optionalKey(Schema.Boolean),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          [
                                            'contextTokens',
                                            'maxOutputTokens',
                                            'releaseDate',
                                            'inputCostPerMillionTokens',
                                            'outputCostPerMillionTokens',
                                            'cacheReadCostPerMillionTokens',
                                            'cacheWriteCostPerMillionTokens',
                                            'supportsToolCalling',
                                            'supportsReasoning',
                                            'supportsVision',
                                          ].includes(key),
                                        ),
                                      ),
                                    ),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['provider', 'modelId', 'name', 'keyName', 'metadata'].includes(
                                      key,
                                    ),
                                  ),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'id',
                                'name',
                                'emoji',
                                'description',
                                'isDefault',
                                'isFast',
                                'main',
                                'fallbacks',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      credits: Schema.optionalKey(
                        Schema.Union([
                          Schema.StructWithRest(
                            Schema.Struct({
                              providerConfigId: Schema.String,
                              defaultTierId: Schema.String,
                              tiers: Schema.Array(
                                Schema.StructWithRest(
                                  Schema.Struct({
                                    id: Schema.String,
                                    label: Schema.String,
                                    model: Schema.StructWithRest(
                                      Schema.Struct({
                                        provider: Schema.Literals([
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
                                        modelId: Schema.String,
                                        name: Schema.String,
                                        keyName: Schema.String,
                                        metadata: Schema.optionalKey(
                                          Schema.StructWithRest(
                                            Schema.Struct({
                                              contextTokens: Schema.optionalKey(Schema.Number),
                                              maxOutputTokens: Schema.optionalKey(Schema.Number),
                                              releaseDate: Schema.optionalKey(Schema.String),
                                              inputCostPerMillionTokens: Schema.optionalKey(
                                                Schema.Number,
                                              ),
                                              outputCostPerMillionTokens: Schema.optionalKey(
                                                Schema.Number,
                                              ),
                                              cacheReadCostPerMillionTokens: Schema.optionalKey(
                                                Schema.Number,
                                              ),
                                              cacheWriteCostPerMillionTokens: Schema.optionalKey(
                                                Schema.Number,
                                              ),
                                              supportsToolCalling: Schema.optionalKey(
                                                Schema.Boolean,
                                              ),
                                              supportsReasoning: Schema.optionalKey(Schema.Boolean),
                                              supportsVision: Schema.optionalKey(Schema.Boolean),
                                            }),
                                            [Schema.Record(Schema.String, Schema.Unknown)],
                                          ).check(
                                            Schema.makeFilter((input) =>
                                              Object.keys(input).every((key) =>
                                                [
                                                  'contextTokens',
                                                  'maxOutputTokens',
                                                  'releaseDate',
                                                  'inputCostPerMillionTokens',
                                                  'outputCostPerMillionTokens',
                                                  'cacheReadCostPerMillionTokens',
                                                  'cacheWriteCostPerMillionTokens',
                                                  'supportsToolCalling',
                                                  'supportsReasoning',
                                                  'supportsVision',
                                                ].includes(key),
                                              ),
                                            ),
                                          ),
                                        ),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          [
                                            'provider',
                                            'modelId',
                                            'name',
                                            'keyName',
                                            'metadata',
                                          ].includes(key),
                                        ),
                                      ),
                                    ),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                ).check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      ['id', 'label', 'model'].includes(key),
                                    ),
                                  ),
                                ),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['providerConfigId', 'defaultTierId', 'tiers'].includes(key),
                              ),
                            ),
                          ),
                          Schema.Null,
                        ]),
                      ),
                      keys: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            providerConfigId: Schema.String,
                            provider: Schema.Literals([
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
                            name: Schema.String,
                            models: Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
                                  id: Schema.String,
                                  name: Schema.String,
                                  type: Schema.Literals(['image', 'text']),
                                  metadata: Schema.optionalKey(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        contextTokens: Schema.optionalKey(Schema.Number),
                                        maxOutputTokens: Schema.optionalKey(Schema.Number),
                                        releaseDate: Schema.optionalKey(Schema.String),
                                        inputCostPerMillionTokens: Schema.optionalKey(
                                          Schema.Number,
                                        ),
                                        outputCostPerMillionTokens: Schema.optionalKey(
                                          Schema.Number,
                                        ),
                                        cacheReadCostPerMillionTokens: Schema.optionalKey(
                                          Schema.Number,
                                        ),
                                        cacheWriteCostPerMillionTokens: Schema.optionalKey(
                                          Schema.Number,
                                        ),
                                        supportsToolCalling: Schema.optionalKey(Schema.Boolean),
                                        supportsReasoning: Schema.optionalKey(Schema.Boolean),
                                        supportsVision: Schema.optionalKey(Schema.Boolean),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    ).check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          [
                                            'contextTokens',
                                            'maxOutputTokens',
                                            'releaseDate',
                                            'inputCostPerMillionTokens',
                                            'outputCostPerMillionTokens',
                                            'cacheReadCostPerMillionTokens',
                                            'cacheWriteCostPerMillionTokens',
                                            'supportsToolCalling',
                                            'supportsReasoning',
                                            'supportsVision',
                                          ].includes(key),
                                        ),
                                      ),
                                    ),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              ).check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['id', 'name', 'type', 'metadata'].includes(key),
                                  ),
                                ),
                              ),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['providerConfigId', 'provider', 'name', 'models'].includes(key),
                            ),
                          ),
                        ),
                      ),
                      defaultChoice: Schema.optionalKey(
                        Schema.Union([
                          Schema.Union([
                            Schema.StructWithRest(
                              Schema.Struct({
                                type: Schema.Literal('tier'),
                                tierId: Schema.String,
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) => ['type', 'tierId'].includes(key)),
                              ),
                            ),
                            Schema.StructWithRest(
                              Schema.Struct({
                                type: Schema.Literal('model'),
                                provider: Schema.Literals([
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
                                providerConfigId: Schema.String,
                                modelId: Schema.String,
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['type', 'provider', 'providerConfigId', 'modelId'].includes(key),
                                ),
                              ),
                            ),
                          ]),
                          Schema.Null,
                        ]),
                      ),
                      movedTiers: Schema.Record(Schema.String, Schema.String),
                      specificModelsHidden: Schema.Boolean,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'tiers',
                          'credits',
                          'keys',
                          'defaultChoice',
                          'movedTiers',
                          'specificModelsHidden',
                        ].includes(key),
                      ),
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ surface: Schema.Literals(['flow', 'agent', 'chat']) }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String,
                    name: Schema.String,
                    provider: Schema.Literals([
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
                    config: Schema.Union([
                      Schema.Struct({
                        apiKeyHeader: Schema.String,
                        baseUrl: Schema.String,
                        models: Schema.Array(
                          Schema.Struct({
                            modelId: Schema.String,
                            modelName: Schema.String,
                            modelType: Schema.Literals(['image', 'text']),
                          }),
                        ),
                        defaultHeaders: Schema.optionalKey(
                          Schema.Record(Schema.String, Schema.String),
                        ),
                        apiStyle: Schema.optionalKey(Schema.Literals(['chat', 'responses'])),
                      }),
                      Schema.Struct({
                        accountId: Schema.String,
                        gatewayId: Schema.String,
                        models: Schema.Array(
                          Schema.Struct({
                            modelId: Schema.String,
                            modelName: Schema.String,
                            modelType: Schema.Literals(['image', 'text']),
                          }),
                        ),
                        vertexProject: Schema.optionalKey(Schema.String),
                        vertexRegion: Schema.optionalKey(Schema.String),
                      }),
                      Schema.Struct({
                        resourceName: Schema.String,
                        apiVersion: Schema.optionalKey(Schema.String),
                      }),
                      Schema.Struct({
                        project: Schema.String.check(Schema.isPattern(/^[a-z0-9][a-z0-9-]{0,62}$/)),
                        region: Schema.String.check(Schema.isPattern(/^[a-z0-9][a-z0-9-]{0,62}$/)),
                        models: Schema.Array(
                          Schema.Struct({
                            modelId: Schema.String,
                            modelName: Schema.String,
                            modelType: Schema.Literals(['image', 'text']),
                          }),
                        ),
                      }),
                      Schema.Struct({
                        region: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                        ),
                      }),
                      Schema.Struct({}),
                      Schema.Struct({}),
                      Schema.Struct({}),
                      Schema.Struct({}),
                      Schema.Struct({}),
                      Schema.Struct({}),
                      Schema.Struct({}),
                    ]),
                    enabledForChat: Schema.Boolean,
                    modelScope: Schema.Literals(['all', 'selected']),
                    modelIds: Schema.Array(Schema.String),
                    projectScope: Schema.Literals(['all', 'selected', 'except']),
                    projectIds: Schema.Array(Schema.String),
                    status: Schema.Literals([
                      'active',
                      'out_of_credits',
                      'rejected',
                      'unreachable',
                    ]),
                    statusReason: Schema.Union([Schema.String, Schema.Null]),
                    statusUpdated: Schema.Union([Schema.String, Schema.Null]),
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
      Schema.toStandardSchemaV1(
        Schema.Union([
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('openai'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('openrouter'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('anthropic'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('azure'),
            config: Schema.Struct({
              resourceName: Schema.String,
              apiVersion: Schema.optionalKey(Schema.String),
            }),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('google'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('cloudflare-gateway'),
            config: Schema.Struct({
              accountId: Schema.String,
              gatewayId: Schema.String,
              models: Schema.Array(
                Schema.Struct({
                  modelId: Schema.String,
                  modelName: Schema.String,
                  modelType: Schema.Literals(['image', 'text']),
                }),
              ),
              vertexProject: Schema.optionalKey(Schema.String),
              vertexRegion: Schema.optionalKey(Schema.String),
            }),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('custom'),
            config: Schema.Struct({
              apiKeyHeader: Schema.String,
              baseUrl: Schema.String,
              models: Schema.Array(
                Schema.Struct({
                  modelId: Schema.String,
                  modelName: Schema.String,
                  modelType: Schema.Literals(['image', 'text']),
                }),
              ),
              defaultHeaders: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
              apiStyle: Schema.optionalKey(Schema.Literals(['chat', 'responses'])),
            }),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('activepieces'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(
              Schema.Struct({ apiKey: Schema.String, apiKeyHash: Schema.String }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey', 'apiKeyHash'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('bedrock'),
            config: Schema.Struct({
              region: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
            auth: Schema.StructWithRest(
              Schema.Struct({
                accessKeyId: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
                secretAccessKey: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
                sessionToken: Schema.optionalKey(Schema.String),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['accessKeyId', 'secretAccessKey', 'sessionToken'].includes(key),
                ),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('vertex'),
            config: Schema.Struct({
              project: Schema.String.check(Schema.isPattern(/^[a-z0-9][a-z0-9-]{0,62}$/)),
              region: Schema.String.check(Schema.isPattern(/^[a-z0-9][a-z0-9-]{0,62}$/)),
              models: Schema.Array(
                Schema.Struct({
                  modelId: Schema.String,
                  modelName: Schema.String,
                  modelType: Schema.Literals(['image', 'text']),
                }),
              ),
            }),
            auth: Schema.StructWithRest(
              Schema.Struct({
                serviceAccountJson: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['serviceAccountJson'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('mistral'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('xai'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('deepseek'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('zai'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('qwen'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('minimax'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('moonshot'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('meta'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
          }),
          Schema.Struct({
            displayName: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
            ),
            provider: Schema.Literal('nvidia'),
            config: Schema.Struct({}),
            auth: Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['apiKey'].includes(key)),
              ),
            ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      status: Schema.Literals([
                        'active',
                        'out_of_credits',
                        'rejected',
                        'unreachable',
                      ]),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['status'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    id: Schema.String,
                    name: Schema.String,
                    provider: Schema.Literals([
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
                    config: Schema.Union([
                      Schema.Struct({
                        apiKeyHeader: Schema.String,
                        baseUrl: Schema.String,
                        models: Schema.Array(
                          Schema.Struct({
                            modelId: Schema.String,
                            modelName: Schema.String,
                            modelType: Schema.Literals(['image', 'text']),
                          }),
                        ),
                        defaultHeaders: Schema.optionalKey(
                          Schema.Record(Schema.String, Schema.String),
                        ),
                        apiStyle: Schema.optionalKey(Schema.Literals(['chat', 'responses'])),
                      }),
                      Schema.Struct({
                        accountId: Schema.String,
                        gatewayId: Schema.String,
                        models: Schema.Array(
                          Schema.Struct({
                            modelId: Schema.String,
                            modelName: Schema.String,
                            modelType: Schema.Literals(['image', 'text']),
                          }),
                        ),
                        vertexProject: Schema.optionalKey(Schema.String),
                        vertexRegion: Schema.optionalKey(Schema.String),
                      }),
                      Schema.Struct({
                        resourceName: Schema.String,
                        apiVersion: Schema.optionalKey(Schema.String),
                      }),
                      Schema.Struct({
                        project: Schema.String.check(Schema.isPattern(/^[a-z0-9][a-z0-9-]{0,62}$/)),
                        region: Schema.String.check(Schema.isPattern(/^[a-z0-9][a-z0-9-]{0,62}$/)),
                        models: Schema.Array(
                          Schema.Struct({
                            modelId: Schema.String,
                            modelName: Schema.String,
                            modelType: Schema.Literals(['image', 'text']),
                          }),
                        ),
                      }),
                      Schema.Struct({
                        region: Schema.String.check(
                          Schema.makeFilter((input) => [...input].length >= 1, {
                            expected: 'a string of at least 1 character',
                          }),
                        ),
                      }),
                      Schema.Struct({}),
                      Schema.Struct({}),
                      Schema.Struct({}),
                      Schema.Struct({}),
                      Schema.Struct({}),
                      Schema.Struct({}),
                      Schema.Struct({}),
                    ]),
                    enabledForChat: Schema.Boolean,
                    modelScope: Schema.Literals(['all', 'selected']),
                    modelIds: Schema.Array(Schema.String),
                    projectScope: Schema.Literals(['all', 'selected', 'except']),
                    projectIds: Schema.Array(Schema.String),
                    status: Schema.Literals([
                      'active',
                      'out_of_credits',
                      'rejected',
                      'unreachable',
                    ]),
                    statusReason: Schema.Union([Schema.String, Schema.Null]),
                    statusUpdated: Schema.Union([Schema.String, Schema.Null]),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          displayName: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          config: Schema.optionalKey(
            Schema.Union([
              Schema.Struct({
                apiKeyHeader: Schema.String,
                baseUrl: Schema.String,
                models: Schema.Array(
                  Schema.Struct({
                    modelId: Schema.String,
                    modelName: Schema.String,
                    modelType: Schema.Literals(['image', 'text']),
                  }),
                ),
                defaultHeaders: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                apiStyle: Schema.optionalKey(Schema.Literals(['chat', 'responses'])),
              }),
              Schema.Struct({
                accountId: Schema.String,
                gatewayId: Schema.String,
                models: Schema.Array(
                  Schema.Struct({
                    modelId: Schema.String,
                    modelName: Schema.String,
                    modelType: Schema.Literals(['image', 'text']),
                  }),
                ),
                vertexProject: Schema.optionalKey(Schema.String),
                vertexRegion: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                resourceName: Schema.String,
                apiVersion: Schema.optionalKey(Schema.String),
              }),
              Schema.Struct({
                project: Schema.String.check(Schema.isPattern(/^[a-z0-9][a-z0-9-]{0,62}$/)),
                region: Schema.String.check(Schema.isPattern(/^[a-z0-9][a-z0-9-]{0,62}$/)),
                models: Schema.Array(
                  Schema.Struct({
                    modelId: Schema.String,
                    modelName: Schema.String,
                    modelType: Schema.Literals(['image', 'text']),
                  }),
                ),
              }),
              Schema.Struct({
                region: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                ),
              }),
              Schema.Struct({}),
              Schema.Struct({}),
              Schema.Struct({}),
              Schema.Struct({}),
              Schema.Struct({}),
              Schema.Struct({}),
              Schema.Struct({}),
            ]),
          ),
          auth: Schema.optionalKey(
            Schema.Union([
              Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['apiKey'].includes(key)),
                ),
              ),
              Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['apiKey'].includes(key)),
                ),
              ),
              Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['apiKey'].includes(key)),
                ),
              ),
              Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['apiKey'].includes(key)),
                ),
              ),
              Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['apiKey'].includes(key)),
                ),
              ),
              Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['apiKey'].includes(key)),
                ),
              ),
              Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['apiKey'].includes(key)),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({ apiKey: Schema.String, apiKeyHash: Schema.String }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['apiKey', 'apiKeyHash'].includes(key)),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  accessKeyId: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ),
                  secretAccessKey: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ),
                  sessionToken: Schema.optionalKey(Schema.String),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    ['accessKeyId', 'secretAccessKey', 'sessionToken'].includes(key),
                  ),
                ),
              ),
              Schema.StructWithRest(
                Schema.Struct({
                  serviceAccountJson: Schema.String.check(
                    Schema.makeFilter((input) => [...input].length >= 1, {
                      expected: 'a string of at least 1 character',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['serviceAccountJson'].includes(key)),
                ),
              ),
              Schema.StructWithRest(Schema.Struct({ apiKey: Schema.String }), [
                Schema.Record(Schema.String, Schema.Unknown),
              ]).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['apiKey'].includes(key)),
                ),
              ),
            ]),
          ),
          enabledForChat: Schema.optionalKey(Schema.Boolean),
          modelScope: Schema.optionalKey(Schema.Literals(['all', 'selected'])),
          modelIds: Schema.optionalKey(Schema.Array(Schema.String)),
          projectScope: Schema.optionalKey(Schema.Literals(['all', 'selected', 'except'])),
          projectIds: Schema.optionalKey(Schema.Array(Schema.String)),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        id: Schema.String,
                        created: Schema.String,
                        updated: Schema.String,
                        platformId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
                        name: Schema.String,
                        emoji: Schema.String,
                        description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                        position: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(-9007199254740991),
                          Schema.isLessThanOrEqualTo(9007199254740991),
                        ),
                        entries: Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              configId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
                              modelId: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 256, {
                                  expected: 'a string of at most 256 characters',
                                }),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['configId', 'modelId'].includes(key),
                              ),
                            ),
                          ),
                        ),
                        isDefault: Schema.Boolean,
                        isFast: Schema.Boolean,
                        thinkingBudget: Schema.optionalKey(
                          Schema.Union([
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(-9007199254740991),
                              Schema.isLessThanOrEqualTo(9007199254740991),
                            ),
                            Schema.Null,
                          ]),
                        ),
                        deleted: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                        replacedBy: Schema.optionalKey(
                          Schema.Union([
                            Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
                            Schema.Null,
                          ]),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'id',
                            'created',
                            'updated',
                            'platformId',
                            'name',
                            'emoji',
                            'description',
                            'position',
                            'entries',
                            'isDefault',
                            'isFast',
                            'thinkingBudget',
                            'deleted',
                            'replacedBy',
                          ].includes(key),
                        ),
                      ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.String,
                      created: Schema.String,
                      updated: Schema.String,
                      platformId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
                      name: Schema.String,
                      emoji: Schema.String,
                      description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      position: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(-9007199254740991),
                        Schema.isLessThanOrEqualTo(9007199254740991),
                      ),
                      entries: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            configId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
                            modelId: Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 256, {
                                expected: 'a string of at most 256 characters',
                              }),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['configId', 'modelId'].includes(key),
                            ),
                          ),
                        ),
                      ),
                      isDefault: Schema.Boolean,
                      isFast: Schema.Boolean,
                      thinkingBudget: Schema.optionalKey(
                        Schema.Union([
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(-9007199254740991),
                            Schema.isLessThanOrEqualTo(9007199254740991),
                          ),
                          Schema.Null,
                        ]),
                      ),
                      deleted: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      replacedBy: Schema.optionalKey(
                        Schema.Union([
                          Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
                          Schema.Null,
                        ]),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'id',
                          'created',
                          'updated',
                          'platformId',
                          'name',
                          'emoji',
                          'description',
                          'position',
                          'entries',
                          'isDefault',
                          'isFast',
                          'thinkingBudget',
                          'deleted',
                          'replacedBy',
                        ].includes(key),
                      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 40, {
              expected: 'a string of at most 40 characters',
            }),
          ),
          emoji: Schema.String.check(
            Schema.isPattern(/^(\p{Extended_Pictographic}|\p{Regional_Indicator})/u),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 16, {
              expected: 'a string of at most 16 characters',
            }),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 120, {
                  expected: 'a string of at most 120 characters',
                }),
              ),
              Schema.Null,
            ]),
          ),
          entries: Schema.Array(
            Schema.Struct({
              configId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
              modelId: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            }),
          ).check(Schema.isMinLength(1), Schema.isMaxLength(5)),
          thinkingBudget: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-9007199254740991),
                Schema.isLessThanOrEqualTo(64000),
              ),
              Schema.Null,
            ]),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        id: Schema.String,
                        created: Schema.String,
                        updated: Schema.String,
                        platformId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
                        name: Schema.String,
                        emoji: Schema.String,
                        description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                        position: Schema.Number.check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(-9007199254740991),
                          Schema.isLessThanOrEqualTo(9007199254740991),
                        ),
                        entries: Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              configId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
                              modelId: Schema.String.check(
                                Schema.makeFilter((input) => [...input].length >= 1, {
                                  expected: 'a string of at least 1 character',
                                }),
                                Schema.makeFilter((input) => [...input].length <= 256, {
                                  expected: 'a string of at most 256 characters',
                                }),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['configId', 'modelId'].includes(key),
                              ),
                            ),
                          ),
                        ),
                        isDefault: Schema.Boolean,
                        isFast: Schema.Boolean,
                        thinkingBudget: Schema.optionalKey(
                          Schema.Union([
                            Schema.Number.check(
                              Schema.isInt(),
                              Schema.isGreaterThanOrEqualTo(-9007199254740991),
                              Schema.isLessThanOrEqualTo(9007199254740991),
                            ),
                            Schema.Null,
                          ]),
                        ),
                        deleted: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                        replacedBy: Schema.optionalKey(
                          Schema.Union([
                            Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
                            Schema.Null,
                          ]),
                        ),
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'id',
                            'created',
                            'updated',
                            'platformId',
                            'name',
                            'emoji',
                            'description',
                            'position',
                            'entries',
                            'isDefault',
                            'isFast',
                            'thinkingBudget',
                            'deleted',
                            'replacedBy',
                          ].includes(key),
                        ),
                      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          tierIds: Schema.Array(Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/))).check(
            Schema.isMinLength(1),
          ),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      id: Schema.String,
                      created: Schema.String,
                      updated: Schema.String,
                      platformId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
                      name: Schema.String,
                      emoji: Schema.String,
                      description: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      position: Schema.Number.check(
                        Schema.isInt(),
                        Schema.isGreaterThanOrEqualTo(-9007199254740991),
                        Schema.isLessThanOrEqualTo(9007199254740991),
                      ),
                      entries: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            configId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
                            modelId: Schema.String.check(
                              Schema.makeFilter((input) => [...input].length >= 1, {
                                expected: 'a string of at least 1 character',
                              }),
                              Schema.makeFilter((input) => [...input].length <= 256, {
                                expected: 'a string of at most 256 characters',
                              }),
                            ),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              ['configId', 'modelId'].includes(key),
                            ),
                          ),
                        ),
                      ),
                      isDefault: Schema.Boolean,
                      isFast: Schema.Boolean,
                      thinkingBudget: Schema.optionalKey(
                        Schema.Union([
                          Schema.Number.check(
                            Schema.isInt(),
                            Schema.isGreaterThanOrEqualTo(-9007199254740991),
                            Schema.isLessThanOrEqualTo(9007199254740991),
                          ),
                          Schema.Null,
                        ]),
                      ),
                      deleted: Schema.optionalKey(Schema.Union([Schema.String, Schema.Null])),
                      replacedBy: Schema.optionalKey(
                        Schema.Union([
                          Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
                          Schema.Null,
                        ]),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'id',
                          'created',
                          'updated',
                          'platformId',
                          'name',
                          'emoji',
                          'description',
                          'position',
                          'entries',
                          'isDefault',
                          'isFast',
                          'thinkingBudget',
                          'deleted',
                          'replacedBy',
                        ].includes(key),
                      ),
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 40, {
                expected: 'a string of at most 40 characters',
              }),
            ),
          ),
          emoji: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(\p{Extended_Pictographic}|\p{Regional_Indicator})/u),
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 16, {
                expected: 'a string of at most 16 characters',
              }),
            ),
          ),
          description: Schema.optionalKey(
            Schema.Union([
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 120, {
                  expected: 'a string of at most 120 characters',
                }),
              ),
              Schema.Null,
            ]),
          ),
          entries: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                configId: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
                modelId: Schema.String.check(
                  Schema.makeFilter((input) => [...input].length >= 1, {
                    expected: 'a string of at least 1 character',
                  }),
                  Schema.makeFilter((input) => [...input].length <= 256, {
                    expected: 'a string of at most 256 characters',
                  }),
                ),
              }),
            ).check(Schema.isMinLength(1), Schema.isMaxLength(5)),
          ),
          thinkingBudget: Schema.optionalKey(
            Schema.Union([
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(-9007199254740991),
                Schema.isLessThanOrEqualTo(64000),
              ),
              Schema.Null,
            ]),
          ),
          isDefault: Schema.optionalKey(Schema.Literal(true)),
          isFast: Schema.optionalKey(Schema.Literal(true)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          replacedBy: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9a-zA-Z]{21}$/)),
          ),
        }),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.StructWithRest(
                      Schema.Struct({
                        id: Schema.String,
                        capability: Schema.Literals([
                          'WEB_SEARCH',
                          'WEB_SCRAPING',
                          'IMAGE_GENERATION',
                          'EMBEDDINGS',
                        ]),
                        provider: Schema.Literals([
                          'tavily',
                          'firecrawl',
                          'apify',
                          'fal',
                          'ai_provider',
                        ]),
                        config: Schema.Union([
                          Schema.Record(Schema.String, Schema.Unknown),
                          Schema.Null,
                        ]),
                        enabled: Schema.Boolean,
                        hasApiKey: Schema.Boolean,
                      }),
                      [Schema.Record(Schema.String, Schema.Unknown)],
                    ).check(
                      Schema.makeFilter((input) =>
                        Object.keys(input).every((key) =>
                          [
                            'id',
                            'capability',
                            'provider',
                            'config',
                            'enabled',
                            'hasApiKey',
                          ].includes(key),
                        ),
                      ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          capability: Schema.Literals([
            'WEB_SEARCH',
            'WEB_SCRAPING',
            'IMAGE_GENERATION',
            'EMBEDDINGS',
          ]),
          provider: Schema.Literals(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']),
          auth: Schema.optionalKey(
            Schema.Struct({
              apiKey: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ),
          config: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          enabled: Schema.optionalKey(Schema.Boolean),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider: Schema.optionalKey(
            Schema.Literals(['tavily', 'firecrawl', 'apify', 'fal', 'ai_provider']),
          ),
          auth: Schema.optionalKey(
            Schema.Struct({
              apiKey: Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
              ),
            }),
          ),
          config: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          enabled: Schema.optionalKey(Schema.Boolean),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      history: Schema.StructWithRest(
                        Schema.Struct({
                          trackingSince: Schema.Union([Schema.String, Schema.Null]),
                          hasAnyUsage: Schema.Boolean,
                          coveredDays: Schema.Number,
                          periodDays: Schema.Number,
                          currentCoverage: Schema.Number,
                          comparable: Schema.Boolean,
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'trackingSince',
                              'hasAnyUsage',
                              'coveredDays',
                              'periodDays',
                              'currentCoverage',
                              'comparable',
                            ].includes(key),
                          ),
                        ),
                      ),
                      ranges: Schema.StructWithRest(
                        Schema.Struct({
                          current: Schema.StructWithRest(
                            Schema.Struct({ start: Schema.String, end: Schema.String }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['start', 'end'].includes(key)),
                            ),
                          ),
                          previous: Schema.StructWithRest(
                            Schema.Struct({ start: Schema.String, end: Schema.String }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['start', 'end'].includes(key)),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['current', 'previous'].includes(key)),
                        ),
                      ),
                      totals: Schema.StructWithRest(
                        Schema.Struct({
                          spendUsd: Schema.Number,
                          previousSpendUsd: Schema.Number,
                          calls: Schema.Number,
                          previousCalls: Schema.Number,
                          tokens: Schema.Number,
                          previousTokens: Schema.Number,
                          cacheShare: Schema.Number,
                          managedCredits: Schema.Number,
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'spendUsd',
                              'previousSpendUsd',
                              'calls',
                              'previousCalls',
                              'tokens',
                              'previousTokens',
                              'cacheShare',
                              'managedCredits',
                            ].includes(key),
                          ),
                        ),
                      ),
                      series: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            label: Schema.String,
                            spendUsd: Schema.Union([Schema.Number, Schema.Null]),
                            calls: Schema.Union([Schema.Number, Schema.Null]),
                            tokens: Schema.Union([Schema.Number, Schema.Null]),
                            previousSpendUsd: Schema.Union([Schema.Number, Schema.Null]),
                            previousCalls: Schema.Union([Schema.Number, Schema.Null]),
                            previousTokens: Schema.Union([Schema.Number, Schema.Null]),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'label',
                                'spendUsd',
                                'calls',
                                'tokens',
                                'previousSpendUsd',
                                'previousCalls',
                                'previousTokens',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      bySource: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            source: Schema.Literals([
                              'flow-steps',
                              'agent-steps',
                              'agents',
                              'chat',
                              'knowledge-base',
                            ]),
                            spendUsd: Schema.Number,
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) => ['source', 'spendUsd'].includes(key)),
                          ),
                        ),
                      ),
                      top: Schema.Record(
                        Schema.String,
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              dimension: Schema.Literals([
                                'project',
                                'flow',
                                'agent',
                                'user',
                                'key',
                                'model',
                              ]),
                              id: Schema.String,
                              name: Schema.Union([Schema.String, Schema.Null]),
                              parent: Schema.optionalKey(Schema.String),
                              provider: Schema.optionalKey(
                                Schema.Literals([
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
                              flowCount: Schema.optionalKey(Schema.Number),
                              agentCount: Schema.optionalKey(Schema.Number),
                              spendUsd: Schema.Number,
                              previousSpendUsd: Schema.Number,
                              calls: Schema.Number,
                              tokens: Schema.Number,
                              comparable: Schema.Boolean,
                              sharedUsd: Schema.optionalKey(Schema.Number),
                              inputPrice: Schema.optionalKey(Schema.Number),
                              outputPrice: Schema.optionalKey(Schema.Number),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'dimension',
                                  'id',
                                  'name',
                                  'parent',
                                  'provider',
                                  'flowCount',
                                  'agentCount',
                                  'spendUsd',
                                  'previousSpendUsd',
                                  'calls',
                                  'tokens',
                                  'comparable',
                                  'sharedUsd',
                                  'inputPrice',
                                  'outputPrice',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ),
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['project', 'flow', 'agent', 'user', 'key', 'model'].includes(key),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['history', 'ranges', 'totals', 'series', 'bySource', 'top'].includes(key),
                      ),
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          period: Schema.Literals([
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
          scope: Schema.Literals(['all', 'production', 'testing']),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      history: Schema.StructWithRest(
                        Schema.Struct({
                          trackingSince: Schema.Union([Schema.String, Schema.Null]),
                          hasAnyUsage: Schema.Boolean,
                          coveredDays: Schema.Number,
                          periodDays: Schema.Number,
                          currentCoverage: Schema.Number,
                          comparable: Schema.Boolean,
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'trackingSince',
                              'hasAnyUsage',
                              'coveredDays',
                              'periodDays',
                              'currentCoverage',
                              'comparable',
                            ].includes(key),
                          ),
                        ),
                      ),
                      ranges: Schema.StructWithRest(
                        Schema.Struct({
                          current: Schema.StructWithRest(
                            Schema.Struct({ start: Schema.String, end: Schema.String }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['start', 'end'].includes(key)),
                            ),
                          ),
                          previous: Schema.StructWithRest(
                            Schema.Struct({ start: Schema.String, end: Schema.String }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['start', 'end'].includes(key)),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['current', 'previous'].includes(key)),
                        ),
                      ),
                      items: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            dimension: Schema.Literals([
                              'project',
                              'flow',
                              'agent',
                              'user',
                              'key',
                              'model',
                            ]),
                            id: Schema.String,
                            name: Schema.Union([Schema.String, Schema.Null]),
                            parent: Schema.optionalKey(Schema.String),
                            provider: Schema.optionalKey(
                              Schema.Literals([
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
                            flowCount: Schema.optionalKey(Schema.Number),
                            agentCount: Schema.optionalKey(Schema.Number),
                            spendUsd: Schema.Number,
                            previousSpendUsd: Schema.Number,
                            calls: Schema.Number,
                            tokens: Schema.Number,
                            comparable: Schema.Boolean,
                            sharedUsd: Schema.optionalKey(Schema.Number),
                            inputPrice: Schema.optionalKey(Schema.Number),
                            outputPrice: Schema.optionalKey(Schema.Number),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'dimension',
                                'id',
                                'name',
                                'parent',
                                'provider',
                                'flowCount',
                                'agentCount',
                                'spendUsd',
                                'previousSpendUsd',
                                'calls',
                                'tokens',
                                'comparable',
                                'sharedUsd',
                                'inputPrice',
                                'outputPrice',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      count: Schema.Number,
                      itemsSpendUsd: Schema.Number,
                      totalSpendUsd: Schema.Number,
                      truncated: Schema.Boolean,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'history',
                          'ranges',
                          'items',
                          'count',
                          'itemsSpendUsd',
                          'totalSpendUsd',
                          'truncated',
                        ].includes(key),
                      ),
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          period: Schema.Literals([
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
          scope: Schema.Literals(['all', 'production', 'testing']),
          dimension: Schema.Literals(['project', 'flow', 'agent', 'user', 'key', 'model']),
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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      history: Schema.StructWithRest(
                        Schema.Struct({
                          trackingSince: Schema.Union([Schema.String, Schema.Null]),
                          hasAnyUsage: Schema.Boolean,
                          coveredDays: Schema.Number,
                          periodDays: Schema.Number,
                          currentCoverage: Schema.Number,
                          comparable: Schema.Boolean,
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'trackingSince',
                              'hasAnyUsage',
                              'coveredDays',
                              'periodDays',
                              'currentCoverage',
                              'comparable',
                            ].includes(key),
                          ),
                        ),
                      ),
                      ranges: Schema.StructWithRest(
                        Schema.Struct({
                          current: Schema.StructWithRest(
                            Schema.Struct({ start: Schema.String, end: Schema.String }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['start', 'end'].includes(key)),
                            ),
                          ),
                          previous: Schema.StructWithRest(
                            Schema.Struct({ start: Schema.String, end: Schema.String }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) => ['start', 'end'].includes(key)),
                            ),
                          ),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) => ['current', 'previous'].includes(key)),
                        ),
                      ),
                      item: Schema.StructWithRest(
                        Schema.Struct({
                          dimension: Schema.Literals([
                            'project',
                            'flow',
                            'agent',
                            'user',
                            'key',
                            'model',
                          ]),
                          id: Schema.String,
                          name: Schema.Union([Schema.String, Schema.Null]),
                          parent: Schema.optionalKey(Schema.String),
                          provider: Schema.optionalKey(
                            Schema.Literals([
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
                          flowCount: Schema.optionalKey(Schema.Number),
                          agentCount: Schema.optionalKey(Schema.Number),
                          spendUsd: Schema.Number,
                          previousSpendUsd: Schema.Number,
                          calls: Schema.Number,
                          tokens: Schema.Number,
                          comparable: Schema.Boolean,
                          sharedUsd: Schema.optionalKey(Schema.Number),
                          inputPrice: Schema.optionalKey(Schema.Number),
                          outputPrice: Schema.optionalKey(Schema.Number),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'dimension',
                              'id',
                              'name',
                              'parent',
                              'provider',
                              'flowCount',
                              'agentCount',
                              'spendUsd',
                              'previousSpendUsd',
                              'calls',
                              'tokens',
                              'comparable',
                              'sharedUsd',
                              'inputPrice',
                              'outputPrice',
                            ].includes(key),
                          ),
                        ),
                      ),
                      series: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            label: Schema.String,
                            spendUsd: Schema.Union([Schema.Number, Schema.Null]),
                            calls: Schema.Union([Schema.Number, Schema.Null]),
                            tokens: Schema.Union([Schema.Number, Schema.Null]),
                            previousSpendUsd: Schema.Union([Schema.Number, Schema.Null]),
                            previousCalls: Schema.Union([Schema.Number, Schema.Null]),
                            previousTokens: Schema.Union([Schema.Number, Schema.Null]),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        ).check(
                          Schema.makeFilter((input) =>
                            Object.keys(input).every((key) =>
                              [
                                'label',
                                'spendUsd',
                                'calls',
                                'tokens',
                                'previousSpendUsd',
                                'previousCalls',
                                'previousTokens',
                              ].includes(key),
                            ),
                          ),
                        ),
                      ),
                      related: Schema.Record(
                        Schema.String,
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              dimension: Schema.Literals([
                                'project',
                                'flow',
                                'agent',
                                'user',
                                'key',
                                'model',
                              ]),
                              id: Schema.String,
                              name: Schema.Union([Schema.String, Schema.Null]),
                              parent: Schema.optionalKey(Schema.String),
                              provider: Schema.optionalKey(
                                Schema.Literals([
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
                              flowCount: Schema.optionalKey(Schema.Number),
                              agentCount: Schema.optionalKey(Schema.Number),
                              spendUsd: Schema.Number,
                              previousSpendUsd: Schema.Number,
                              calls: Schema.Number,
                              tokens: Schema.Number,
                              comparable: Schema.Boolean,
                              sharedUsd: Schema.optionalKey(Schema.Number),
                              inputPrice: Schema.optionalKey(Schema.Number),
                              outputPrice: Schema.optionalKey(Schema.Number),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'dimension',
                                  'id',
                                  'name',
                                  'parent',
                                  'provider',
                                  'flowCount',
                                  'agentCount',
                                  'spendUsd',
                                  'previousSpendUsd',
                                  'calls',
                                  'tokens',
                                  'comparable',
                                  'sharedUsd',
                                  'inputPrice',
                                  'outputPrice',
                                ].includes(key),
                              ),
                            ),
                          ),
                        ),
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            ['project', 'flow', 'agent', 'user', 'key', 'model'].includes(key),
                          ),
                        ),
                      ),
                      bySource: Schema.optionalKey(
                        Schema.Array(
                          Schema.StructWithRest(
                            Schema.Struct({
                              source: Schema.Literals([
                                'flow-steps',
                                'agent-steps',
                                'agents',
                                'chat',
                                'knowledge-base',
                              ]),
                              spendUsd: Schema.Number,
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                ['source', 'spendUsd'].includes(key),
                              ),
                            ),
                          ),
                        ),
                      ),
                      runs: Schema.optionalKey(Schema.Number),
                      reportedUsd: Schema.optionalKey(Schema.Number),
                      estimatedUsd: Schema.optionalKey(Schema.Number),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        [
                          'history',
                          'ranges',
                          'item',
                          'series',
                          'related',
                          'bySource',
                          'runs',
                          'reportedUsd',
                          'estimatedUsd',
                        ].includes(key),
                      ),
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
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dimension: Schema.Literals(['project', 'flow', 'agent', 'user', 'key', 'model']),
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 512, {
              expected: 'a string of at most 512 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          period: Schema.Literals([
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
          scope: Schema.Literals(['all', 'production', 'testing']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
