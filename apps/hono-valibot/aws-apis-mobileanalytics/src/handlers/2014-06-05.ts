import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { EventSchema } from '../components'

export const _20140605Handler = new Hono().post(
  '/2014-06-05/events#x-amz-Client-Context',
  sValidator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-client-context': v.string(),
      'x-amz-client-context-encoding': v.optional(v.string()),
    }),
  ),
  sValidator(
    'json',
    v.object({
      events: v.pipe(v.array(EventSchema), v.description('An array of Event JSON objects')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
