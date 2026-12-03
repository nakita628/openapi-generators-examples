import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const productHandler = new Hono().get(
  '/product/:epid',
  sValidator('param', z.object({ epid: z.string() })),
  sValidator('header', z.object({ 'x-ebay-c-marketplace-id': z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
