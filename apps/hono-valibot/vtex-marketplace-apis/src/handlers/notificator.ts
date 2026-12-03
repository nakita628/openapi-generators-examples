import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const notificatorHandler = new Hono()
  .post(
    '/notificator/:sellerId/changenotification/:skuId/inventory',
    sValidator(
      'param',
      v.object({
        sellerId: v.optional(v.string(), 'seller123'),
        skuId: v.optional(v.string(), '1234'),
      }),
    ),
    sValidator(
      'query',
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/json'),
        'content-type': v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notificator/:sellerId/changenotification/:skuId/price',
    sValidator(
      'param',
      v.object({
        sellerId: v.optional(v.string(), 'seller123'),
        skuId: v.optional(v.string(), '1234'),
      }),
    ),
    sValidator(
      'query',
      v.object({
        accountName: v.optional(v.string(), 'apiexamples'),
        environment: v.optional(v.string(), 'vtexcommercestable'),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
