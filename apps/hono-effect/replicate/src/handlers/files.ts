import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const filesHandler = new Hono()
  .get('/files', (c) => { throw new Error('Not implemented') })
  .post(
    '/files',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          content: Schema.instanceOf(File).annotate({ description: 'The file content' }),
          filename: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({ description: 'The filename' }),
          ),
          metadata: Schema.Struct({})
            .pipe(Schema.withDecodingDefaultType(Effect.succeed({})))
            .annotate({ description: 'User-provided metadata associated with the file' }),
          type: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/octet-stream')),
          ).annotate({ description: 'The content / MIME type for the file' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/:file_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/:file_id/download',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ file_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.String,
          expiry: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
          signature: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
