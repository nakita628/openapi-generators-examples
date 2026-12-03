import { Hono } from 'hono'
import { getTariffComponentsHandler, getTariffSlph0Handler } from '../routes'

export const tariffHandler = new Hono()
  .get(
    '/tariff/components',
    getTariffComponentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tariff/slph0',
    getTariffSlph0Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
