import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { InputFileSchema } from '../components'

export const setChatPhotoHandler = new Hono().post(
  '/setChatPhoto',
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
      photo: InputFileSchema,
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
