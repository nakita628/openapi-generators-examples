import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const v2Handler = new Hono()
  .get(
    '/v2/certificates',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          entitlementId: Schema.String,
          latest: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/certificates/download',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ entitlementId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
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
          limit: Schema.optionalKey(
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
  .get(
    '/v2/customers/:customerId/certificates/acme/externalAccountBinding',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates/:certificateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: Schema.String, certificateId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates/:certificateId/domainVerifications',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: Schema.String, certificateId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/certificates/:certificateId/domainVerifications/:domain',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String,
          certificateId: Schema.String,
          domain: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
