import { Hono } from 'hono'
import { getActionsIdHandler, getActionsHandler } from '../routes'

export const actionsHandler = new Hono()
  .get(
    '/actions/:id',
    getActionsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/actions',
    getActionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
