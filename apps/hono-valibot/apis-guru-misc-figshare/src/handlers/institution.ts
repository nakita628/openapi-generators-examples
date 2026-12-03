import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const institutionHandler = new Hono().post(
  '/institution/hrfeed/upload',
  sValidator(
    'form',
    v.partial(
      v.object({
        hrfeed: v.pipe(v.file(), v.description('You can find an example in the Hr Feed section')),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
