import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const institutionHandler = new Hono().post(
  '/institution/hrfeed/upload',
  sValidator(
    'form',
    type({ 'hrfeed?': type('File').describe('You can find an example in the Hr Feed section') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
