import { Hono } from 'hono'
import {
  getMeHandler,
  getMeAllowedOriginsHandler,
  postMeAllowedOriginsHandler,
  getMeAllowedOriginsOriginIdHandler,
  deleteMeAllowedOriginsOriginIdHandler,
  postMeGenerateClientKeyHandler,
} from '../routes'

export const meHandler = new Hono()
  .get(
    '/me',
    getMeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/allowedOrigins',
    getMeAllowedOriginsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/me/allowedOrigins',
    postMeAllowedOriginsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/me/allowedOrigins/:originId',
    getMeAllowedOriginsOriginIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/me/allowedOrigins/:originId',
    deleteMeAllowedOriginsOriginIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/me/generateClientKey',
    postMeGenerateClientKeyHandler(async (c) => { throw new Error('Not implemented') }),
  )
