import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TokenUploadPayloadSchema } from '../components'

export const uploadHandler = new Hono().post(
  '/upload',
  sValidator('query', v.object({ token: v.string() })),
  sValidator(
    'header',
    v.partial(
      v.object({ 'content-range': v.pipe(v.string(), v.regex(/^bytes [0-9]*-[0-9]*\/[0-9]*$/)) }),
    ),
  ),
  sValidator('form', TokenUploadPayloadSchema),
  (c) => { throw new Error('Not implemented') },
)
