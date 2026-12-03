import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagSchema } from '../components'

export const tagsResourceArnHandler = new Hono()
  .get(
    '/tags#resourceArn',
    sValidator(
      'query',
      v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)) }),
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
      v.object({ resourceArn: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)) }),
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
        Tags: v.pipe(
          v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
          v.description(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
