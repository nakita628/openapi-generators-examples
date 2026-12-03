import { Hono } from 'hono'
import { getSignUpsIdHandler, patchSignUpsIdHandler } from '../routes'

export const signUpsHandler = new Hono()
  .get(
    '/sign_ups/:id',
    getSignUpsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/sign_ups/:id',
    patchSignUpsIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
