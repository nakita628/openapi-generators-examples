import { Hono } from 'hono'

export const dashboardHandler = new Hono()
  .get('/dashboard/charts', (c) => { throw new Error('Not implemented') })
  .get('/dashboard/counts', (c) => { throw new Error('Not implemented') })
