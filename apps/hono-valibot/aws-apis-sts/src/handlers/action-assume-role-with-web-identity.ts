import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PolicyDescriptorTypeSchema } from '../components'

export const actionAssumeRoleWithWebIdentityHandler = new Hono()
  .get(
    '/#Action=AssumeRoleWithWebIdentity',
    sValidator(
      'query',
      v.object({
        RoleArn: v.pipe(
          v.string(),
          v.regex(
            /[\u0009\u000A\u000D\u0020-\u007E\u0085\u00A0-\uD7FF\uE000-\uFFFD\u10000-\u10FFFF]+/,
          ),
          v.minCodePoints(20),
          v.maxCodePoints(2048),
        ),
        RoleSessionName: v.pipe(
          v.string(),
          v.regex(/[\w+=,.@-]*/),
          v.minCodePoints(2),
          v.maxCodePoints(64),
        ),
        WebIdentityToken: v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(20000)),
        ProviderId: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(2048))),
        PolicyArns: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(PolicyDescriptorTypeSchema),
          ),
        ),
        Policy: v.optional(
          v.pipe(
            v.string(),
            v.regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/),
            v.minCodePoints(1),
            v.maxCodePoints(2048),
          ),
        ),
        DurationSeconds: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 900, maximum: 43200 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(900),
            v.maxValue(43200),
          ),
        ),
        Action: v.literal('AssumeRoleWithWebIdentity'),
        Version: v.literal('2011-06-15'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=AssumeRoleWithWebIdentity',
    sValidator(
      'query',
      v.object({
        Action: v.literal('AssumeRoleWithWebIdentity'),
        Version: v.literal('2011-06-15'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
