import { Hono } from 'hono'
import { getGetLastEditedHandler, postGetLastEditedHandler } from '../routes'

export const getLastEditedHandler = new Hono()
  .get(
    '/getLastEdited',
    getGetLastEditedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/getLastEdited',
    postGetLastEditedHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
