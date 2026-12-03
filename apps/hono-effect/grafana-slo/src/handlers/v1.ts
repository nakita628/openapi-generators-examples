import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ReportV1ReportSchema, SloV00SloSchema } from '../components'

export const v1Handler = new Hono()
  .get('/v1/report', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/report',
    sValidator('json', Schema.toStandardSchemaV1(ReportV1ReportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/report/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/report/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ReportV1ReportSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/report/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/slo', (c) => { throw new Error('Not implemented') })
  .post('/v1/slo', sValidator('json', Schema.toStandardSchemaV1(SloV00SloSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/slo/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/slo/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(SloV00SloSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/slo/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
