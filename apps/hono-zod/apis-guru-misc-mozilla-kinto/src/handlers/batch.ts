import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const batchHandler = new Hono().post(
  '/batch',
  sValidator(
    'json',
    z.object({
      defaults: z
        .object({
          body: z.record(z.string(), z.any()).exactOptional(),
          headers: z.record(z.string(), z.any()).exactOptional(),
          method: z
            .enum(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH'])
            .exactOptional(),
          path: z.string().regex(/^\//).exactOptional(),
        })
        .exactOptional(),
      requests: z.array(
        z.object({
          body: z.record(z.string(), z.any()).exactOptional(),
          headers: z.record(z.string(), z.any()).exactOptional(),
          method: z
            .enum(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH'])
            .exactOptional(),
          path: z.string().regex(/^\//),
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
