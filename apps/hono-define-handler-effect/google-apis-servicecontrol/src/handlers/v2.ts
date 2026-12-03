import { Hono } from 'hono'
import {
  postV2ServicesServiceNameCheckHandler,
  postV2ServicesServiceNameReportHandler,
} from '../routes'

export const v2Handler = new Hono()
  .post(
    '/v2/services/:serviceName:check',
    postV2ServicesServiceNameCheckHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/services/:serviceName:report',
    postV2ServicesServiceNameReportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
