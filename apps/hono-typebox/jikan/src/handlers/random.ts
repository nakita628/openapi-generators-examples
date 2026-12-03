import { Hono } from 'hono'

export const randomHandler = new Hono()
  .get('/random/anime', (c) => { throw new Error('Not implemented') })
  .get('/random/manga', (c) => { throw new Error('Not implemented') })
  .get('/random/characters', (c) => { throw new Error('Not implemented') })
  .get('/random/people', (c) => { throw new Error('Not implemented') })
  .get('/random/users', (c) => { throw new Error('Not implemented') })
