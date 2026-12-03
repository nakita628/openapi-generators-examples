import { Hono } from 'hono'
import {
  putApplicationsApplicationAttributeGroupsAttributeGroupHandler,
  deleteApplicationsApplicationAttributeGroupsAttributeGroupHandler,
  getApplicationsApplicationResourcesResourceTypeResourceHandler,
  putApplicationsApplicationResourcesResourceTypeResourceHandler,
  deleteApplicationsApplicationResourcesResourceTypeResourceHandler,
  getApplicationsHandler,
  postApplicationsHandler,
  getApplicationsApplicationHandler,
  deleteApplicationsApplicationHandler,
  patchApplicationsApplicationHandler,
  getApplicationsApplicationAttributeGroupsHandler,
  getApplicationsApplicationResourcesHandler,
  getApplicationsApplicationAttributeGroupDetailsHandler,
} from '../routes'

export const applicationsHandler = new Hono()
  .put(
    '/applications/:application/attribute-groups/:attributeGroup',
    putApplicationsApplicationAttributeGroupsAttributeGroupHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/applications/:application/attribute-groups/:attributeGroup',
    deleteApplicationsApplicationAttributeGroupsAttributeGroupHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/applications/:application/resources/:resourceType/:resource',
    getApplicationsApplicationResourcesResourceTypeResourceHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/applications/:application/resources/:resourceType/:resource',
    putApplicationsApplicationResourcesResourceTypeResourceHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/applications/:application/resources/:resourceType/:resource',
    deleteApplicationsApplicationResourcesResourceTypeResourceHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/applications',
    getApplicationsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/applications',
    postApplicationsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/applications/:application',
    getApplicationsApplicationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/applications/:application',
    deleteApplicationsApplicationHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/applications/:application',
    patchApplicationsApplicationHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/applications/:application/attribute-groups',
    getApplicationsApplicationAttributeGroupsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/applications/:application/resources',
    getApplicationsApplicationResourcesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/applications/:application/attribute-group-details',
    getApplicationsApplicationAttributeGroupDetailsHandler(
      async (c, { param, query, header }) => { throw new Error('Not implemented') },
    ),
  )
