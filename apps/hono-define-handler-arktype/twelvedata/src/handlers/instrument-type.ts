import { Hono } from 'hono'
import { getInstrumentTypeHandler } from '../routes'

export const instrumentTypeHandler = new Hono().get(
  '/instrument_type',
  getInstrumentTypeHandler(async (c) => { throw new Error('Not implemented') }),
)
