import { Hono } from 'hono'

export const experimentalFeaturesHandler = new Hono()
  .get('/experimental-features', (c) => { throw new Error('Not implemented') })
  .patch('/experimental-features', (c) => { throw new Error('Not implemented') })
