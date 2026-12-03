import { Hono } from 'hono'
import { getTechnicalIndicatorsHandler } from '../routes'

export const technicalIndicatorsHandler = new Hono().get(
  '/technical_indicators',
  getTechnicalIndicatorsHandler(async (c) => { throw new Error('Not implemented') }),
)
