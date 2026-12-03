import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PoolSchema,
  PoolsDeleteRequestSchema,
  PoolsListResponseSchema,
  ReplicaSchema,
  ReplicasDeleteRequestSchema,
  ReplicasListResponseSchema,
  TemplateSchema,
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

export const projectNameHandler = new Hono()
  .get(
    '/:projectName/zones/:zone/pools',
    describeRoute({
      description: 'List all replica pools.',
      operationId: 'replicapool.pools.list',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(PoolsListResponseSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool.readonly'],
        },
      ],
      tags: ['pools'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectName: Type.String(), zone: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json', { default: 'json' })),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '500' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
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
    '/:projectName/zones/:zone/pools',
    describeRoute({
      description: 'Inserts a new replica pool.',
      operationId: 'replicapool.pools.insert',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(PoolSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool'],
        },
      ],
      tags: ['pools'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ projectName: Type.String(), zone: Type.String() })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json', { default: 'json' })),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PoolSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:projectName/zones/:zone/pools/:poolName',
    describeRoute({
      description: 'Gets information about a single replica pool.',
      operationId: 'replicapool.pools.get',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(PoolSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool.readonly'],
        },
      ],
      tags: ['pools'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ projectName: Type.String(), zone: Type.String(), poolName: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json', { default: 'json' })),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectName/zones/:zone/pools/:poolName',
    describeRoute({
      description: 'Deletes a replica pool.',
      operationId: 'replicapool.pools.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool'],
        },
      ],
      tags: ['pools'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ projectName: Type.String(), zone: Type.String(), poolName: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json', { default: 'json' })),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(PoolsDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:projectName/zones/:zone/pools/:poolName/replicas',
    describeRoute({
      description: 'Lists all replicas in a pool.',
      operationId: 'replicapool.replicas.list',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ReplicasListResponseSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool.readonly'],
        },
      ],
      tags: ['replicas'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ projectName: Type.String(), zone: Type.String(), poolName: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json', { default: 'json' })),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          maxResults: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '500' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 0,
                  () => 'must be >= 0',
                ),
                (value) => Number(value) <= 1000,
                () => 'must be <= 1000',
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
    '/:projectName/zones/:zone/pools/:poolName/replicas/:replicaName',
    describeRoute({
      description: 'Gets information about a specific replica.',
      operationId: 'replicapool.replicas.get',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ReplicaSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman.readonly'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool.readonly'],
        },
      ],
      tags: ['replicas'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectName: Type.String(),
          zone: Type.String(),
          poolName: Type.String(),
          replicaName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json', { default: 'json' })),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectName/zones/:zone/pools/:poolName/replicas/:replicaName',
    describeRoute({
      description: 'Deletes a replica from the pool.',
      operationId: 'replicapool.replicas.delete',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ReplicaSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool'],
        },
      ],
      tags: ['replicas'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectName: Type.String(),
          zone: Type.String(),
          poolName: Type.String(),
          replicaName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json', { default: 'json' })),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(ReplicasDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectName/zones/:zone/pools/:poolName/replicas/:replicaName/restart',
    describeRoute({
      description: 'Restarts a replica in a pool.',
      operationId: 'replicapool.replicas.restart',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(ReplicaSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool'],
        },
      ],
      tags: ['replicas'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          projectName: Type.String(),
          zone: Type.String(),
          poolName: Type.String(),
          replicaName: Type.String(),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json', { default: 'json' })),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectName/zones/:zone/pools/:poolName/resize',
    describeRoute({
      description:
        'Resize a pool. This is an asynchronous operation, and multiple overlapping resize requests can be made. Replica Pools will use the information from the last resize request.',
      operationId: 'replicapool.pools.resize',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(PoolSchema)) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool'],
        },
      ],
      tags: ['pools'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ projectName: Type.String(), zone: Type.String(), poolName: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json', { default: 'json' })),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
          numReplicas: Type.Optional(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectName/zones/:zone/pools/:poolName/updateTemplate',
    describeRoute({
      description: 'Update the template used by the pool.',
      operationId: 'replicapool.pools.updatetemplate',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/ndev.cloudman'],
          Oauth2c: ['https://www.googleapis.com/auth/ndev.cloudman'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/replicapool'],
          Oauth2c: ['https://www.googleapis.com/auth/replicapool'],
        },
      ],
      tags: ['pools'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ projectName: Type.String(), zone: Type.String(), poolName: Type.String() }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          alt: Type.Optional(Type.Literal('json', { default: 'json' })),
          fields: Type.Optional(Type.String()),
          key: Type.Optional(Type.String()),
          oauth_token: Type.Optional(Type.String()),
          prettyPrint: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          quotaUser: Type.Optional(Type.String()),
          userIp: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(TemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
