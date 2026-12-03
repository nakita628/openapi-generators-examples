import { Hono } from 'hono'
import { getDatanewbusinessFunctionsHandler, getDatanewbusinessTokenHandler } from '../routes'

export const datanewbusinessHandler = new Hono()
  .get(
    '/datanewbusiness/functions',
    getDatanewbusinessFunctionsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/datanewbusiness/token',
    getDatanewbusinessTokenHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
