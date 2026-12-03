import { Hono } from 'hono'
import { getJourneyJourneyResultsFromToToHandler, getJourneyMetaModesHandler } from '../routes'

export const journeyHandler = new Hono()
  .get(
    '/Journey/JourneyResults/:from/to/:to',
    getJourneyJourneyResultsFromToToHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Journey/Meta/Modes',
    getJourneyMetaModesHandler(async (c) => { throw new Error('Not implemented') }),
  )
