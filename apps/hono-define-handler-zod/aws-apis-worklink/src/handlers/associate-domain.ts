import { Hono } from 'hono'
import { postAssociateDomainHandler } from '../routes'

export const associateDomainHandler = new Hono().post(
  '/associateDomain',
  postAssociateDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
