import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const stylesHandler = new Hono()
  .get(
    '/styles/:path',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/styles/:path',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/styles/:path',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({ description: 'Logo for custom branding.' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
