import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EventSchema } from '../components'

export const _20140605Handler = new Hono().post(
  '/2014-06-05/events#x-amz-Client-Context',
  sValidator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-client-context': z.string(),
      'x-amz-client-context-encoding': z.string().exactOptional(),
    }),
  ),
  sValidator(
    'json',
    z.object({
      events: z.array(EventSchema).meta({ description: 'An array of Event JSON objects' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
