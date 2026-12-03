import { Hono } from 'hono'

export const utilityHandler = new Hono()
  .get('/utility/licenseTypes', (c) => { throw new Error('Not implemented') })
  .get('/utility/licensingModels', (c) => { throw new Error('Not implemented') })
