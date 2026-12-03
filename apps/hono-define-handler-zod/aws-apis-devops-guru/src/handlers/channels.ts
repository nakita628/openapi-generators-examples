import { Hono } from 'hono'
import { putChannelsHandler, postChannelsHandler, deleteChannelsIdHandler } from '../routes'

export const channelsHandler = new Hono()
  .put(
    '/channels',
    putChannelsHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/channels',
    postChannelsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/channels/:Id',
    deleteChannelsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
