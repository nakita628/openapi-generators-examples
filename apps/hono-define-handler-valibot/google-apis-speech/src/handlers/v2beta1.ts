import { Hono } from 'hono'
import { getV2beta1NameHandler, getV2beta1NameOperationsHandler } from '../routes'

export const v2beta1Handler = new Hono()
  .get(
    '/v2beta1/:name',
    getV2beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta1/:name/operations',
    getV2beta1NameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
