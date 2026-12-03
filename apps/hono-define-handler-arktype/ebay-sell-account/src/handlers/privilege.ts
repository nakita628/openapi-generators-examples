import { Hono } from 'hono'
import { getPrivilegeHandler } from '../routes'

export const privilegeHandler = new Hono().get(
  '/privilege',
  getPrivilegeHandler(async (c) => { throw new Error('Not implemented') }),
)
