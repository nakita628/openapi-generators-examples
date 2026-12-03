import { Hono } from 'hono'
import { getMappingHandler, getMappingFieldFieldsHandler } from '../routes'

export const mappingHandler = new Hono()
  .get(
    '/_mapping',
    getMappingHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_mapping/field/:fields',
    getMappingFieldFieldsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
