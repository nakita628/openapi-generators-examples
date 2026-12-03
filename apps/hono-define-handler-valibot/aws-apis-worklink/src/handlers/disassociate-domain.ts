import { Hono } from 'hono'
import { postDisassociateDomainHandler } from '../routes'

export const disassociateDomainHandler = new Hono().post(
  '/disassociateDomain',
  postDisassociateDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
