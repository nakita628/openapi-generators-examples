import { Hono } from 'hono'
import {
  getV1ReportHandler,
  postV1ReportHandler,
  getV1ReportIdHandler,
  putV1ReportIdHandler,
  deleteV1ReportIdHandler,
  getV1SloHandler,
  postV1SloHandler,
  getV1SloIdHandler,
  putV1SloIdHandler,
  deleteV1SloIdHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/report',
    getV1ReportHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/report',
    postV1ReportHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/report/:id',
    getV1ReportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/report/:id',
    putV1ReportIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/report/:id',
    deleteV1ReportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/slo',
    getV1SloHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/slo',
    postV1SloHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/slo/:id',
    getV1SloIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/slo/:id',
    putV1SloIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/slo/:id',
    deleteV1SloIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
