import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ServerErrorSchema } from '../components'

export const serverErrorHandler = new Hono().post(
  '/server-error',
  sValidator(
    'header',
    z.object({
      'cache-control': z.string().exactOptional(),
      'user-agent': z.string(),
      'x-bunq-language': z.string().exactOptional(),
      'x-bunq-region': z.string().exactOptional(),
      'x-bunq-client-request-id': z.string().exactOptional(),
      'x-bunq-geolocation': z.string().exactOptional(),
      'x-bunq-client-authentication': z.string(),
    }),
  ),
  sValidator('json', ServerErrorSchema),
  (c) => { throw new Error('Not implemented') },
)
