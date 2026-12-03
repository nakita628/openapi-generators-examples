import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ReviewModifyMultipleBodySchema } from '../components'

export const reviewsHandler = new Hono()
  .post('/reviews/viewed', tbValidator('json', ReviewModifyMultipleBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/reviews/delete', tbValidator('json', ReviewModifyMultipleBodySchema), (c) => { throw new Error('Not implemented') })
