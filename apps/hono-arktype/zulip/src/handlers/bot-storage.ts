import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const botStorageHandler = new Hono()
  .get('/bot_storage', (c) => { throw new Error('Not implemented') })
  .put(
    '/bot_storage',
    sValidator(
      'form',
      type({
        storage: type({ '[string]': 'string' }).describe(
          "A JSON-encoded dictionary mapping string keys to string values\nthat will be added to the bot's storage.\n\nIf the bot's storage already has a specific key, then the value\nstored for that key will be updated for the new value.\n",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bot_storage',
    sValidator(
      'form',
      type({
        'keys?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            "A JSON-encoded list of keys to delete from the bot's storage.\n\nIf not provided, then all data that's stored for the bot is\ndeleted.\n",
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
