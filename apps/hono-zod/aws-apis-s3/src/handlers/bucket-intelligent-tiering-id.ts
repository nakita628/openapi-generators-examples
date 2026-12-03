import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const bucketIntelligentTieringIdHandler = new Hono()
  .get(
    '/:Bucket#intelligent-tiering&id',
    sValidator('param', z.object({ Bucket: z.string() })),
    sValidator(
      'query',
      z.object({ id: z.string(), 'intelligent-tiering': z.stringbool().pipe(z.literal(true)) }),
    ),
    sValidator('header', z.object({ 'x-amz-security-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:Bucket#intelligent-tiering&id',
    sValidator('param', z.object({ Bucket: z.string() })),
    sValidator(
      'query',
      z.object({ id: z.string(), 'intelligent-tiering': z.stringbool().pipe(z.literal(true)) }),
    ),
    sValidator('header', z.object({ 'x-amz-security-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:Bucket#intelligent-tiering&id',
    sValidator('param', z.object({ Bucket: z.string() })),
    sValidator(
      'query',
      z.object({ id: z.string(), 'intelligent-tiering': z.stringbool().pipe(z.literal(true)) }),
    ),
    sValidator('header', z.object({ 'x-amz-security-token': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
