import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { QueryV1QueryRequestSchema } from '../components'

export const queryV1QueryFrontendServiceHandler = new Hono().post(
  '/query.v1.QueryFrontendService/Query',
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
  sValidator('json', QueryV1QueryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
