import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  PolicyDescriptorTypeSchema,
  TagSchema,
  TagKeyTypeSchema,
  ProvidedContextSchema,
} from '../components'

export const actionAssumeRoleHandler = new Hono()
  .get(
    '/#Action=AssumeRole',
    sValidator(
      'query',
      z.object({
        RoleArn: z
          .string()
          .regex(
            /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]+/,
          )
          .min(20)
          .max(2048),
        RoleSessionName: z
          .string()
          .regex(/[\w+=,.@-]*/)
          .min(2)
          .max(64),
        PolicyArns: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PolicyDescriptorTypeSchema),
          )
          .exactOptional(),
        Policy: z
          .string()
          .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .min(1)
          .max(2048)
          .exactOptional(),
        DurationSeconds: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(900).max(43200),
          )
          .exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TagSchema).max(50),
          )
          .exactOptional(),
        TransitiveTagKeys: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TagKeyTypeSchema).max(50),
          )
          .exactOptional(),
        ExternalId: z
          .string()
          .regex(/[\w+=,.@:\/-]*/)
          .min(2)
          .max(1224)
          .exactOptional(),
        SerialNumber: z
          .string()
          .regex(/[\w+=\/:,.@-]*/)
          .min(9)
          .max(256)
          .exactOptional(),
        TokenCode: z.string().regex(/[\d]*/).length(6).exactOptional(),
        SourceIdentity: z
          .string()
          .regex(/[\w+=,.@-]*/)
          .min(2)
          .max(64)
          .exactOptional(),
        ProvidedContexts: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(ProvidedContextSchema).max(5),
          )
          .exactOptional(),
        Action: z.literal('AssumeRole'),
        Version: z.literal('2011-06-15'),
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
  .post(
    '/#Action=AssumeRole',
    sValidator(
      'query',
      z.object({ Action: z.literal('AssumeRole'), Version: z.literal('2011-06-15') }),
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
