import { Hono } from 'hono'
import {
  getThingTypesThingTypeNameHandler,
  postThingTypesThingTypeNameHandler,
  deleteThingTypesThingTypeNameHandler,
  postThingTypesThingTypeNameDeprecateHandler,
  getThingTypesHandler,
} from '../routes'

export const thingTypesHandler = new Hono()
  .get(
    '/thing-types/:thingTypeName',
    getThingTypesThingTypeNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/thing-types/:thingTypeName',
    postThingTypesThingTypeNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/thing-types/:thingTypeName',
    deleteThingTypesThingTypeNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/thing-types/:thingTypeName/deprecate',
    postThingTypesThingTypeNameDeprecateHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/thing-types',
    getThingTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
