import { Hono } from 'hono'
import {
  getLocationrulesHandler,
  postLocationrulesHandler,
  getLocationrulesIdHandler,
  putLocationrulesIdHandler,
  deleteLocationrulesIdHandler,
} from '../routes'

export const locationrulesHandler = new Hono()
  .get(
    '/locationrules',
    getLocationrulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/locationrules',
    postLocationrulesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/locationrules/:id',
    getLocationrulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/locationrules/:id',
    putLocationrulesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/locationrules/:id',
    deleteLocationrulesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
