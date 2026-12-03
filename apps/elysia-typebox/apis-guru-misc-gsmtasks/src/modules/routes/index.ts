import { Elysia, t } from 'elysia'
import {
  LocationSchema,
  LocationTypeEnumSchema,
  PatchedRouteSchema,
  RouteSchema,
} from '../../components/schemas'
import { RoutesModel } from './model'

export const routes = new Elysia()
  .model({
    Location: LocationSchema,
    LocationTypeEnum: LocationTypeEnumSchema,
    PatchedRoute: PatchedRouteSchema,
    Route: RouteSchema,
  })
  .get('/routes', ({ query }) => { throw new Error('Not implemented') }, {
    query: RoutesModel.routes_listQuery,
    response: { 200: t.Void() },
    detail: { tags: ['routes'], operationId: 'routes_list', security: [{ tokenAuth: [] }] },
  })
  .post('/routes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Route',
    response: { 201: t.Void() },
    detail: { tags: ['routes'], operationId: 'routes_create', security: [{ tokenAuth: [] }] },
  })
  .get('/routes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RoutesModel.routes_retrieveParams,
    response: { 200: t.Void() },
    detail: { tags: ['routes'], operationId: 'routes_retrieve', security: [{ tokenAuth: [] }] },
  })
  .put('/routes/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RoutesModel.routes_updateParams,
    body: 'Route',
    response: { 200: t.Void() },
    detail: { tags: ['routes'], operationId: 'routes_update', security: [{ tokenAuth: [] }] },
  })
  .delete('/routes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: RoutesModel.routes_destroyParams,
    response: { 204: t.Void() },
    detail: { tags: ['routes'], operationId: 'routes_destroy', security: [{ tokenAuth: [] }] },
  })
  .patch('/routes/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: RoutesModel.routes_partial_updateParams,
    body: 'PatchedRoute',
    response: { 200: t.Void() },
    detail: {
      tags: ['routes'],
      operationId: 'routes_partial_update',
      security: [{ tokenAuth: [] }],
    },
  })
