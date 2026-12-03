import { Hono } from 'hono'

export const speakersHandler = new Hono()
  .get('/speakers', (c) => { throw new Error('Not implemented') })
  .post('/speakers', (c) => { throw new Error('Not implemented') })
  .delete('/speakers', (c) => { throw new Error('Not implemented') })
