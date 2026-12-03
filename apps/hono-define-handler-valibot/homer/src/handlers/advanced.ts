import { Hono } from 'hono'
import {
  getAdvancedHandler,
  postAdvancedHandler,
  getAdvancedGuidHandler,
  putAdvancedGuidHandler,
  deleteAdvancedGuidHandler,
} from '../routes'

export const advancedHandler = new Hono()
  .get(
    '/advanced',
    getAdvancedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/advanced',
    postAdvancedHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/advanced/:guid',
    getAdvancedGuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/advanced/:guid',
    putAdvancedGuidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/advanced/:guid',
    deleteAdvancedGuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
