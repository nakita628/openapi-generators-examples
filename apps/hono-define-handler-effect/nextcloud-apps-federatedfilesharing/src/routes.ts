import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const OCSMetaSchema = Schema.Struct({
  status: Schema.String,
  statuscode: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(Schema.String),
  totalitems: Schema.optionalKey(Schema.String),
  itemsperpage: Schema.optionalKey(Schema.String),
})

export type OCSMeta = Schema.Schema.Type<typeof OCSMetaSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const postIndexPhpAppsFederatedfilesharingCreateFederatedShareHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      shareWith: Schema.String.annotate({ description: 'Username to share with' }),
      token: Schema.String.annotate({ description: 'Token of the share' }),
      password: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
        description: 'Password of the share',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({ remoteUrl: Schema.String })),
})

export const postOcsV2PhpCloudSharesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      remote: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'Address of the remote' }),
      token: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'Shared secret between servers' }),
      name: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'Name of the shared resource' }),
      owner: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'Display name of the receiver' }),
      sharedBy: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'Display name of the sender' }),
      shareWith: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'ID of the user that receives the share' }),
      remoteId: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'ID of the remote' }),
      sharedByFederatedId: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'Federated ID of the sender' }),
      ownerFederatedId: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'Federated ID of the receiver' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const postOcsV2PhpCloudSharesIdReshareHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'Shared secret between servers' }),
      shareWith: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'ID of the user that receives the share' }),
      remoteId: Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(0n)))
        .annotate({ description: 'ID of the remote' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({ token: Schema.String, remoteId: Schema.String }),
      }),
    }),
  ),
})

export const postOcsV2PhpCloudSharesIdPermissionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'Shared secret between servers' }),
      permissions: Schema.NullOr(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'New permissions' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const postOcsV2PhpCloudSharesIdAcceptHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'Shared secret between servers' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const postOcsV2PhpCloudSharesIdDeclineHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'Shared secret between servers' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const postOcsV2PhpCloudSharesIdUnshareHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'Shared secret between servers' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const postOcsV2PhpCloudSharesIdRevokeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'Shared secret between servers' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Unknown }) }),
  ),
})

export const postOcsV2PhpCloudSharesIdMoveHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ocs-apirequest': Schema.String.check(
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'Shared secret between servers' }),
      remote: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'Address of the remote' }),
      remote_id: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({ description: 'ID of the remote' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({ remote: Schema.String, owner: Schema.String }),
      }),
    }),
  ),
})
