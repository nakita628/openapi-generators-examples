import { Hono } from 'hono'
import { getStackRegionsHandler, getStackRegionsClosestHandler } from '../routes'

export const stackRegionsHandler = new Hono()
  .get(
    '/stack-regions',
    getStackRegionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/stack-regions/closest',
    getStackRegionsClosestHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
