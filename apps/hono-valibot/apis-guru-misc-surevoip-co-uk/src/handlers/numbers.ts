import { Hono } from 'hono'

export const numbersHandler = new Hono()
  .get('/numbers', (c) => { throw new Error('Not implemented') })
  .get('/numbers/areacodes', (c) => { throw new Error('Not implemented') })
