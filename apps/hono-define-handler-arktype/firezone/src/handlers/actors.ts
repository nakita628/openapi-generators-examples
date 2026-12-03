import { Hono } from 'hono'
import {
  getActorsActorIdExternalIdentitiesHandler,
  getActorsIdHandler,
  putActorsIdHandler,
  deleteActorsIdHandler,
  patchActorsIdHandler,
  getActorsActorIdClientTokensHandler,
  postActorsActorIdClientTokensHandler,
  deleteActorsActorIdClientTokensHandler,
  getActorsActorIdClientTokensIdHandler,
  deleteActorsActorIdClientTokensIdHandler,
  getActorsActorIdExternalIdentitiesIdHandler,
  deleteActorsActorIdExternalIdentitiesIdHandler,
  getActorsHandler,
  postActorsHandler,
} from '../routes'

export const actorsHandler = new Hono()
  .get(
    '/actors/:actor_id/external_identities',
    getActorsActorIdExternalIdentitiesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actors/:id',
    getActorsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/actors/:id',
    putActorsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/actors/:id',
    deleteActorsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/actors/:id',
    patchActorsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actors/:actor_id/client_tokens',
    getActorsActorIdClientTokensHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/actors/:actor_id/client_tokens',
    postActorsActorIdClientTokensHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/actors/:actor_id/client_tokens',
    deleteActorsActorIdClientTokensHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actors/:actor_id/client_tokens/:id',
    getActorsActorIdClientTokensIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/actors/:actor_id/client_tokens/:id',
    deleteActorsActorIdClientTokensIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actors/:actor_id/external_identities/:id',
    getActorsActorIdExternalIdentitiesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/actors/:actor_id/external_identities/:id',
    deleteActorsActorIdExternalIdentitiesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actors',
    getActorsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/actors',
    postActorsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
