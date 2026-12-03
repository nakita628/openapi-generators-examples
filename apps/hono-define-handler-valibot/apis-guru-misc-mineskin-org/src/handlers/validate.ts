import { Hono } from 'hono'
import { getValidateNameNameHandler, getValidateUuidUuidHandler } from '../routes'

export const validateHandler = new Hono()
  .get(
    '/validate/name/:name',
    getValidateNameNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/validate/uuid/:uuid',
    getValidateUuidUuidHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
