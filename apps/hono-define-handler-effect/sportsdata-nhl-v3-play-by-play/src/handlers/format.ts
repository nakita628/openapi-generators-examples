import { Hono } from 'hono'
import {
  getFormatPlayByPlayGameidHandler,
  getFormatPlayByPlayDeltaDateMinutesHandler,
} from '../routes'

export const formatHandler = new Hono()
  .get(
    '/:format/PlayByPlay/:gameid',
    getFormatPlayByPlayGameidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayByPlayDelta/:date/:minutes',
    getFormatPlayByPlayDeltaDateMinutesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
