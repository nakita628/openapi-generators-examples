import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { REPERTOIREcreaterequestSchema, REPERTOIREmodifrequestSchema } from '../components'

export const repertoireHandler = new Hono()
  .put('/repertoire', sValidator('json', REPERTOIREmodifrequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/repertoire', sValidator('json', REPERTOIREcreaterequestSchema), (c) => { throw new Error('Not implemented') })
