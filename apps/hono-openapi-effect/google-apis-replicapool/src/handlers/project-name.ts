import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  PoolSchema,
  PoolsDeleteRequestSchema,
  PoolsListResponseSchema,
  ReplicaSchema,
  ReplicasDeleteRequestSchema,
  ReplicasListResponseSchema,
  TemplateSchema,
} from '../components'

export const projectNameHandler = new Hono()
  .get(
    '/:projectName/zones/:zone/pools',
    describeRoute({
      description: 'List all replica pools.',
      operationId: 'replicapool.pools.list',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(PoolsListResponseSchema)) },
          },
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
      Schema.toStandardSchemaV1(Schema.Struct({ projectName: Schema.String, zone: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(500))),
          pageToken: Schema.optionalKey(Schema.String),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(PoolSchema)) } },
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
      Schema.toStandardSchemaV1(Schema.Struct({ projectName: Schema.String, zone: Schema.String })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PoolSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:projectName/zones/:zone/pools/:poolName',
    describeRoute({
      description: 'Gets information about a single replica pool.',
      operationId: 'replicapool.pools.get',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(PoolSchema)) } },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectName: Schema.String, zone: Schema.String, poolName: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectName: Schema.String, zone: Schema.String, poolName: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(PoolsDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:projectName/zones/:zone/pools/:poolName/replicas',
    describeRoute({
      description: 'Lists all replicas in a pool.',
      operationId: 'replicapool.replicas.list',
      responses: {
        '200': {
          content: {
            '*/*': { schema: resolver(Schema.toStandardSchemaV1(ReplicasListResponseSchema)) },
          },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectName: Schema.String, zone: Schema.String, poolName: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          maxResults: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(500))),
          pageToken: Schema.optionalKey(Schema.String),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ReplicaSchema)) } },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectName: Schema.String,
          zone: Schema.String,
          poolName: Schema.String,
          replicaName: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ReplicaSchema)) } },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectName: Schema.String,
          zone: Schema.String,
          poolName: Schema.String,
          replicaName: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ReplicasDeleteRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectName/zones/:zone/pools/:poolName/replicas/:replicaName/restart',
    describeRoute({
      description: 'Restarts a replica in a pool.',
      operationId: 'replicapool.replicas.restart',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ReplicaSchema)) } },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          projectName: Schema.String,
          zone: Schema.String,
          poolName: Schema.String,
          replicaName: Schema.String,
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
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
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(PoolSchema)) } },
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectName: Schema.String, zone: Schema.String, poolName: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
          numReplicas: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ projectName: Schema.String, zone: Schema.String, poolName: Schema.String }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          alt: Schema.Literal('json').pipe(Schema.withDecodingDefaultType(Effect.succeed('json'))),
          fields: Schema.optionalKey(Schema.String),
          key: Schema.optionalKey(Schema.String),
          oauth_token: Schema.optionalKey(Schema.String),
          prettyPrint: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          quotaUser: Schema.optionalKey(Schema.String),
          userIp: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(TemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
