import { Elysia, t } from 'elysia'
import {
  LocationSchema,
  LocationTypeEnumSchema,
  PatchedTimeLocationFeatureSchema,
  TimeLocationFeatureSchema,
  TimeLocationStateEnumSchema,
} from '../../components/schemas'
import { TimeLocationFeaturesModel } from './model'

export const timeLocationFeatures = new Elysia()
  .model({
    Location: LocationSchema,
    LocationTypeEnum: LocationTypeEnumSchema,
    PatchedTimeLocationFeature: PatchedTimeLocationFeatureSchema,
    TimeLocationFeature: TimeLocationFeatureSchema,
    TimeLocationStateEnum: TimeLocationStateEnumSchema,
  })
  .get('/time_location_features', ({ query }) => { throw new Error('Not implemented') }, {
    query: TimeLocationFeaturesModel.time_location_features_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['time_location_features'],
      operationId: 'time_location_features_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .post('/time_location_features', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TimeLocationFeaturesModel.time_location_features_createQuery,
    body: 'TimeLocationFeature',
    response: { 201: t.Void() },
    detail: {
      tags: ['time_location_features'],
      operationId: 'time_location_features_create',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/time_location_features/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TimeLocationFeaturesModel.time_location_features_retrieveParams,
    query: TimeLocationFeaturesModel.time_location_features_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['time_location_features'],
      operationId: 'time_location_features_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
  .put('/time_location_features/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TimeLocationFeaturesModel.time_location_features_updateParams,
    query: TimeLocationFeaturesModel.time_location_features_updateQuery,
    body: 'TimeLocationFeature',
    response: { 200: t.Void() },
    detail: {
      tags: ['time_location_features'],
      operationId: 'time_location_features_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .delete('/time_location_features/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TimeLocationFeaturesModel.time_location_features_destroyParams,
    query: TimeLocationFeaturesModel.time_location_features_destroyQuery,
    response: { 204: t.Void() },
    detail: {
      tags: ['time_location_features'],
      operationId: 'time_location_features_destroy',
      security: [{ tokenAuth: [] }],
    },
  })
  .patch('/time_location_features/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TimeLocationFeaturesModel.time_location_features_partial_updateParams,
    query: TimeLocationFeaturesModel.time_location_features_partial_updateQuery,
    body: 'PatchedTimeLocationFeature',
    response: { 200: t.Void() },
    detail: {
      tags: ['time_location_features'],
      operationId: 'time_location_features_partial_update',
      security: [{ tokenAuth: [] }],
    },
  })
