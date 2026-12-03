import { Hono } from 'hono'
import { getCurrenciesHandler, getCurrenciesIdHandler } from '../routes'

export const currenciesHandler = new Hono()
  .get(
    '/currencies',
    getCurrenciesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/currencies/:id',
    getCurrenciesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
