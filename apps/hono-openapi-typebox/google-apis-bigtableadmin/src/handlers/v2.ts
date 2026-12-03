import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AppProfileSchema,
  BackupSchema,
  CheckConsistencyRequestSchema,
  CheckConsistencyResponseSchema,
  ClusterSchema,
  CopyBackupRequestSchema,
  CreateInstanceRequestSchema,
  CreateTableRequestSchema,
  DropRowRangeRequestSchema,
  EmptySchema,
  GenerateConsistencyTokenRequestSchema,
  GenerateConsistencyTokenResponseSchema,
  GetIamPolicyRequestSchema,
  ListAppProfilesResponseSchema,
  ListBackupsResponseSchema,
  ListClustersResponseSchema,
  ListHotTabletsResponseSchema,
  ListInstancesResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListTablesResponseSchema,
  LocationSchema,
  ModifyColumnFamiliesRequestSchema,
  OperationSchema,
  PolicySchema,
  RestoreTableRequestSchema,
  SetIamPolicyRequestSchema,
  TableSchema,
  TestIamPermissionsRequestSchema,
  TestIamPermissionsResponseSchema,
  UndeleteTableRequestSchema,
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

export const v2Handler = new Hono()
  .get(
    '/v2/:name',
    describeRoute({
      description: 'Gets information about a location.',
      operationId: 'bigtableadmin.projects.locations.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(LocationSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          view: Type.Optional(
            Type.Union([
              Type.Literal('VIEW_UNSPECIFIED'),
              Type.Literal('NAME_ONLY'),
              Type.Literal('SCHEMA_VIEW'),
              Type.Literal('REPLICATION_VIEW'),
              Type.Literal('ENCRYPTION_VIEW'),
              Type.Literal('STATS_VIEW'),
              Type.Literal('FULL'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/:name',
    describeRoute({
      description:
        'Updates a cluster within an instance. Note that UpdateCluster does not support updating cluster_config.cluster_autoscaling_config. In order to update it, you must use PartialUpdateCluster.',
      operationId: 'bigtableadmin.projects.instances.clusters.update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ClusterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/:name',
    describeRoute({
      description: 'Permanently deletes a specified table and all of its data.',
      operationId: 'bigtableadmin.projects.instances.tables.delete',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          ignoreWarnings: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/:name',
    describeRoute({
      description: 'Updates a specified table.',
      operationId: 'bigtableadmin.projects.instances.tables.patch',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          updateMask: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/:name/locations',
    describeRoute({
      description: 'Lists information about the supported locations for this service.',
      operationId: 'bigtableadmin.projects.locations.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListLocationsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          filter: Type.Optional(Type.String()),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/:name/operations',
    describeRoute({
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'bigtableadmin.operations.projects.operations.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListOperationsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
      tags: ['operations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          filter: Type.Optional(Type.String()),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/:name:cancel',
    describeRoute({
      description:
        "Starts asynchronous cancellation on a long-running operation. The server makes a best effort to cancel the operation, but success is not guaranteed. If the server doesn't support this method, it returns `google.rpc.Code.UNIMPLEMENTED`. Clients can use Operations.GetOperation or other methods to check whether the cancellation succeeded or whether the operation completed despite cancellation. On successful cancellation, the operation is not deleted; instead, it becomes an operation with an Operation.error value with a google.rpc.Status.code of 1, corresponding to `Code.CANCELLED`.",
      operationId: 'bigtableadmin.operations.cancel',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['operations'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/:name:checkConsistency',
    describeRoute({
      description:
        'Checks replication consistency based on a consistency token, that is, if replication has caught up based on the conditions specified in the token and the check request.',
      operationId: 'bigtableadmin.projects.instances.tables.checkConsistency',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CheckConsistencyResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CheckConsistencyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/:name:dropRowRange',
    describeRoute({
      description:
        'Permanently drop/delete a row range from a specified table. The request can specify whether to delete all rows in a table, or only those that match a particular prefix.',
      operationId: 'bigtableadmin.projects.instances.tables.dropRowRange',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(EmptySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(DropRowRangeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/:name:generateConsistencyToken',
    describeRoute({
      description:
        'Generates a consistency token for a Table, which can be used in CheckConsistency to check whether mutations to the table that finished before this call started have been replicated. The tokens will be available for 90 days.',
      operationId: 'bigtableadmin.projects.instances.tables.generateConsistencyToken',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GenerateConsistencyTokenResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GenerateConsistencyTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/:name:modifyColumnFamilies',
    describeRoute({
      description:
        'Performs a series of column family modifications on the specified table. Either all or none of the modifications will occur before this method returns, but data requests received prior to that point may see a table where only some modifications have taken effect.',
      operationId: 'bigtableadmin.projects.instances.tables.modifyColumnFamilies',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TableSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ModifyColumnFamiliesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/:name:undelete',
    describeRoute({
      description: 'Restores a specified table which was accidentally deleted.',
      operationId: 'bigtableadmin.projects.instances.tables.undelete',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ name: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UndeleteTableRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/:parent/appProfiles',
    describeRoute({
      description: 'Lists information about app profiles in an instance.',
      operationId: 'bigtableadmin.projects.instances.appProfiles.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListAppProfilesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ parent: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/:parent/appProfiles',
    describeRoute({
      description: 'Creates an app profile within an instance.',
      operationId: 'bigtableadmin.projects.instances.appProfiles.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AppProfileSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ parent: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          appProfileId: Type.Optional(Type.String()),
          ignoreWarnings: Type.Optional(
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
    validator('json', toStandardSchemaV1(AppProfileSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/:parent/backups',
    describeRoute({
      description: 'Lists Cloud Bigtable backups. Returns both completed and pending backups.',
      operationId: 'bigtableadmin.projects.instances.clusters.backups.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListBackupsResponseSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ parent: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          filter: Type.Optional(Type.String()),
          orderBy: Type.Optional(Type.String()),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/:parent/backups',
    describeRoute({
      description:
        'Starts creating a new Cloud Bigtable Backup. The returned backup long-running operation can be used to track creation of the backup. The metadata field type is CreateBackupMetadata. The response field type is Backup, if successful. Cancelling the returned operation will stop the creation and delete the backup.',
      operationId: 'bigtableadmin.projects.instances.clusters.backups.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ parent: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          backupId: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(BackupSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/:parent/backups:copy',
    describeRoute({
      description:
        'Copy a Cloud Bigtable backup to a new backup in the destination cluster located in the destination instance and project.',
      operationId: 'bigtableadmin.projects.instances.clusters.backups.copy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ parent: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CopyBackupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/:parent/clusters',
    describeRoute({
      description: 'Lists information about clusters in an instance.',
      operationId: 'bigtableadmin.projects.instances.clusters.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListClustersResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ parent: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          pageToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/:parent/clusters',
    describeRoute({
      description:
        'Creates a cluster within an instance. Note that exactly one of Cluster.serve_nodes and Cluster.cluster_config.cluster_autoscaling_config can be set. If serve_nodes is set to non-zero, then the cluster is manually scaled. If cluster_config.cluster_autoscaling_config is non-empty, then autoscaling is enabled.',
      operationId: 'bigtableadmin.projects.instances.clusters.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ parent: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          clusterId: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ClusterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/:parent/hotTablets',
    describeRoute({
      description:
        'Lists hot tablets in a cluster, within the time range provided. Hot tablets are ordered based on CPU usage.',
      operationId: 'bigtableadmin.projects.instances.clusters.hotTablets.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListHotTabletsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ parent: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          endTime: Type.Optional(Type.String()),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          startTime: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/:parent/instances',
    describeRoute({
      description: 'Lists information about instances in a project.',
      operationId: 'bigtableadmin.projects.instances.list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListInstancesResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ parent: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          pageToken: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/:parent/instances',
    describeRoute({
      description:
        'Create an instance within a project. Note that exactly one of Cluster.serve_nodes and Cluster.cluster_config.cluster_autoscaling_config can be set. If serve_nodes is set to non-zero, then the cluster is manually scaled. If cluster_config.cluster_autoscaling_config is non-empty, then autoscaling is enabled.',
      operationId: 'bigtableadmin.projects.instances.create',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.instance'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.cluster'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ parent: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateInstanceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/:parent/tables',
    describeRoute({
      description: 'Lists all tables served from a specified instance.',
      operationId: 'bigtableadmin.projects.instances.tables.list',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ListTablesResponseSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ parent: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageToken: Type.Optional(Type.String()),
          view: Type.Optional(
            Type.Union([
              Type.Literal('VIEW_UNSPECIFIED'),
              Type.Literal('NAME_ONLY'),
              Type.Literal('SCHEMA_VIEW'),
              Type.Literal('REPLICATION_VIEW'),
              Type.Literal('ENCRYPTION_VIEW'),
              Type.Literal('STATS_VIEW'),
              Type.Literal('FULL'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/:parent/tables',
    describeRoute({
      description:
        'Creates a new table in the specified instance. The table can be created with a full set of initial column families, specified in the request.',
      operationId: 'bigtableadmin.projects.instances.tables.create',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TableSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ parent: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(CreateTableRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/:parent/tables:restore',
    describeRoute({
      description:
        'Create a new table by restoring from a completed backup. The returned table long-running operation can be used to track the progress of the operation, and to cancel it. The metadata field type is RestoreTableMetadata. The response type is Table, if successful.',
      operationId: 'bigtableadmin.projects.instances.tables.restore',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ parent: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(RestoreTableRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/:resource:getIamPolicy',
    describeRoute({
      description:
        'Gets the access control policy for a Table resource. Returns an empty policy if the resource exists but does not have a policy set.',
      operationId: 'bigtableadmin.projects.instances.tables.getIamPolicy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PolicySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ resource: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(GetIamPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/:resource:setIamPolicy',
    describeRoute({
      description:
        'Sets the access control policy on a Table resource. Replaces any existing policy.',
      operationId: 'bigtableadmin.projects.instances.tables.setIamPolicy',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(PolicySchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ resource: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SetIamPolicyRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/:resource:testIamPermissions',
    describeRoute({
      description: 'Returns permissions that the caller has on the specified table resource.',
      operationId: 'bigtableadmin.projects.instances.tables.testIamPermissions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(TestIamPermissionsResponseSchema)),
            },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-bigtable.admin.table'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
      tags: ['projects'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ resource: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          '$.xgafv': Type.Optional(Type.Union([Type.Literal('1'), Type.Literal('2')])),
          access_token: Type.Optional(Type.String()),
          alt: Type.Optional(
            Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
          ),
          callback: Type.Optional(Type.String()),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          upload_protocol: Type.Optional(Type.String()),
          uploadType: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TestIamPermissionsRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
