import { Hono } from 'hono'
import { getMobilesdkStageTrackGetTrackV1Handler } from '../routes'

export const mobilesdkHandler = new Hono().get(
  '/mobilesdk/stage/track/get_track/v1',
  getMobilesdkStageTrackGetTrackV1Handler(async (c, { query }) => { throw new Error('Not implemented') }),
)
