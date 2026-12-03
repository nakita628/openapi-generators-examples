import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ReviewModifyMultipleBodySchema } from '../components'

export const reviewsHandler = new Hono()
  .post(
    '/reviews/viewed',
    sValidator('json', Schema.toStandardSchemaV1(ReviewModifyMultipleBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/reviews/delete',
    sValidator('json', Schema.toStandardSchemaV1(ReviewModifyMultipleBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
