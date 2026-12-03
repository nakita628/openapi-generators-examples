import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ResendFailedIPNRequestSchema } from '../components'

export const resendFailedIpnHandler = new Hono().post(
  '/resendFailedIPN',
  sValidator(
    'header',
    v.object({
      authorization: v.pipe(
        v.string(),
        v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      ),
    }),
  ),
  sValidator('json', ResendFailedIPNRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
