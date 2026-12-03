import { Hono } from 'hono'
import { getModeActiveServiceTypesHandler, getModeModeArrivalsHandler } from '../routes'

export const modeHandler = new Hono()
  .get(
    '/Mode/ActiveServiceTypes',
    getModeActiveServiceTypesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Mode/:mode/Arrivals',
    getModeModeArrivalsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
