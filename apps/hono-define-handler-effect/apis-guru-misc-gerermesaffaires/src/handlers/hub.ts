import { Hono } from 'hono'
import {
  getHubBusinessGroupsIdMenusHandler,
  postHubDocumentsHandler,
  getHubMenusHandler,
  getHubMenusAllHandler,
  postHubPayslipsHandler,
  postHubSpacesSpaceIdDocumentsHandler,
  getHubSpacesSpaceIdMenusHandler,
  postHubSpacesSpaceIdPayslipsHandler,
} from '../routes'

export const hubHandler = new Hono()
  .get(
    '/hub/business-groups/:Id/menus',
    getHubBusinessGroupsIdMenusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hub/documents',
    postHubDocumentsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hub/menus',
    getHubMenusHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hub/menus/all',
    getHubMenusAllHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hub/payslips',
    postHubPayslipsHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hub/spaces/:spaceId/documents',
    postHubSpacesSpaceIdDocumentsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/hub/spaces/:spaceId/menus',
    getHubSpacesSpaceIdMenusHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hub/spaces/:spaceId/payslips',
    postHubSpacesSpaceIdPayslipsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
