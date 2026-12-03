import { Elysia, t } from 'elysia'
import { RecordActionTrailsModel } from './model'

export const recordActionTrails = new Elysia().post('/record_action_trails', ({ body }) => { throw new Error('Not implemented') }, {
  body: RecordActionTrailsModel.postRecord_action_trailsBody,
  response: { 200: t.Void() },
  detail: { tags: [], summary: 'analytics', operationId: 'postRecord_action_trails' },
})
