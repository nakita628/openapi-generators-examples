import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const setChatDescriptionHandler = new Hono().post(
  '/setChatDescription',
  sValidator(
    'json',
    v.object({
      chat_id: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('New chat description, 0-255 characters')),
      ),
    }),
  ),
  sValidator(
    'form',
    v.object({
      chat_id: v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.string(),
        ]),
        v.description(
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
      ),
      description: v.optional(
        v.pipe(v.string(), v.description('New chat description, 0-255 characters')),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
