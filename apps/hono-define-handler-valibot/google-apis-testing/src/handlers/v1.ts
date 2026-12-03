import { Hono } from 'hono'
import {
  postV1ApplicationDetailServiceGetApkDetailsHandler,
  postV1ProjectsProjectIdTestMatricesHandler,
  getV1ProjectsProjectIdTestMatricesTestMatrixIdHandler,
  postV1ProjectsProjectIdTestMatricesTestMatrixIdCancelHandler,
  getV1TestEnvironmentCatalogEnvironmentTypeHandler,
} from '../routes'

export const v1Handler = new Hono()
  .post(
    '/v1/applicationDetailService/getApkDetails',
    postV1ApplicationDetailServiceGetApkDetailsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:projectId/testMatrices',
    postV1ProjectsProjectIdTestMatricesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/projects/:projectId/testMatrices/:testMatrixId',
    getV1ProjectsProjectIdTestMatricesTestMatrixIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/projects/:projectId/testMatrices/:testMatrixId:cancel',
    postV1ProjectsProjectIdTestMatricesTestMatrixIdCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/testEnvironmentCatalog/:environmentType',
    getV1TestEnvironmentCatalogEnvironmentTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
