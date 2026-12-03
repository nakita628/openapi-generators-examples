import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { REPERTOIREcreaterequestSchema, REPERTOIREmodifrequestSchema } from '../components'

export const repertoireHandler = new Hono()
  .put('/repertoire', tbValidator('json', REPERTOIREmodifrequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/repertoire', tbValidator('json', REPERTOIREcreaterequestSchema), (c) => { throw new Error('Not implemented') })
