import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const authenticatorHandler = new Hono()
  .patch(
    '/:authenticator/:account',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authenticator: Schema.Literals([
            'authn-iam',
            'authn-oidc',
            'authn-ldap',
            'authn-k8s',
            'authn-gcp',
            'authn-azure',
            'authn-jwt',
          ]),
          account: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          enabled: Schema.optionalKey(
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
  .patch(
    '/:authenticator/:service_id/:account',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authenticator: Paths1Authenticator1AccountPatchParameters0Schema,
          service_id: Schema.String,
          account: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Paths1Authenticator1AccountPatchRequestBodyContentApplication1xWwwFormUrlencodedSchema,
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:authenticator/:service_id/:account/status',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authenticator: Schema.String,
          service_id: Schema.String,
          account: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-request-id': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
