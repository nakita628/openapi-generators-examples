import { Hono } from 'hono'
import { getSimCardGroupActionsHandler, getSimCardGroupActionsIdHandler } from '../routes'

export const simCardGroupActionsHandler = new Hono()
  .get(
    '/sim_card_group_actions',
    getSimCardGroupActionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sim_card_group_actions/:id',
    getSimCardGroupActionsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
