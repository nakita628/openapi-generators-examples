import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CreateSegmentRequestSchema, UpdateSegmentRequestSchema } from '../components'

export const segmentsHandler = new Hono()
  .get('/segments', (c) => { throw new Error('Not implemented') })
  .post('/segments', sValidator('json', CreateSegmentRequestSchema), (c) => { throw new Error('Not implemented') })
  .put('/segments/:id', sValidator('json', UpdateSegmentRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/segments/:id', (c) => { throw new Error('Not implemented') })
