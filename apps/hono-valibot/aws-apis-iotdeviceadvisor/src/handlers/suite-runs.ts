import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const suiteRunsHandler = new Hono().get(
  '/suiteRuns',
  sValidator(
    'query',
    v.partial(
      v.object({
        suiteDefinitionId: v.pipe(v.string(), v.minCodePoints(12), v.maxCodePoints(36)),
        suiteDefinitionVersion: v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(255)),
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
        nextToken: v.pipe(v.string(), v.maxCodePoints(2000)),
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
