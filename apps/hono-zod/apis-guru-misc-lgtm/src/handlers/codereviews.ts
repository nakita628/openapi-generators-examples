import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const codereviewsHandler = new Hono()
  .post(
    '/codereviews/:project-id',
    sValidator('param', z.object({ 'project-id': z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        base: z.string(),
        'external-id': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        'review-url': z.string().exactOptional(),
        'callback-url': z.string().exactOptional(),
        'callback-secret': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/codereviews/:review-id',
    sValidator('param', z.object({ 'review-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
