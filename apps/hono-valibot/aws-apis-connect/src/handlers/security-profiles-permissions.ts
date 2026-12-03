import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const securityProfilesPermissionsHandler = new Hono().get(
  '/security-profiles-permissions/:InstanceId/:SecurityProfileId',
  sValidator(
    'param',
    v.object({
      SecurityProfileId: v.string(),
      InstanceId: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
    }),
  ),
  sValidator(
    'query',
    v.partial(
      v.object({
        nextToken: v.string(),
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(1000),
        ),
        MaxResults: v.string(),
        NextToken: v.string(),
      }),
    ),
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
