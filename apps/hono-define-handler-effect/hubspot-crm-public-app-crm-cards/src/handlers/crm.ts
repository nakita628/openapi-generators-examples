import { Hono } from 'hono'
import {
  getCrmExtensionsCardsDev202609SampleResponseHandler,
  getCrmExtensionsCardsDev202609AppIdHandler,
  postCrmExtensionsCardsDev202609AppIdHandler,
  postCrmExtensionsCardsDev202609AppIdViewsMigrateHandler,
  getCrmExtensionsCardsDev202609AppIdCardIdHandler,
  deleteCrmExtensionsCardsDev202609AppIdCardIdHandler,
  patchCrmExtensionsCardsDev202609AppIdCardIdHandler,
} from '../routes'

export const crmHandler = new Hono()
  .get(
    '/crm/extensions/cards-dev/2026-09/sample-response',
    getCrmExtensionsCardsDev202609SampleResponseHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/extensions/cards-dev/2026-09/:appId',
    getCrmExtensionsCardsDev202609AppIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/extensions/cards-dev/2026-09/:appId',
    postCrmExtensionsCardsDev202609AppIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/crm/extensions/cards-dev/2026-09/:appId/views/migrate',
    postCrmExtensionsCardsDev202609AppIdViewsMigrateHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/crm/extensions/cards-dev/2026-09/:appId/:cardId',
    getCrmExtensionsCardsDev202609AppIdCardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/crm/extensions/cards-dev/2026-09/:appId/:cardId',
    deleteCrmExtensionsCardsDev202609AppIdCardIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/crm/extensions/cards-dev/2026-09/:appId/:cardId',
    patchCrmExtensionsCardsDev202609AppIdCardIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
