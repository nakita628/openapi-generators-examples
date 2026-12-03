import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks/:webhookId',
    sValidator(
      'param',
      v.object({ webhookId: v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)) }),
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
    '/webhooks/:webhookId',
    sValidator(
      'param',
      v.object({ webhookId: v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)) }),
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
      v.partial(
        v.object({
          branchName: v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).\+/), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description(' The name for a branch that is part of an Amplify app. '),
          ),
          description: v.pipe(
            v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(1000)),
            v.description(' The description for a webhook. '),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhookId',
    sValidator(
      'param',
      v.object({ webhookId: v.pipe(v.string(), v.regex(/\(\?s\).*/), v.maxCodePoints(255)) }),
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
