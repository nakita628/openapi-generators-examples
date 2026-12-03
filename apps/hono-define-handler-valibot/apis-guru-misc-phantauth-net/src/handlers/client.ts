import { Hono } from 'hono'
import {
  postClientHandler,
  getClientClientIdHandler,
  getClientClientIdTokenKindHandler,
} from '../routes'

export const clientHandler = new Hono()
  .post(
    '/client',
    postClientHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/client/:client_id',
    getClientClientIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/client/:client_id/token/:kind',
    getClientClientIdTokenKindHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
