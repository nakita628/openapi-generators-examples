import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const agentWorkersHandler = new Hono()
  .post(
    '/agent_workers/create_agent_token',
    sValidator(
      'json',
      v.object({
        worker_group: v.string(),
        tags: v.array(v.string()),
        exp: v.pipe(v.number(), v.integer()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_workers/blacklist_token',
    sValidator(
      'json',
      v.object({
        token: v.pipe(v.string(), v.description('The agent token to blacklist')),
        expires_at: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Optional expiration date for the blacklist entry'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_workers/remove_blacklist_token',
    sValidator(
      'json',
      v.object({
        token: v.pipe(v.string(), v.description('The agent token to remove from blacklist')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent_workers/list_blacklisted_tokens',
    sValidator(
      'query',
      v.object({
        include_expired: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/agent_workers/get_min_version', (c) => { throw new Error('Not implemented') })
