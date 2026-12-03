import { Hono } from 'hono'
import {
  getV3EffectiveTagsHandler,
  getV3FoldersHandler,
  postV3FoldersHandler,
  getV3FoldersSearchHandler,
  getV3LiensHandler,
  postV3LiensHandler,
  getV3OrganizationsSearchHandler,
  getV3ProjectsHandler,
  postV3ProjectsHandler,
  getV3ProjectsSearchHandler,
  getV3TagBindingsHandler,
  postV3TagBindingsHandler,
  getV3TagKeysHandler,
  postV3TagKeysHandler,
  getV3TagKeysNamespacedHandler,
  getV3TagValuesHandler,
  postV3TagValuesHandler,
  getV3TagValuesNamespacedHandler,
  getV3NameHandler,
  deleteV3NameHandler,
  patchV3NameHandler,
  postV3NameMoveHandler,
  postV3NameUndeleteHandler,
  getV3ParentTagHoldsHandler,
  postV3ParentTagHoldsHandler,
  postV3ResourceGetIamPolicyHandler,
  postV3ResourceSetIamPolicyHandler,
  postV3ResourceTestIamPermissionsHandler,
} from '../routes'

export const v3Handler = new Hono()
  .get(
    '/v3/effectiveTags',
    getV3EffectiveTagsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/folders',
    getV3FoldersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/folders',
    postV3FoldersHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/folders:search',
    getV3FoldersSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/liens',
    getV3LiensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/liens',
    postV3LiensHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/organizations:search',
    getV3OrganizationsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/projects',
    getV3ProjectsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/projects',
    postV3ProjectsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/projects:search',
    getV3ProjectsSearchHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/tagBindings',
    getV3TagBindingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/tagBindings',
    postV3TagBindingsHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/tagKeys',
    getV3TagKeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/tagKeys',
    postV3TagKeysHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/tagKeys/namespaced',
    getV3TagKeysNamespacedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/tagValues',
    getV3TagValuesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/tagValues',
    postV3TagValuesHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/tagValues/namespaced',
    getV3TagValuesNamespacedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:name',
    getV3NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v3/:name',
    deleteV3NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v3/:name',
    patchV3NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:name:move',
    postV3NameMoveHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:name:undelete',
    postV3NameUndeleteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v3/:parent/tagHolds',
    getV3ParentTagHoldsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:parent/tagHolds',
    postV3ParentTagHoldsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:resource:getIamPolicy',
    postV3ResourceGetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:resource:setIamPolicy',
    postV3ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v3/:resource:testIamPermissions',
    postV3ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
