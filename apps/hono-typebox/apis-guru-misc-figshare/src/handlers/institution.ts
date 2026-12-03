import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const institutionHandler = new Hono().post(
  '/institution/hrfeed/upload',
  tbValidator(
    'form',
    Type.Object({
      hrfeed: Type.Optional(
        Type.String({ description: 'You can find an example in the Hr Feed section' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
