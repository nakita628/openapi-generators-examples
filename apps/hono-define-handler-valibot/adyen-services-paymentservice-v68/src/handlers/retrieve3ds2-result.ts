import { Hono } from 'hono'
import { postRetrieve3ds2ResultHandler } from '../routes'

export const retrieve3ds2ResultHandler = new Hono().post(
  '/retrieve3ds2Result',
  postRetrieve3ds2ResultHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
