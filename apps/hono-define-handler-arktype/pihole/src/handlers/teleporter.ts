import { Hono } from 'hono'
import { getTeleporterHandler, postTeleporterHandler } from '../routes'

export const teleporterHandler = new Hono()
  .get(
    '/teleporter',
    getTeleporterHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/teleporter',
    postTeleporterHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
