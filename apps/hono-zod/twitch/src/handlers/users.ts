import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UpdateUserExtensionsBodySchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      z.object({
        id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        login: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users',
    sValidator('query', z.object({ description: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/blocks',
    sValidator(
      'query',
      z.object({
        broadcaster_id: z.string(),
        first: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        after: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/blocks',
    sValidator(
      'query',
      z.object({
        target_user_id: z.string(),
        source_context: z.enum(['chat', 'whisper']).exactOptional(),
        reason: z.enum(['harassment', 'spam', 'other']).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/blocks', sValidator('query', z.object({ target_user_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get('/users/extensions/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/extensions',
    sValidator('query', z.object({ user_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/users/extensions', sValidator('json', UpdateUserExtensionsBodySchema), (c) => { throw new Error('Not implemented') })
