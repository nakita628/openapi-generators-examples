import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  UrlSchema,
  CreateSnapshotSchema,
  SnapshotDtoSchema,
  PaginatedSnapshotsSchema,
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

export const snapshotsHandler = new Hono()
  .get(
    '/snapshots',
    describeRoute({
      operationId: 'getAllSnapshots',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaginatedSnapshotsSchema)) },
          },
          description: 'Paginated list of all snapshots',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'List all snapshots',
      tags: ['snapshots'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({
                    pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                    default: '1',
                  }),
                  (value) => Number.isFinite(Number(value)),
                  () => 'must be a finite number',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({
                      pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                      default: '100',
                    }),
                    (value) => Number.isFinite(Number(value)),
                    () => 'must be a finite number',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 200,
                () => 'must be <= 200',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          name: Type.Optional(Type.String({ examples: ['abc123'] })),
          sort: Type.Optional(
            Type.Union(
              [
                Type.Literal('name'),
                Type.Literal('state'),
                Type.Literal('lastUsedAt'),
                Type.Literal('createdAt'),
              ],
              { default: 'lastUsedAt' },
            ),
          ),
          order: Type.Optional(
            Type.Union([Type.Literal('asc'), Type.Literal('desc')], { default: 'desc' }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots',
    describeRoute({
      operationId: 'createSnapshot',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SnapshotDtoSchema)) },
          },
          description: 'The snapshot has been successfully created.',
        },
        '400': { description: 'Bad request - Snapshots with tag ":latest" are not allowed' },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Create a new snapshot',
      tags: ['snapshots'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateSnapshotSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshots/:id',
    describeRoute({
      operationId: 'getSnapshot',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SnapshotDtoSchema)) },
          },
          description: 'The snapshot',
        },
        '404': { description: 'Snapshot not found' },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get snapshot by ID or name',
      tags: ['snapshots'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/snapshots/:id',
    describeRoute({
      operationId: 'removeSnapshot',
      responses: { '200': { description: 'Snapshot has been deleted' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Delete snapshot',
      tags: ['snapshots'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshots/:id/build-logs',
    describeRoute({
      deprecated: true,
      description: 'This endpoint is deprecated. Use `getSnapshotBuildLogsUrl` instead.',
      operationId: 'getSnapshotBuildLogs',
      responses: { '200': { description: '' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get snapshot build logs',
      tags: ['snapshots'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          follow: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/snapshots/:id/build-logs-url',
    describeRoute({
      operationId: 'getSnapshotBuildLogsUrl',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(UrlSchema)) } },
          description: 'The snapshot build logs URL',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get snapshot build logs URL',
      tags: ['snapshots'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots/:id/activate',
    describeRoute({
      operationId: 'activateSnapshot',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SnapshotDtoSchema)) },
          },
          description: 'The snapshot has been successfully activated.',
        },
        '400': {
          description:
            'Bad request - Snapshot is already active, not in inactive state, or has associated snapshot runners',
        },
        '404': { description: 'Snapshot not found' },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Activate a snapshot',
      tags: ['snapshots'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/snapshots/:id/deactivate',
    describeRoute({
      operationId: 'deactivateSnapshot',
      responses: { '204': { description: 'The snapshot has been successfully deactivated.' } },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Deactivate a snapshot',
      tags: ['snapshots'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
