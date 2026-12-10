import { Hono } from 'hono'
import { getTracksHandler, getTracksIdHandler } from '../routes'

export const tracksHandler = new Hono()
  .get(
    '/tracks',
    getTracksHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/tracks/:id',
    getTracksIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
