import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SourceServerIDSchema, TagValueSchema } from '../components'

export const startTestHandler = new Hono().post(
  '/StartTest',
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
  sValidator(
    'json',
    v.object({
      sourceServerIDs: v.pipe(
        v.pipe(v.array(SourceServerIDSchema), v.minLength(1), v.maxLength(200)),
        v.description('Start Test for Source Server IDs.'),
      ),
      tags: v.optional(
        v.pipe(v.record(v.string(), TagValueSchema), v.description('Start Test by Tags.')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
