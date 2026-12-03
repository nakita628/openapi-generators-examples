import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { ReviewModifyMultipleBodySchema } from '../components'

export const reviewsHandler = new Hono()
  .post('/reviews/viewed', sValidator('json', ReviewModifyMultipleBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/reviews/delete', sValidator('json', ReviewModifyMultipleBodySchema), (c) => { throw new Error('Not implemented') })
