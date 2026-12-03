import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  PoolSchema,
  PoolsDeleteRequestSchema,
  ReplicasDeleteRequestSchema,
  TemplateSchema,
} from '../components'

export const projectNameHandler = new Hono()
  .get(
    '/:projectName/zones/:zone/pools',
    sValidator('param', z.object({ projectName: z.string(), zone: z.string() })),
    sValidator(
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
    sValidator('param', z.object({ projectName: z.string(), zone: z.string() })),
    sValidator(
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
    sValidator('json', PoolSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:projectName/zones/:zone/pools/:poolName',
    sValidator(
      'param',
      z.object({ projectName: z.string(), zone: z.string(), poolName: z.string() }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ projectName: z.string(), zone: z.string(), poolName: z.string() }),
    ),
    sValidator(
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
    sValidator('json', PoolsDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:projectName/zones/:zone/pools/:poolName/replicas',
    sValidator(
      'param',
      z.object({ projectName: z.string(), zone: z.string(), poolName: z.string() }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        projectName: z.string(),
        zone: z.string(),
        poolName: z.string(),
        replicaName: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        projectName: z.string(),
        zone: z.string(),
        poolName: z.string(),
        replicaName: z.string(),
      }),
    ),
    sValidator(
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
    sValidator('json', ReplicasDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectName/zones/:zone/pools/:poolName/replicas/:replicaName/restart',
    sValidator(
      'param',
      z.object({
        projectName: z.string(),
        zone: z.string(),
        poolName: z.string(),
        replicaName: z.string(),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ projectName: z.string(), zone: z.string(), poolName: z.string() }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({ projectName: z.string(), zone: z.string(), poolName: z.string() }),
    ),
    sValidator(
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
    sValidator('json', TemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
