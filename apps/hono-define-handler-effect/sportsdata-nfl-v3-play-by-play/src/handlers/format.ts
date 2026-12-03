import { Hono } from 'hono'
import {
  getFormatPlayByPlaySeasonWeekHometeamHandler,
  getFormatPlayByPlayDeltaSeasonWeekMinutesHandler,
  getFormatSimulatedPlayByPlayNumberofplaysHandler,
} from '../routes'

export const formatHandler = new Hono()
  .get(
    '/:format/PlayByPlay/:season/:week/:hometeam',
    getFormatPlayByPlaySeasonWeekHometeamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/PlayByPlayDelta/:season/:week/:minutes',
    getFormatPlayByPlayDeltaSeasonWeekMinutesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/:format/SimulatedPlayByPlay/:numberofplays',
    getFormatSimulatedPlayByPlayNumberofplaysHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
