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

export const WidgetSchema = Schema.Struct({
  id: Schema.String,
  title: Schema.String,
  order: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  icon_class: Schema.String,
  icon_url: Schema.String,
  widget_url: Schema.NullOr(Schema.String),
  item_icons_round: Schema.Boolean,
  item_api_versions: Schema.Array(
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
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  reload_interval: Schema.Union([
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
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  buttons: Schema.optionalKey(
    Schema.Array(Schema.Struct({ type: Schema.String, text: Schema.String, link: Schema.String })),
  ),
})

export type Widget = Schema.Schema.Type<typeof WidgetSchema>

export const WidgetItemSchema = Schema.Struct({
  subtitle: Schema.String,
  title: Schema.String,
  link: Schema.String,
  iconUrl: Schema.String,
  overlayIconUrl: Schema.String,
  sinceId: Schema.String,
})

export type WidgetItem = Schema.Schema.Type<typeof WidgetItemSchema>

export const WidgetItemsSchema = Schema.Struct({
  items: Schema.Array(WidgetItemSchema),
  emptyContentMessage: Schema.String,
  halfEmptyContentMessage: Schema.String,
})

export type WidgetItems = Schema.Schema.Type<typeof WidgetItemsSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getOcsV2PhpAppsDashboardApiV1WidgetItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sinceIds: Schema.optionalKey(Schema.String),
      limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(30n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(7n))),
      'widgets[]': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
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
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Record(Schema.String, Schema.Array(WidgetItemSchema)),
      }),
    }),
  ),
})

export const getOcsV2PhpAppsDashboardApiV2WidgetItemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sinceIds: Schema.optionalKey(Schema.String),
      limit: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        Schema.isGreaterThanOrEqualToBigInt(1n),
        Schema.isLessThanOrEqualToBigInt(30n),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(7n))),
      'widgets[]': Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed([]))),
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
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Record(Schema.String, WidgetItemsSchema),
      }),
    }),
  ),
})

export const getOcsV2PhpAppsDashboardApiV1WidgetsHandler = defineHandler({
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
      ocs: Schema.Struct({ meta: OCSMetaSchema, data: Schema.Record(Schema.String, WidgetSchema) }),
    }),
  ),
})

export const getOcsV2PhpAppsDashboardApiV3LayoutHandler = defineHandler({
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
        data: Schema.Struct({ layout: Schema.Array(Schema.String) }),
      }),
    }),
  ),
})

export const postOcsV2PhpAppsDashboardApiV3LayoutHandler = defineHandler({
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
      layout: Schema.Array(Schema.String).annotate({ description: 'The new layout' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({ layout: Schema.Array(Schema.String) }),
      }),
    }),
  ),
})

export const getOcsV2PhpAppsDashboardApiV3StatusesHandler = defineHandler({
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
        data: Schema.Struct({ statuses: Schema.Array(Schema.String) }),
      }),
    }),
  ),
})

export const postOcsV2PhpAppsDashboardApiV3StatusesHandler = defineHandler({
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
      statuses: Schema.Array(Schema.String).annotate({ description: 'The new statuses' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      ocs: Schema.Struct({
        meta: OCSMetaSchema,
        data: Schema.Struct({ statuses: Schema.Array(Schema.String) }),
      }),
    }),
  ),
})
