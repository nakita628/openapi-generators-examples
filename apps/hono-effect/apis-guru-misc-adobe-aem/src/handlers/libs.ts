import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const libsHandler = new Hono()
  .get('/libs/granite/core/content/login.html', (c) => { throw new Error('Not implemented') })
  .post(
    '/libs/granite/security/post/authorizables',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorizableId: Schema.String,
          intermediatePath: Schema.String,
          createUser: Schema.optionalKey(Schema.String),
          createGroup: Schema.optionalKey(Schema.String),
          'rep:password': Schema.optionalKey(Schema.String),
          'profile/givenName': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/libs/granite/security/post/sslSetup.html',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          keystorePassword: Schema.String,
          keystorePasswordConfirm: Schema.String,
          truststorePassword: Schema.String,
          truststorePasswordConfirm: Schema.String,
          httpsHostname: Schema.String,
          httpsPort: Schema.String,
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          certificateFile: Schema.optionalKey(Schema.instanceOf(File)),
          privatekeyFile: Schema.optionalKey(Schema.instanceOf(File)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/libs/granite/security/post/truststore',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ':operation': Schema.optionalKey(Schema.String),
          newPassword: Schema.optionalKey(Schema.String),
          rePassword: Schema.optionalKey(Schema.String),
          keyStoreType: Schema.optionalKey(Schema.String),
          removeAlias: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({ certificate: Schema.optionalKey(Schema.instanceOf(File)) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/libs/granite/security/truststore.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/libs/replication/treeactivation.html',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignoredeactivated: Schema.String.check(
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
          onlymodified: Schema.String.check(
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
          path: Schema.String,
          cmd: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('activate'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
