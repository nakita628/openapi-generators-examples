import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const permissionHandler = new Hono()
  .get(
    '/Permission/:PermissionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ PermissionId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Permission/:PermissionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ PermissionId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Permission/:PermissionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ PermissionId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/Permission/:PermissionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ PermissionId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Permission/:PermissionId/Tag/:TagId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ PermissionId: Schema.String, TagId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Permission/:PermissionId/Tag/:TagId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ PermissionId: Schema.String, TagId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Permission/:PermissionId/Tag/:TagId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ PermissionId: Schema.String, TagId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Permission/:PermissionId/Tags',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ PermissionId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
          'api-version': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('default')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
