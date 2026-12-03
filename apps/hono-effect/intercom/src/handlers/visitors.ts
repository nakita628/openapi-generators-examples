import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  ConvertVisitorRequestSchema,
  IntercomVersionSchema,
  UpdateVisitorRequestSchema,
} from '../components'

export const visitorsHandler = new Hono()
  .get(
    '/visitors',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ user_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/visitors',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateVisitorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/visitors/convert',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'intercom-version': Schema.optionalKey(IntercomVersionSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConvertVisitorRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
