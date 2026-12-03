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

export const WebhookInfoSchema = Schema.Struct({
  id: Schema.String,
  userId: Schema.String,
  httpMethod: Schema.String,
  uri: Schema.String,
  event: Schema.optionalKey(Schema.String),
  eventFilter: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  userIdFilter: Schema.optionalKey(Schema.String),
  headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  authMethod: Schema.String,
  authData: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  tokenNeeded: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        user_ids: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        user_roles: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      }),
    ),
  ),
})

export type WebhookInfo = Schema.Schema.Type<typeof WebhookInfoSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpAppsWebhookListenersApiV1WebhooksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      uri: Schema.NullOr(Schema.String).pipe(Schema.withDecodingDefaultType(Effect.succeed(null))),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Array(WebhookInfoSchema) }),
    }),
  ),
})

export const postOcsV2PhpAppsWebhookListenersApiV1WebhooksHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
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
      httpMethod: Schema.String.annotate({
        description: 'HTTP method to use to contact the webhook',
      }),
      uri: Schema.String.annotate({ description: 'Webhook URI endpoint' }),
      event: Schema.String.annotate({ description: 'Event class name to listen to' }),
      eventFilter: Schema.optionalKey(
        Schema.NullOr(Schema.Record(Schema.String, Schema.Struct({}))).annotate({
          description: 'Mongo filter to apply to the serialized data to decide if firing',
        }),
      ),
      userIdFilter: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
        }),
      ),
      headers: Schema.optionalKey(
        Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
          description: 'Array of headers to send',
        }),
      ),
      authMethod: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['none', 'header'])).annotate({
          description: 'Authentication method to use',
        }),
      ),
      authData: Schema.optionalKey(
        Schema.NullOr(Schema.Record(Schema.String, Schema.Struct({}))).annotate({
          description: 'Array of data for authentication',
        }),
      ),
      tokenNeeded: Schema.NullOr(
        Schema.Struct({
          user_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          user_roles: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({
          description:
            'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }),
  ),
})

export const getOcsV2PhpAppsWebhookListenersApiV1WebhooksIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }),
  ),
})

export const postOcsV2PhpAppsWebhookListenersApiV1WebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'ex-app-id': Schema.optionalKey(Schema.String),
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
      httpMethod: Schema.String.annotate({
        description: 'HTTP method to use to contact the webhook',
      }),
      uri: Schema.String.annotate({ description: 'Webhook URI endpoint' }),
      event: Schema.String.annotate({ description: 'Event class name to listen to' }),
      eventFilter: Schema.optionalKey(
        Schema.NullOr(Schema.Record(Schema.String, Schema.Struct({}))).annotate({
          description: 'Mongo filter to apply to the serialized data to decide if firing',
        }),
      ),
      userIdFilter: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'User id to filter on. The webhook will only be called by requests from this user. Empty or null means no filtering.',
        }),
      ),
      headers: Schema.optionalKey(
        Schema.NullOr(Schema.Record(Schema.String, Schema.String)).annotate({
          description: 'Array of headers to send',
        }),
      ),
      authMethod: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['none', 'header'])).annotate({
          description: 'Authentication method to use',
        }),
      ),
      authData: Schema.optionalKey(
        Schema.NullOr(Schema.Record(Schema.String, Schema.Struct({}))).annotate({
          description: 'Array of data for authentication',
        }),
      ),
      tokenNeeded: Schema.NullOr(
        Schema.Struct({
          user_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          user_roles: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({
          description:
            'List of user ids for which to include auth tokens in the event. Has two fields: "user_ids" list of user uids for which tokens are needed, "user_roles" list of roles (users not defined by their ID but by the role they have in the webhook event) for which tokens can be included. Possible roles: "owner" for the user creating the webhook, "trigger" for the user triggering the webhook call. Requested auth tokens are valid for 1 hour after receiving them in the event call request.',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: WebhookInfoSchema }) }),
  ),
})

export const deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksIdHandler = defineHandler({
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Boolean }) }),
  ),
})

export const deleteOcsV2PhpAppsWebhookListenersApiV1WebhooksByappidAppidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ appid: Schema.String })),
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Union([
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
      }),
    }),
  ),
})
