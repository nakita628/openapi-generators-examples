import { Hono } from 'hono'
import { getScenariosIdEventsHandler, postScenariosIdEventsHandler } from '../routes'

export const scenariosHandler = new Hono()
  .get(
    '/scenarios/:id/events',
    getScenariosIdEventsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/scenarios/:id/events',
    postScenariosIdEventsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
