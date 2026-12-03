import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SendTransacSmsSchema } from '../components'

export const transactionalSmsHandler = new Hono()
  .post('/transactionalSMS/send', sValidator('json', SendTransacSmsSchema), (c) => { throw new Error('Not implemented') })
  .post('/transactionalSMS/sms', sValidator('json', SendTransacSmsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/transactionalSMS/statistics/aggregatedReport',
    sValidator(
      'query',
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        days: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        tag: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactionalSMS/statistics/events',
    sValidator(
      'query',
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        days: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        phoneNumber: z.string().exactOptional(),
        event: z
          .enum([
            'bounces',
            'hardBounces',
            'softBounces',
            'delivered',
            'sent',
            'accepted',
            'unsubscription',
            'replies',
            'blocked',
            'rejected',
            'skipped',
          ])
          .exactOptional(),
        tags: z.string().exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactionalSMS/statistics/reports',
    sValidator(
      'query',
      z.object({
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        days: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        tag: z.string().exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transactionalSMS/templates',
    sValidator(
      'query',
      z.object({
        limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64()).default(0n).exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
