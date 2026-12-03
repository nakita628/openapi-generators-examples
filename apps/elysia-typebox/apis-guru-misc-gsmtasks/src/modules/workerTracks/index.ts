import { Elysia, t } from 'elysia'
import { WorkerTracksModel } from './model'

export const workerTracks = new Elysia().get('/worker_tracks', ({ query }) => { throw new Error('Not implemented') }, {
  query: WorkerTracksModel.worker_tracks_listQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['worker_tracks'],
    operationId: 'worker_tracks_list',
    security: [{ tokenAuth: [] }],
  },
})
