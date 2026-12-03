import { Hono } from 'hono'
import { postDescribeDomainHandler } from '../routes'

export const describeDomainHandler = new Hono().post(
  '/describeDomain',
  postDescribeDomainHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
