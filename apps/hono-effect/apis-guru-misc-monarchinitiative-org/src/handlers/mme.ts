import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { MmeSchema } from '../components'

export const mmeHandler = new Hono()
  .post('/mme/disease', sValidator('json', Schema.toStandardSchemaV1(MmeSchema)), (c) => { throw new Error('Not implemented') })
  .post('/mme/fly', sValidator('json', Schema.toStandardSchemaV1(MmeSchema)), (c) => { throw new Error('Not implemented') })
  .post('/mme/mouse', sValidator('json', Schema.toStandardSchemaV1(MmeSchema)), (c) => { throw new Error('Not implemented') })
  .post('/mme/nematode', sValidator('json', Schema.toStandardSchemaV1(MmeSchema)), (c) => { throw new Error('Not implemented') })
  .post('/mme/zebrafish', sValidator('json', Schema.toStandardSchemaV1(MmeSchema)), (c) => { throw new Error('Not implemented') })
