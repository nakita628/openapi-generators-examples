import { Hono } from 'hono'
import { getSavedadstylesHandler, getSavedadstylesSavedAdStyleIdHandler } from '../routes'

export const savedadstylesHandler = new Hono()
  .get(
    '/savedadstyles',
    getSavedadstylesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/savedadstyles/:savedAdStyleId',
    getSavedadstylesSavedAdStyleIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
