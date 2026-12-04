import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  UserTOTPConfigSchema,
  UserProfileSchema,
  ShareSchema,
  PwdChangeSchema,
} from '../components'

export const userHandler = new Hono()
  .get(
    '/user/token',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-sftpgo-otp': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/user/logout', (c) => { throw new Error('Not implemented') })
  .put('/user/changepwd', sValidator('json', Schema.toStandardSchemaV1(PwdChangeSchema)), (c) => { throw new Error('Not implemented') })
  .get('/user/profile', (c) => { throw new Error('Not implemented') })
  .put('/user/profile', sValidator('json', Schema.toStandardSchemaV1(UserProfileSchema)), (c) => { throw new Error('Not implemented') })
  .get('/user/2fa/recoverycodes', (c) => { throw new Error('Not implemented') })
  .post('/user/2fa/recoverycodes', (c) => { throw new Error('Not implemented') })
  .get('/user/totp/configs', (c) => { throw new Error('Not implemented') })
  .post(
    '/user/totp/generate',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'name of the configuration to use to generate the secret',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/totp/validate',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          config_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'name of the configuration to use to validate the passcode',
            }),
          ),
          passcode: Schema.optionalKey(
            Schema.String.annotate({ description: 'passcode to validate' }),
          ),
          secret: Schema.optionalKey(
            Schema.String.annotate({ description: 'secret to use to validate the passcode' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/totp/save',
    sValidator('json', Schema.toStandardSchemaV1(UserTOTPConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/shares',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          order: Schema.optionalKey(
            Schema.Literals(['ASC', 'DESC']).annotate({ jsonSchemaExamples: ['ASC'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/user/shares', sValidator('json', Schema.toStandardSchemaV1(ShareSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/user/shares/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/user/shares/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(ShareSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/shares/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/file-actions/copy',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, target: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/file-actions/move',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, target: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/dirs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/dirs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String,
          mkdir_parents: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/dirs',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/dirs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, target: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/user/files',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/files',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.optionalKey(Schema.String),
          mkdir_parents: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filenames: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(Schema.instanceOf(File)).check(
                  Schema.isMinLength(1),
                  Schema.isUnique(),
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/user/files',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/files',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String, target: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/files/upload',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          path: Schema.String,
          mkdir_parents: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-sftpgo-mtime': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/user/files/metadata',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ path: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          modification_time: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'File modification time as unix timestamp in milliseconds',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/user/streamzip',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(Schema.String.annotate({ description: 'Absolute file or folder path' })),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
