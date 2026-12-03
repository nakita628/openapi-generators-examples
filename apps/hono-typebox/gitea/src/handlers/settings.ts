import { Hono } from 'hono'

export const settingsHandler = new Hono()
  .get('/settings/api', (c) => { throw new Error('Not implemented') })
  .get('/settings/attachment', (c) => { throw new Error('Not implemented') })
  .get('/settings/repository', (c) => { throw new Error('Not implemented') })
  .get('/settings/ui', (c) => { throw new Error('Not implemented') })
