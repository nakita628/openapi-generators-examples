import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TagValueSchema,
  QuickConnectTypeSchema,
  UserQuickConnectConfigSchema,
  QueueQuickConnectConfigSchema,
  PhoneNumberQuickConnectConfigSchema,
} from '../components'

export const quickConnectsHandler = new Hono()
  .get(
    '/quick-connects/:InstanceId',
    sValidator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
    sValidator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(1000),
          )
          .exactOptional(),
        QuickConnectTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(QuickConnectTypeSchema).max(3),
          )
          .exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/quick-connects/:InstanceId',
    sValidator('param', z.object({ InstanceId: z.string().min(1).max(100) })),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z.string().min(1).max(127).meta({ description: 'The name of the quick connect.' }),
        Description: z
          .string()
          .min(1)
          .max(250)
          .meta({ description: 'The description of the quick connect.' })
          .exactOptional(),
        QuickConnectConfig: z
          .object({
            QuickConnectType: z
              .intersection(
                QuickConnectTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE). ',
                  }),
              )
              .exactOptional(),
            UserConfig: z
              .intersection(
                UserQuickConnectConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The user configuration. This is required only if QuickConnectType is USER.',
                  }),
              )
              .exactOptional(),
            QueueConfig: z
              .intersection(
                QueueQuickConnectConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The queue configuration. This is required only if QuickConnectType is QUEUE.',
                  }),
              )
              .exactOptional(),
            PhoneConfig: z
              .intersection(
                PhoneNumberQuickConnectConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The phone configuration. This is required only if QuickConnectType is PHONE_NUMBER.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains configuration settings for a quick connect.' }),
        Tags: z
          .record(z.string(), TagValueSchema)
          .meta({
            description:
              'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/quick-connects/:InstanceId/:QuickConnectId',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), QuickConnectId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/quick-connects/:InstanceId/:QuickConnectId',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), QuickConnectId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quick-connects/:InstanceId/:QuickConnectId/config',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), QuickConnectId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        QuickConnectConfig: z
          .object({
            QuickConnectType: z
              .intersection(
                QuickConnectTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The type of quick connect. In the Amazon Connect console, when you create a quick connect, you are prompted to assign one of the following types: Agent (USER), External (PHONE_NUMBER), or Queue (QUEUE). ',
                  }),
              )
              .exactOptional(),
            UserConfig: z
              .intersection(
                UserQuickConnectConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The user configuration. This is required only if QuickConnectType is USER.',
                  }),
              )
              .exactOptional(),
            QueueConfig: z
              .intersection(
                QueueQuickConnectConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The queue configuration. This is required only if QuickConnectType is QUEUE.',
                  }),
              )
              .exactOptional(),
            PhoneConfig: z
              .intersection(
                PhoneNumberQuickConnectConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The phone configuration. This is required only if QuickConnectType is PHONE_NUMBER.',
                  }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Contains configuration settings for a quick connect.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/quick-connects/:InstanceId/:QuickConnectId/name',
    sValidator(
      'param',
      z.object({ InstanceId: z.string().min(1).max(100), QuickConnectId: z.string() }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        Name: z
          .string()
          .min(1)
          .max(127)
          .meta({ description: 'The name of the quick connect.' })
          .exactOptional(),
        Description: z
          .string()
          .min(0)
          .max(250)
          .meta({ description: 'The description of the quick connect.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
