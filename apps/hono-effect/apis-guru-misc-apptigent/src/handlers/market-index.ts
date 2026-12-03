import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputMarketIndexSchema } from '../components'

export const marketIndexHandler = new Hono().post(
  '/MarketIndex',
  sValidator('json', Schema.toStandardSchemaV1(InputMarketIndexSchema)),
  (c) => { throw new Error('Not implemented') },
)
