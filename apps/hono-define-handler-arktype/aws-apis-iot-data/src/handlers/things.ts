import { Hono } from 'hono'
import {
  getThingsThingNameShadowHandler,
  postThingsThingNameShadowHandler,
  deleteThingsThingNameShadowHandler,
} from '../routes'

export const thingsHandler = new Hono()
  .get(
    '/things/:thingName/shadow',
    getThingsThingNameShadowHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/things/:thingName/shadow',
    postThingsThingNameShadowHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/things/:thingName/shadow',
    deleteThingsThingNameShadowHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
