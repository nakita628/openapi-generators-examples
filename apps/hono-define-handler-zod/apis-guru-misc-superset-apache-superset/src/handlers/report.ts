import { Hono } from 'hono'
import {
  getReportIndexHandler,
  postReportIndexHandler,
  deleteReportIndexHandler,
  getReportInfoHandler,
  getReportRelatedColumnNameHandler,
  getReportPkHandler,
  putReportPkHandler,
  deleteReportPkHandler,
  getReportPkLogIndexHandler,
  getReportPkLogLogIdHandler,
} from '../routes'

export const reportHandler = new Hono()
  .get(
    '/report/',
    getReportIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/report/',
    postReportIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/report/',
    deleteReportIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/_info',
    getReportInfoHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/related/:column_name',
    getReportRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/:pk',
    getReportPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/report/:pk',
    putReportPkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/report/:pk',
    deleteReportPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/:pk/log/',
    getReportPkLogIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/report/:pk/log/:log_id',
    getReportPkLogLogIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
