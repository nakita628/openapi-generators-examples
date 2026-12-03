import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          content: { '*/*': { schema: resolver(PoolsListResponseSchema) } },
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
    validator('param', z.object({ projectName: z.string(), zone: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .default(500)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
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
          content: { '*/*': { schema: resolver(PoolSchema) } },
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
    validator('param', z.object({ projectName: z.string(), zone: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', PoolSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:projectName/zones/:zone/pools/:poolName',
    describeRoute({
      description: 'Gets information about a single replica pool.',
      operationId: 'replicapool.pools.get',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(PoolSchema) } },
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
      z.object({ projectName: z.string(), zone: z.string(), poolName: z.string() }),
    ),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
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
      z.object({ projectName: z.string(), zone: z.string(), poolName: z.string() }),
    ),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', PoolsDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:projectName/zones/:zone/pools/:poolName/replicas',
    describeRoute({
      description: 'Lists all replicas in a pool.',
      operationId: 'replicapool.replicas.list',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(ReplicasListResponseSchema) } },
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
      z.object({ projectName: z.string(), zone: z.string(), poolName: z.string() }),
    ),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(1000),
          )
          .default(500)
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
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
          content: { '*/*': { schema: resolver(ReplicaSchema) } },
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
      z.object({
        projectName: z.string(),
        zone: z.string(),
        poolName: z.string(),
        replicaName: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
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
          content: { '*/*': { schema: resolver(ReplicaSchema) } },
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
      z.object({
        projectName: z.string(),
        zone: z.string(),
        poolName: z.string(),
        replicaName: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', ReplicasDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectName/zones/:zone/pools/:poolName/replicas/:replicaName/restart',
    describeRoute({
      description: 'Restarts a replica in a pool.',
      operationId: 'replicapool.replicas.restart',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(ReplicaSchema) } },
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
      z.object({
        projectName: z.string(),
        zone: z.string(),
        poolName: z.string(),
        replicaName: z.string(),
      }),
    ),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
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
          content: { '*/*': { schema: resolver(PoolSchema) } },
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
      z.object({ projectName: z.string(), zone: z.string(), poolName: z.string() }),
    ),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        numReplicas: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
      z.object({ projectName: z.string(), zone: z.string(), poolName: z.string() }),
    ),
    validator(
      'query',
      z.object({
        alt: z.literal('json').default('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().default(true).exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', TemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
