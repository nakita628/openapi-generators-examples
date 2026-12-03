import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  PoolSchema,
  PoolsDeleteRequestSchema,
  ReplicasDeleteRequestSchema,
  TemplateSchema,
} from '../components'

export const projectNameHandler = new Hono()
  .get(
    '/:projectName/zones/:zone/pools',
    sValidator('param', v.object({ projectName: v.string(), zone: v.string() })),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(1000),
            ),
            '500',
          ),
          v.metadata({ default: 500 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectName/zones/:zone/pools',
    sValidator('param', v.object({ projectName: v.string(), zone: v.string() })),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    ),
    sValidator('json', PoolSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:projectName/zones/:zone/pools/:poolName',
    sValidator(
      'param',
      v.object({ projectName: v.string(), zone: v.string(), poolName: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectName/zones/:zone/pools/:poolName',
    sValidator(
      'param',
      v.object({ projectName: v.string(), zone: v.string(), poolName: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    ),
    sValidator('json', PoolsDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:projectName/zones/:zone/pools/:poolName/replicas',
    sValidator(
      'param',
      v.object({ projectName: v.string(), zone: v.string(), poolName: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        maxResults: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(1000),
            ),
            '500',
          ),
          v.metadata({ default: 500 }),
        ),
        pageToken: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:projectName/zones/:zone/pools/:poolName/replicas/:replicaName',
    sValidator(
      'param',
      v.object({
        projectName: v.string(),
        zone: v.string(),
        poolName: v.string(),
        replicaName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectName/zones/:zone/pools/:poolName/replicas/:replicaName',
    sValidator(
      'param',
      v.object({
        projectName: v.string(),
        zone: v.string(),
        poolName: v.string(),
        replicaName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    ),
    sValidator('json', ReplicasDeleteRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectName/zones/:zone/pools/:poolName/replicas/:replicaName/restart',
    sValidator(
      'param',
      v.object({
        projectName: v.string(),
        zone: v.string(),
        poolName: v.string(),
        replicaName: v.string(),
      }),
    ),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectName/zones/:zone/pools/:poolName/resize',
    sValidator(
      'param',
      v.object({ projectName: v.string(), zone: v.string(), poolName: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
        numReplicas: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:projectName/zones/:zone/pools/:poolName/updateTemplate',
    sValidator(
      'param',
      v.object({ projectName: v.string(), zone: v.string(), poolName: v.string() }),
    ),
    sValidator(
      'query',
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    ),
    sValidator('json', TemplateSchema),
    (c) => { throw new Error('Not implemented') },
  )
