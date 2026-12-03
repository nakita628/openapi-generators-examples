import { Hono } from 'hono'
import { postRevokeDomainAccessHandler } from '../routes'

export const revokeDomainAccessHandler = new Hono().post(
  '/revokeDomainAccess',
  postRevokeDomainAccessHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
