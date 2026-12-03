import { Hono } from 'hono'
import { postCreatePermitHandler } from '../routes'

export const createPermitHandler = new Hono().post(
  '/createPermit',
  postCreatePermitHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
