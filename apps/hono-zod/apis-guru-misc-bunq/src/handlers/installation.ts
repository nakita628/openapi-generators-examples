import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { InstallationSchema } from '../components'

export const installationHandler = new Hono()
  .get(
    '/installation',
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
  .post(
    '/installation',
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
    sValidator('json', InstallationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/installation/:installationID/server-public-key',
    sValidator(
      'param',
      z.object({
        installationID: z.preprocess(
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
  .get(
    '/installation/:itemId',
    sValidator(
      'param',
      z.object({
        itemId: z.preprocess(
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
