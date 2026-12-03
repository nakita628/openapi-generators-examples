import { Hono } from 'hono'
import {
  getV1NameHandler,
  putV1NameHandler,
  deleteV1NameHandler,
  patchV1NameHandler,
  getV1NameLocationsHandler,
  getV1NameOperationsHandler,
  postV1NameCancelHandler,
  postV1NameRunHandler,
  getV1ParentActionsHandler,
  getV1ParentAssetsHandler,
  postV1ParentAssetsHandler,
  getV1ParentAttributesHandler,
  postV1ParentAttributesHandler,
  getV1ParentContentHandler,
  postV1ParentContentHandler,
  getV1ParentContentitemsHandler,
  postV1ParentContentitemsHandler,
  getV1ParentDataAttributeBindingsHandler,
  postV1ParentDataAttributeBindingsHandler,
  getV1ParentDataScansHandler,
  postV1ParentDataScansHandler,
  getV1ParentDataTaxonomiesHandler,
  postV1ParentDataTaxonomiesHandler,
  getV1ParentEntitiesHandler,
  postV1ParentEntitiesHandler,
  getV1ParentEnvironmentsHandler,
  postV1ParentEnvironmentsHandler,
  getV1ParentJobsHandler,
  getV1ParentLakesHandler,
  postV1ParentLakesHandler,
  getV1ParentPartitionsHandler,
  postV1ParentPartitionsHandler,
  getV1ParentSessionsHandler,
  getV1ParentTasksHandler,
  postV1ParentTasksHandler,
  getV1ParentZonesHandler,
  postV1ParentZonesHandler,
  getV1ResourceGetIamPolicyHandler,
  postV1ResourceSetIamPolicyHandler,
  postV1ResourceTestIamPermissionsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/v1/:name',
    putV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/:name',
    deleteV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/locations',
    getV1NameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:name/operations',
    getV1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:cancel',
    postV1NameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:name:run',
    postV1NameRunHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/actions',
    getV1ParentActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/assets',
    getV1ParentAssetsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/assets',
    postV1ParentAssetsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/attributes',
    getV1ParentAttributesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/attributes',
    postV1ParentAttributesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/content',
    getV1ParentContentHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/content',
    postV1ParentContentHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/contentitems',
    getV1ParentContentitemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/contentitems',
    postV1ParentContentitemsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/dataAttributeBindings',
    getV1ParentDataAttributeBindingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/dataAttributeBindings',
    postV1ParentDataAttributeBindingsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/dataScans',
    getV1ParentDataScansHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/dataScans',
    postV1ParentDataScansHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/dataTaxonomies',
    getV1ParentDataTaxonomiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/dataTaxonomies',
    postV1ParentDataTaxonomiesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/entities',
    getV1ParentEntitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/entities',
    postV1ParentEntitiesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/environments',
    getV1ParentEnvironmentsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/environments',
    postV1ParentEnvironmentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/jobs',
    getV1ParentJobsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/lakes',
    getV1ParentLakesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/lakes',
    postV1ParentLakesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/partitions',
    getV1ParentPartitionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/partitions',
    postV1ParentPartitionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/sessions',
    getV1ParentSessionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/tasks',
    getV1ParentTasksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/tasks',
    postV1ParentTasksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/zones',
    getV1ParentZonesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:parent/zones',
    postV1ParentZonesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:resource:getIamPolicy',
    getV1ResourceGetIamPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resource:setIamPolicy',
    postV1ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/:resource:testIamPermissions',
    postV1ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
