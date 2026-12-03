import { Hono } from 'hono'
import { getSdktypesSdktypeIdHandler, getSdktypesHandler } from '../routes'

export const sdktypesHandler = new Hono()
  .get(
    '/sdktypes/:sdktype_id',
    getSdktypesSdktypeIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sdktypes',
    getSdktypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
