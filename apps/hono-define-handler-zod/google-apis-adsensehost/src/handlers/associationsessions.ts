import { Hono } from 'hono'
import { getAssociationsessionsStartHandler, getAssociationsessionsVerifyHandler } from '../routes'

export const associationsessionsHandler = new Hono()
  .get(
    '/associationsessions/start',
    getAssociationsessionsStartHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/associationsessions/verify',
    getAssociationsessionsVerifyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
