import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { MovieSchema } from '../components'

export const moviesHandler = new Hono()
  .get('/movies', (c) => { throw new Error('Not implemented') })
  .post('/movies', sValidator('json', Schema.toStandardSchemaV1(MovieSchema)), (c) => { throw new Error('Not implemented') })
