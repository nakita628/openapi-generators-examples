import { Hono } from 'hono'
import { getMeHandler, getMeCollaborationsHandler } from '../routes'

export const meHandler = new Hono()
  .get(
    '/me',
    getMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/collaborations',
    getMeCollaborationsHandler(async (c) => { throw new Error('Not implemented') }),
  )
