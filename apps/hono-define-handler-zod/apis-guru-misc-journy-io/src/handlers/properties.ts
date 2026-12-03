import { Hono } from 'hono'
import { getPropertiesAccountsHandler, getPropertiesUsersHandler } from '../routes'

export const propertiesHandler = new Hono()
  .get(
    '/properties/accounts',
    getPropertiesAccountsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/properties/users',
    getPropertiesUsersHandler(async (c) => { throw new Error('Not implemented') }),
  )
