import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { TokenUploadPayloadSchema } from '../components'

export const uploadHandler = new Hono().post(
  '/upload',
  sValidator('query', type({ token: 'string' })),
  sValidator(
    'header',
    type({ 'content-range?': type('string').and(/^bytes [0-9]*-[0-9]*\/[0-9]*$/) }),
  ),
  sValidator('form', TokenUploadPayloadSchema),
  (c) => { throw new Error('Not implemented') },
)
