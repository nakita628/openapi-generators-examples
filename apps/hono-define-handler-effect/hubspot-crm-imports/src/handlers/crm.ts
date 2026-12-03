import { Hono } from 'hono'
import {
  getCrmImports202609Handler,
  postCrmImports202609Handler,
  getCrmImports202609ImportIdHandler,
  postCrmImports202609ImportIdCancelHandler,
  getCrmImports202609ImportIdErrorsHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/imports/2026-09',
    getCrmImports202609Handler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/imports/2026-09',
    postCrmImports202609Handler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/imports/2026-09/:importId',
    getCrmImports202609ImportIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/imports/2026-09/:importId/cancel',
    postCrmImports202609ImportIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/imports/2026-09/:importId/errors',
    getCrmImports202609ImportIdErrorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
