import { Hono } from 'hono'
import {
  getDefenderHostsHandler,
  getDefenderHostsIdHandler,
  deleteDefenderHostsIdHandler,
} from '../routes'

export const defenderHandler = new Hono()
  .get(
    '/defender/hosts',
    getDefenderHostsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/defender/hosts/:id',
    getDefenderHostsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/defender/hosts/:id',
    deleteDefenderHostsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
