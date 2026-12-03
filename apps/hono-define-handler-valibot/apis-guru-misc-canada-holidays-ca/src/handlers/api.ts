import { Hono } from 'hono'
import {
  getApiV1Handler,
  getApiV1HolidaysHandler,
  getApiV1HolidaysHolidayIdHandler,
  getApiV1ProvincesHandler,
  getApiV1ProvincesProvinceIdHandler,
  getApiV1SpecHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1',
    getApiV1Handler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/holidays',
    getApiV1HolidaysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/holidays/:holidayId',
    getApiV1HolidaysHolidayIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/provinces',
    getApiV1ProvincesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/provinces/:provinceId',
    getApiV1ProvincesProvinceIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/spec',
    getApiV1SpecHandler(async (c) => { throw new Error('Not implemented') }),
  )
