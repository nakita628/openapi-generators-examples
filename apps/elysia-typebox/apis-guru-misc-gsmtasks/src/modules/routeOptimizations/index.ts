import { Elysia, t } from 'elysia'
import {
  LocationSchema,
  LocationTypeEnumSchema,
  NullEnumSchema,
  ObjectiveEnumSchema,
  RouteOptimizationSerializerV2Schema,
  RouteOptimizationSerializerV2StateEnumSchema,
} from '../../components/schemas'
import { RouteOptimizationsModel } from './model'

export const routeOptimizations = new Elysia()
  .model({
    Location: LocationSchema,
    LocationTypeEnum: LocationTypeEnumSchema,
    NullEnum: NullEnumSchema,
    ObjectiveEnum: ObjectiveEnumSchema,
    RouteOptimizationSerializerV2: RouteOptimizationSerializerV2Schema,
    RouteOptimizationSerializerV2StateEnum: RouteOptimizationSerializerV2StateEnumSchema,
  })
  .get('/route_optimizations', ({ query }) => { throw new Error('Not implemented') }, {
    query: RouteOptimizationsModel.route_optimizations_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['route_optimizations'],
      operationId: 'route_optimizations_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/route_optimizations', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: RouteOptimizationsModel.route_optimizations_createQuery,
    body: 'RouteOptimizationSerializerV2',
    response: { 201: t.Void() },
    detail: {
      tags: ['route_optimizations'],
      operationId: 'route_optimizations_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/route_optimizations/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RouteOptimizationsModel.route_optimizations_retrieveParams,
    query: RouteOptimizationsModel.route_optimizations_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['route_optimizations'],
      operationId: 'route_optimizations_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/route_optimizations/:id/commit', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RouteOptimizationsModel.route_optimizations_commit_createParams,
    query: RouteOptimizationsModel.route_optimizations_commit_createQuery,
    body: 'RouteOptimizationSerializerV2',
    response: { 200: t.Void() },
    detail: {
      tags: ['route_optimizations'],
      operationId: 'route_optimizations_commit_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/route_optimizations/:id/results', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RouteOptimizationsModel.route_optimizations_results_retrieveParams,
    query: RouteOptimizationsModel.route_optimizations_results_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['route_optimizations'],
      operationId: 'route_optimizations_results_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/route_optimizations/:id/routes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: RouteOptimizationsModel.route_optimizations_routes_retrieveParams,
    query: RouteOptimizationsModel.route_optimizations_routes_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['route_optimizations'],
      operationId: 'route_optimizations_routes_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/route_optimizations/:id/routes', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RouteOptimizationsModel.route_optimizations_routes_createParams,
    query: RouteOptimizationsModel.route_optimizations_routes_createQuery,
    body: 'RouteOptimizationSerializerV2',
    response: { 200: t.Void() },
    detail: {
      tags: ['route_optimizations'],
      operationId: 'route_optimizations_routes_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/route_optimizations/:id/schedule', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: RouteOptimizationsModel.route_optimizations_schedule_createParams,
    query: RouteOptimizationsModel.route_optimizations_schedule_createQuery,
    body: 'RouteOptimizationSerializerV2',
    response: { 200: t.Void() },
    detail: {
      tags: ['route_optimizations'],
      operationId: 'route_optimizations_schedule_create',
      security: [{ tokenAuth: [] }],
    },
  })
