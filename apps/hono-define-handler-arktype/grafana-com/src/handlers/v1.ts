import { Hono } from 'hono'
import {
  getV1AccesspoliciesHandler,
  postV1AccesspoliciesHandler,
  getV1AccesspoliciesConfigHandler,
  getV1AccesspoliciesIdHandler,
  postV1AccesspoliciesIdHandler,
  deleteV1AccesspoliciesIdHandler,
  getV1TokensHandler,
  postV1TokensHandler,
  getV1TokensIdHandler,
  postV1TokensIdHandler,
  deleteV1TokensIdHandler,
  getV1StacksHandler,
  postV1StacksHandler,
  postV1StacksCheckUrlHandler,
  getV1StacksIdOrSlugHandler,
  postV1StacksIdOrSlugHandler,
  deleteV1StacksIdOrSlugHandler,
  getV1StacksIdOrSlugConnectionsHandler,
  getV1StacksIdOrSlugReadinessHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/accesspolicies',
    getV1AccesspoliciesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accesspolicies',
    postV1AccesspoliciesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accesspolicies/config',
    getV1AccesspoliciesConfigHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/accesspolicies/:id',
    getV1AccesspoliciesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/accesspolicies/:id',
    postV1AccesspoliciesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/accesspolicies/:id',
    deleteV1AccesspoliciesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tokens',
    getV1TokensHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tokens',
    postV1TokensHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tokens/:id',
    getV1TokensIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tokens/:id',
    postV1TokensIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/tokens/:id',
    deleteV1TokensIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/stacks',
    getV1StacksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/stacks',
    postV1StacksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/stacks/checkUrl',
    postV1StacksCheckUrlHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/stacks/:idOrSlug',
    getV1StacksIdOrSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/stacks/:idOrSlug',
    postV1StacksIdOrSlugHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/stacks/:idOrSlug',
    deleteV1StacksIdOrSlugHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/stacks/:idOrSlug/connections',
    getV1StacksIdOrSlugConnectionsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/stacks/:idOrSlug/readiness',
    getV1StacksIdOrSlugReadinessHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
