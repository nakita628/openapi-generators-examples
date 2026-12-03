import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UpdateUserExtensionsBodySchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      v.partial(
        v.object({
          id: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          login: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/users', sValidator('query', v.partial(v.object({ description: v.string() }))), (c) => { throw new Error('Not implemented') })
  .get(
    '/users/blocks',
    sValidator(
      'query',
      v.object({
        broadcaster_id: v.string(),
        first: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        after: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/users/blocks',
    sValidator(
      'query',
      v.object({
        target_user_id: v.string(),
        source_context: v.optional(v.picklist(['chat', 'whisper'])),
        reason: v.optional(v.picklist(['harassment', 'spam', 'other'])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/blocks', sValidator('query', v.object({ target_user_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .get('/users/extensions/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/users/extensions',
    sValidator('query', v.partial(v.object({ user_id: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/users/extensions', sValidator('json', UpdateUserExtensionsBodySchema), (c) => { throw new Error('Not implemented') })
