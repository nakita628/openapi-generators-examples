import { Hono } from 'hono'
import {
  getStreamsStreamIdMembersHandler,
  getStreamsHandler,
  getStreamsStreamIdHandler,
  deleteStreamsStreamIdHandler,
  patchStreamsStreamIdHandler,
  getStreamsStreamIdEmailAddressHandler,
  postStreamsStreamIdDeleteTopicHandler,
} from '../routes'

export const streamsHandler = new Hono()
  .get(
    '/streams/:stream_id/members',
    getStreamsStreamIdMembersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/streams',
    getStreamsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/streams/:stream_id',
    getStreamsStreamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/streams/:stream_id',
    deleteStreamsStreamIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/streams/:stream_id',
    patchStreamsStreamIdHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/streams/:stream_id/email_address',
    getStreamsStreamIdEmailAddressHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/streams/:stream_id/delete_topic',
    postStreamsStreamIdDeleteTopicHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
