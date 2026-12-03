import { Hono } from 'hono'
import {
  getReportDefinitionReportIdHandler,
  putReportDefinitionReportIdHandler,
  deleteReportDefinitionReportIdHandler,
  getReportDefinitionHandler,
  postReportDefinitionHandler,
} from '../routes'

export const reportDefinitionHandler = new Hono()
  .get(
    '/reportDefinition/:reportId',
    getReportDefinitionReportIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/reportDefinition/:reportId',
    putReportDefinitionReportIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/reportDefinition/:reportId',
    deleteReportDefinitionReportIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/reportDefinition',
    getReportDefinitionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/reportDefinition',
    postReportDefinitionHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
