import { Hono } from 'hono'

export const miscHandler = new Hono()
  .get('/misc/refreshExtensionSettings', (c) => { throw new Error('Not implemented') })
  .post('/misc/refreshExtensionSettings', (c) => { throw new Error('Not implemented') })
