import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CreateSegmentRequestSchema, UpdateSegmentRequestSchema } from '../components'

export const segmentsHandler = new Hono()
  .get('/segments', (c) => { throw new Error('Not implemented') })
  .post(
    '/segments',
    sValidator('json', Schema.toStandardSchemaV1(CreateSegmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/segments/:id',
    sValidator('json', Schema.toStandardSchemaV1(UpdateSegmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/segments/:id', (c) => { throw new Error('Not implemented') })
