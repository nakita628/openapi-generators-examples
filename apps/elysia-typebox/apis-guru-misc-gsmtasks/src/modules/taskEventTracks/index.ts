import { Elysia, t } from 'elysia'
import { TaskEventTracksModel } from './model'

export const taskEventTracks = new Elysia()
  .get('/task_event_tracks', ({ query }) => { throw new Error('Not implemented') }, {
    query: TaskEventTracksModel.task_event_tracks_listQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['task_event_tracks'],
      operationId: 'task_event_tracks_list',
      security: [{ tokenAuth: [] }],
    },
  })
  .get('/task_event_tracks/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TaskEventTracksModel.task_event_tracks_retrieveParams,
    query: TaskEventTracksModel.task_event_tracks_retrieveQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['task_event_tracks'],
      operationId: 'task_event_tracks_retrieve',
      security: [{ tokenAuth: [] }],
    },
  })
