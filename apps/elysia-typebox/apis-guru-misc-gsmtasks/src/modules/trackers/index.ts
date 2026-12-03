import { Elysia, t } from 'elysia'
import { PatchedTrackerSchema, TaskStateEnumSchema, TrackerSchema } from '../../components/schemas'
import { TrackersModel } from './model'

export const trackers = new Elysia()
  .model({
    PatchedTracker: PatchedTrackerSchema,
    TaskStateEnum: TaskStateEnumSchema,
    Tracker: TrackerSchema,
  })
  .get('/trackers', ({ query }) => { throw new Error('Not implemented') }, {
    query: TrackersModel.trackers_listQuery,
    response: { 200: t.Void() },
    detail: { tags: ['trackers'], operationId: 'trackers_list', security: [{ tokenAuth: [] }] },
  })
  .post('/trackers', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: TrackersModel.trackers_createQuery,
    body: 'Tracker',
    response: { 201: t.Void() },
    detail: { tags: ['trackers'], operationId: 'trackers_create', security: [{ tokenAuth: [] }] },
  })
  .get('/trackers/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TrackersModel.trackers_retrieveParams,
    query: TrackersModel.trackers_retrieveQuery,
    response: { 200: t.Void() },
    detail: { tags: ['trackers'], operationId: 'trackers_retrieve', security: [{ tokenAuth: [] }] },
  })
  .put('/trackers/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TrackersModel.trackers_updateParams,
    query: TrackersModel.trackers_updateQuery,
    body: 'Tracker',
    response: { 200: t.Void() },
    detail: { tags: ['trackers'], operationId: 'trackers_update', security: [{ tokenAuth: [] }] },
  })
  .patch('/trackers/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: TrackersModel.trackers_partial_updateParams,
    query: TrackersModel.trackers_partial_updateQuery,
    body: 'PatchedTracker',
    response: { 200: t.Void() },
    detail: {
      tags: ['trackers'],
      operationId: 'trackers_partial_update',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/trackers/:id/public', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TrackersModel.trackers_public_retrieveParams,
    query: TrackersModel.trackers_public_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['trackers'],
      operationId: 'trackers_public_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
