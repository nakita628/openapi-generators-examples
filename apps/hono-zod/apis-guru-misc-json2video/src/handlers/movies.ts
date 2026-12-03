import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { MovieSchema } from '../components'

export const moviesHandler = new Hono()
  .get('/movies', (c) => { throw new Error('Not implemented') })
  .post('/movies', sValidator('json', MovieSchema), (c) => { throw new Error('Not implemented') })
