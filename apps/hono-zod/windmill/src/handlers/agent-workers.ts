import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const agentWorkersHandler = new Hono()
  .post(
    '/agent_workers/create_agent_token',
    sValidator(
      'json',
      z.object({ worker_group: z.string(), tags: z.array(z.string()), exp: z.int() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_workers/blacklist_token',
    sValidator(
      'json',
      z.object({
        token: z.string().meta({ description: 'The agent token to blacklist' }),
        expires_at: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Optional expiration date for the blacklist entry' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent_workers/remove_blacklist_token',
    sValidator(
      'json',
      z.object({
        token: z.string().meta({ description: 'The agent token to remove from blacklist' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent_workers/list_blacklisted_tokens',
    sValidator(
      'query',
      z.object({ include_expired: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/agent_workers/get_min_version', (c) => { throw new Error('Not implemented') })
