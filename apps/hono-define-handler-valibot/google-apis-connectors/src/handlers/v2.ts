import { Hono } from 'hono'
import {
  postV2ConnectionExecuteSqlQueryHandler,
  postV2EntityTypeEntitiesDeleteEntitiesWithConditionsHandler,
  postV2EntityTypeEntitiesUpdateEntitiesWithConditionsHandler,
  getV2NameHandler,
  deleteV2NameHandler,
  patchV2NameHandler,
  postV2NameExecuteHandler,
  getV2ParentActionsHandler,
  getV2ParentEntitiesHandler,
  postV2ParentEntitiesHandler,
  getV2ParentEntityTypesHandler,
} from '../routes'

export const v2Handler = new Hono()
  .post(
    '/v2/:connection:executeSqlQuery',
    postV2ConnectionExecuteSqlQueryHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:entityType/entities:deleteEntitiesWithConditions',
    postV2EntityTypeEntitiesDeleteEntitiesWithConditionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:entityType/entities:updateEntitiesWithConditions',
    postV2EntityTypeEntitiesUpdateEntitiesWithConditionsHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/v2/:name',
    getV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v2/:name',
    deleteV2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v2/:name',
    patchV2NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:name:execute',
    postV2NameExecuteHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/actions',
    getV2ParentActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/entities',
    getV2ParentEntitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2/:parent/entities',
    postV2ParentEntitiesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2/:parent/entityTypes',
    getV2ParentEntityTypesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
