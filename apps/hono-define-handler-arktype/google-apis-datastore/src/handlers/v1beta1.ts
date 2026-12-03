import { Hono } from 'hono'
import {
  postV1beta1ProjectsProjectIdExportHandler,
  postV1beta1ProjectsProjectIdImportHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .post(
    '/v1beta1/projects/:projectId:export',
    postV1beta1ProjectsProjectIdExportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta1/projects/:projectId:import',
    postV1beta1ProjectsProjectIdImportHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
