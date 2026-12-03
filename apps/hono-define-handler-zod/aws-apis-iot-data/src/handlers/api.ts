import { Hono } from 'hono'
import { getApiThingsShadowListNamedShadowsForThingThingNameHandler } from '../routes'

export const apiHandler = new Hono().get(
  '/api/things/shadow/ListNamedShadowsForThing/:thingName',
  getApiThingsShadowListNamedShadowsForThingThingNameHandler(
    async (c, { param, query, header }) => { throw new Error('Not implemented') },
  ),
)
