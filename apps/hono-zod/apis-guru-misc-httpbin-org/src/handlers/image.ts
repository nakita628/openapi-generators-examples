import { Hono } from 'hono'

export const imageHandler = new Hono()
  .get('/image', (c) => { throw new Error('Not implemented') })
  .get('/image/jpeg', (c) => { throw new Error('Not implemented') })
  .get('/image/png', (c) => { throw new Error('Not implemented') })
  .get('/image/svg', (c) => { throw new Error('Not implemented') })
  .get('/image/webp', (c) => { throw new Error('Not implemented') })
