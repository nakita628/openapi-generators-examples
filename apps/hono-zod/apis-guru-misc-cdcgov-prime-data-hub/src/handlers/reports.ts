import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const reportsHandler = new Hono().post(
  '/reports',
  sValidator(
    'query',
    z.object({
      client: z.string(),
      option: z
        .enum([
          'ValidatePayload',
          'CheckConnections',
          'SendImmediately',
          'SkipSend',
          'SkipInvalidItems',
        ])
        .exactOptional(),
      default: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
      routeTo: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
