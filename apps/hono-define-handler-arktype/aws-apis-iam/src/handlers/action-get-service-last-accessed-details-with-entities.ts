import { Hono } from 'hono'
import {
  getActionGetServiceLastAccessedDetailsWithEntitiesHandler,
  postActionGetServiceLastAccessedDetailsWithEntitiesHandler,
} from '../routes'

export const actionGetServiceLastAccessedDetailsWithEntitiesHandler = new Hono()
  .get(
    '/#Action=GetServiceLastAccessedDetailsWithEntities',
    getActionGetServiceLastAccessedDetailsWithEntitiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetServiceLastAccessedDetailsWithEntities',
    postActionGetServiceLastAccessedDetailsWithEntitiesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
