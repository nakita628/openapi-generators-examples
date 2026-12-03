import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const notificatorHandler = new Hono()
  .post(
    '/notificator/:sellerId/changenotification/:skuId/inventory',
    sValidator(
      'param',
      z.object({ sellerId: z.string().default('seller123'), skuId: z.string().default('1234') }),
    ),
    sValidator(
      'query',
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/json'),
        'content-type': z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notificator/:sellerId/changenotification/:skuId/price',
    sValidator(
      'param',
      z.object({ sellerId: z.string().default('seller123'), skuId: z.string().default('1234') }),
    ),
    sValidator(
      'query',
      z.object({
        accountName: z.string().default('apiexamples'),
        environment: z.string().default('vtexcommercestable'),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
