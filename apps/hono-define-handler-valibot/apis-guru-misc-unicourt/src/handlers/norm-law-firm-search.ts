import { Hono } from 'hono'
import {
  getNormLawFirmSearchHandler,
  getNormLawFirmSearchNormLawFirmSearchIdHandler,
} from '../routes'

export const normLawFirmSearchHandler = new Hono()
  .get(
    '/normLawFirmSearch',
    getNormLawFirmSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/normLawFirmSearch/:normLawFirmSearchId',
    getNormLawFirmSearchNormLawFirmSearchIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
