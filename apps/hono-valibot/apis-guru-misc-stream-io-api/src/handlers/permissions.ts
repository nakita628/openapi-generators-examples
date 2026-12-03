import { Hono } from 'hono'

export const permissionsHandler = new Hono()
  .get('/permissions', (c) => { throw new Error('Not implemented') })
  .get('/permissions/:id', (c) => { throw new Error('Not implemented') })
