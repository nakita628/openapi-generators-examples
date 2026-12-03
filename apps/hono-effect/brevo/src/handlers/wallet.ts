import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { WalletPassRedeemRequestSchema } from '../components'

export const walletHandler = new Hono()
  .get(
    '/wallet/passes/:passId/installUrl/:contactId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ passId: Schema.String.check(Schema.isUUID()), contactId: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          byExtId: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/passes/:installationId/redeem',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ installationId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WalletPassRedeemRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
