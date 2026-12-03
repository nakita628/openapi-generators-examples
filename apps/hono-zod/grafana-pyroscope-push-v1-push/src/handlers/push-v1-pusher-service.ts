import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PushV1PushRequestSchema } from '../components'

export const pushV1PusherServiceHandler = new Hono().post(
  '/push.v1.PusherService/Push',
  sValidator(
    'header',
    z.object({
      'connect-protocol-version': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.literal(1),
        )
        .meta({ description: 'Define the version of the Connect protocol' }),
      'connect-timeout-ms': z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .meta({ description: 'Define the timeout, in ms' })
        .exactOptional(),
    }),
  ),
  sValidator('json', PushV1PushRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
