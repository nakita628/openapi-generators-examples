import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const setChatTitleHandler = new Hono().post(
  '/setChatTitle',
  sValidator(
    'json',
    v.object({
      chat_id: v.pipe(
        v.union([v.pipe(v.number(), v.integer()), v.string()]),
        v.description(
          'Unique identifier for the target chat or username of the target channel (in the format `@channelusername`)',
        ),
      ),
      title: v.pipe(v.string(), v.description('New chat title, 1-255 characters')),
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
      title: v.pipe(v.string(), v.description('New chat title, 1-255 characters')),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
