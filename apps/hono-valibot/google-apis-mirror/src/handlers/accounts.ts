import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AccountSchema } from '../components'

export const accountsHandler = new Hono().post(
  '/accounts/:userToken/:accountType/:accountName',
  sValidator(
    'param',
    v.object({ userToken: v.string(), accountType: v.string(), accountName: v.string() }),
  ),
  sValidator(
    'query',
    v.object({
      alt: v.optional(v.literal('json'), 'json'),
      fields: v.optional(v.string()),
      key: v.optional(v.string()),
      oauth_token: v.optional(v.string()),
      prettyPrint: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'true',
      ),
      quotaUser: v.optional(v.string()),
      userIp: v.optional(v.string()),
    }),
  ),
  sValidator('json', AccountSchema),
  (c) => { throw new Error('Not implemented') },
)
