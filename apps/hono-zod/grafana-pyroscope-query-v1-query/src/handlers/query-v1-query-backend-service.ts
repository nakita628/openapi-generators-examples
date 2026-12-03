import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { QueryV1InvokeRequestSchema } from '../components'

export const queryV1QueryBackendServiceHandler = new Hono().post(
  '/query.v1.QueryBackendService/Invoke',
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
  sValidator('json', QueryV1InvokeRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
