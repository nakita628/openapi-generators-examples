import { Hono } from 'hono'
import {
  getRampsRampIdHandler,
  getRampsHandler,
  postRampsRampIdUpdateHandler,
  postRampsRampIdDeleteHandler,
} from '../routes'

export const rampsHandler = new Hono()
  .get(
    '/ramps/:ramp-id',
    getRampsRampIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ramps',
    getRampsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ramps/:ramp-id/update',
    postRampsRampIdUpdateHandler(async (c, { param, header, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ramps/:ramp-id/delete',
    postRampsRampIdDeleteHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
