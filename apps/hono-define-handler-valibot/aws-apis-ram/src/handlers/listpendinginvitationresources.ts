import { Hono } from 'hono'
import { postListpendinginvitationresourcesHandler } from '../routes'

export const listpendinginvitationresourcesHandler = new Hono().post(
  '/listpendinginvitationresources',
  postListpendinginvitationresourcesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
