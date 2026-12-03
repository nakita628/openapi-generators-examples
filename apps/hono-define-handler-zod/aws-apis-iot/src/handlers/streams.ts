import { Hono } from 'hono'
import {
  getStreamsStreamIdHandler,
  putStreamsStreamIdHandler,
  postStreamsStreamIdHandler,
  deleteStreamsStreamIdHandler,
  getStreamsHandler,
} from '../routes'

export const streamsHandler = new Hono()
  .get(
    '/streams/:streamId',
    getStreamsStreamIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/streams/:streamId',
    putStreamsStreamIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/streams/:streamId',
    postStreamsStreamIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/streams/:streamId',
    deleteStreamsStreamIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/streams',
    getStreamsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
