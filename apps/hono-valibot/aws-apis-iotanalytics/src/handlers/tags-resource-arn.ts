import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagSchema } from '../components'

export const tagsResourceArnHandler = new Hono()
  .get(
    '/tags#resourceArn',
    sValidator(
      'query',
      v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)) }),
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
    '/tags#resourceArn',
    sValidator(
      'query',
      v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)) }),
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
    sValidator(
      'json',
      v.object({
        tags: v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(1), v.maxLength(50)),
          v.description('The new or modified tags for the resource.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
