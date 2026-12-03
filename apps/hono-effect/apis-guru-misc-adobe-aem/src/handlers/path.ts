import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const pathHandler = new Hono()
  .post(
    '/:path/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'jcr:primaryType': Schema.String, ':name': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:path/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, name: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ':operation': Schema.optionalKey(Schema.String),
          deleteAuthorizable: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:path/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, name: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path/:name.rw.html',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, name: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ addMembers: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
