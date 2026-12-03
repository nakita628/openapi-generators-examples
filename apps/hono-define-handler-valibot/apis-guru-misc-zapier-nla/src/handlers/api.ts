import { Hono } from 'hono'
import {
  getApiV1CheckIndexHandler,
  getApiV1ConfigurationLinkIndexHandler,
  getApiV1ExposedIndexHandler,
  postApiV1ExposedExposedAppActionIdExecuteIndexHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v1/check/',
    getApiV1CheckIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/configuration-link/',
    getApiV1ConfigurationLinkIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v1/exposed/',
    getApiV1ExposedIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/api/v1/exposed/:exposed_app_action_id/execute/',
    postApiV1ExposedExposedAppActionIdExecuteIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
