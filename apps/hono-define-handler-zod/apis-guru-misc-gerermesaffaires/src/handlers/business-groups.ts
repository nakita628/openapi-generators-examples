import { Hono } from 'hono'
import {
  getBusinessGroupsHandler,
  postBusinessGroupsHandler,
  patchBusinessGroupsHandler,
  getBusinessGroupsAllHandler,
  getBusinessGroupsIdHandler,
  getBusinessGroupsIdSpacesHandler,
  deleteBusinessGroupsIdSpacesSpaceIdHandler,
  postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpaceHandler,
  postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpacesHandler,
} from '../routes'

export const businessGroupsHandler = new Hono()
  .get(
    '/business-groups',
    getBusinessGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business-groups',
    postBusinessGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/business-groups',
    patchBusinessGroupsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/business-groups/all',
    getBusinessGroupsAllHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/business-groups/:id',
    getBusinessGroupsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/business-groups/:id/spaces',
    getBusinessGroupsIdSpacesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/business-groups/:id/spaces/:spaceId',
    deleteBusinessGroupsIdSpacesSpaceIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/business-groups/:id/spaces/:spaceId/legal-entities/:personId/customers/:folderId/guest-in-space',
    postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdGuestInSpaceHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/business-groups/:id/spaces/:spaceId/legal-entities/:personId/customers/:folderId/spaces',
    postBusinessGroupsIdSpacesSpaceIdLegalEntitiesPersonIdCustomersFolderIdSpacesHandler(
      async (c, { param, json }) => { throw new Error('Not implemented') },
    ),
  )
