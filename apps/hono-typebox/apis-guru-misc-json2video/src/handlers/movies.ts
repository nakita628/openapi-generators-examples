import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { MovieSchema } from '../components'

export const moviesHandler = new Hono()
  .get('/movies', (c) => { throw new Error('Not implemented') })
  .post('/movies', tbValidator('json', MovieSchema), (c) => { throw new Error('Not implemented') })
