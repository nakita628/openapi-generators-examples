import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const placeLookupHandler = new Hono().get(
  '/place-lookup/:place-lookupID/photo/:photoID/content',
  sValidator(
    'param',
    z.object({
      'place-lookupID': z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      photoID: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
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
  (c) => { throw new Error('Not implemented') },
)
