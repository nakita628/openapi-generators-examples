import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CreateSegmentRequestSchema, UpdateSegmentRequestSchema } from '../components'

export const segmentsHandler = new Hono()
  .get('/segments', (c) => { throw new Error('Not implemented') })
  .post('/segments', tbValidator('json', CreateSegmentRequestSchema), (c) => { throw new Error('Not implemented') })
  .put('/segments/:id', tbValidator('json', UpdateSegmentRequestSchema), (c) => { throw new Error('Not implemented') })
  .delete('/segments/:id', (c) => { throw new Error('Not implemented') })
