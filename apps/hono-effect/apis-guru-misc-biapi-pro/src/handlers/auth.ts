import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const authHandler = new Hono()
  .post(
    '/auth/init',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of the client' }),
          ),
          client_secret: Schema.optionalKey(
            Schema.String.annotate({ description: 'secret of the client' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/jwt',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'id of the client' }),
          ),
          client_secret: Schema.optionalKey(
            Schema.String.annotate({ description: 'secret for the client' }),
          ),
          expire: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'if set to True, the token will expire n minutes after its creation, n being the value of configuration key auth.default_token_expire (default: True)',
              }),
          ),
          id_user: Schema.optionalKey(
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
              .check(Schema.isInt())
              .annotate({
                description:
                  'user for whom the token has to be generated. If not supplied, a user will be created',
              }),
          ),
          scope: Schema.optionalKey(
            Schema.String.annotate({ description: 'scope requested for the token' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/renew',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String.annotate({ description: 'ID of the client' }),
          client_secret: Schema.String.annotate({ description: 'secret of the client' }),
          grant_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'default is "client_credentials"' }),
          ),
          id_user: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .annotate({ description: 'id of the user to generate a token for' }),
          revoke_previous: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description: 'if true, all other permanent tokens for the user will be deleted',
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth/token',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application: Schema.String.annotate({ description: 'application name' }),
          grant_type: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'password when requesting a user token and client_credentials for a payment manage token (default: password)',
            }),
          ),
          password: Schema.String.annotate({ description: 'password' }),
          scope: Schema.optionalKey(
            Schema.String.annotate({ description: 'scope requested for the token' }),
          ),
          username: Schema.String.annotate({ description: 'username' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/auth/token', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth/token/access',
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String.annotate({ description: 'ID of the client' }),
          client_secret: Schema.String.annotate({ description: 'secret of the client' }),
          code: Schema.String.annotate({ description: "user's temporary code" }),
          grant_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'default is "authorization_code"' }),
          ),
          redirect_uri: Schema.optionalKey(
            Schema.String.annotate({ description: 'redirect uri used by user' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/auth/token/code', (c) => { throw new Error('Not implemented') })
