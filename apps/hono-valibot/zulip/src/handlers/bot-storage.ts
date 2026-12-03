import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const botStorageHandler = new Hono()
  .get('/bot_storage', (c) => { throw new Error('Not implemented') })
  .put(
    '/bot_storage',
    sValidator(
      'form',
      v.object({
        storage: v.pipe(
          v.record(v.string(), v.string()),
          v.description(
            "A JSON-encoded dictionary mapping string keys to string values\nthat will be added to the bot's storage.\n\nIf the bot's storage already has a specific key, then the value\nstored for that key will be updated for the new value.\n",
          ),
          v.metadata({ examples: [{ foo: 'bar' }] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bot_storage',
    sValidator(
      'form',
      v.partial(
        v.object({
          keys: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.string()),
            ),
            v.description(
              "A JSON-encoded list of keys to delete from the bot's storage.\n\nIf not provided, then all data that's stored for the bot is\ndeleted.\n",
            ),
            v.metadata({ examples: [['foo']] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
