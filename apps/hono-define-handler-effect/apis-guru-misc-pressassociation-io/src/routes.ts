import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ApikeySecurityScheme = { in: 'header', name: 'apikey', type: 'apiKey' }

export const getAssetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updatedAfter: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2015-05-05T00:00:00.000Z')),
      ),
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
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      aliases: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getAssetAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ assetId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      aliases: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getAssetAssetIdContributorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ assetId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      aliases: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getCatalogueHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getCatalogueCatalogueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ catalogueId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getCatalogueCatalogueIdAssetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ catalogueId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      title: Schema.optionalKey(Schema.String),
      start: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2015-05-05T00:00:00')),
      ),
      end: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2015-05-06T00:00:00')),
      ),
      updatedAfter: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2015-05-06T00:00:00')),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(500))),
      aliases: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getCatalogueCatalogueIdAssetAssetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ catalogueId: Schema.String, assetId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getChannelHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      platformId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3')),
      ),
      regionId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('afa4f624-da9b-54ce-b514-570345dbbdce')),
      ),
      aliases: Schema.String.check(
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
      date: Schema.String.check(Schema.isPattern(/date/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2018-09-15')),
      ),
      scheduleStart: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2015-05-05T00:00:00')),
      ),
      scheduleEnd: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2015-05-06T00:00:00')),
      ),
      scheduleUpdatedSince: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2015-05-05T00:00:00')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getChannelChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ channelId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      aliases: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getContributorHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      updatedAfter: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2015-05-05T00:00:00.000Z')),
      ),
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
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
      aliases: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getContributorContributorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ contributorId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      aliases: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getFeatureHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('netflix-monthly'))),
      date: Schema.String.check(Schema.isPattern(/date/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2018-09-15')),
      ),
      start: Schema.String.check(Schema.isPattern(/date/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2018-09-15')),
      ),
      end: Schema.String.check(Schema.isPattern(/date/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2018-10-15')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getFeatureFeatureIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ featureId: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getFeatureTypeHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getPlatformHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      aliases: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getPlatformPlatformIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      platformId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getPlatformPlatformIdRegionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      platformId: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('d3b26caa-8c7d-5f97-9eff-40fcf1a6f8d3')),
      ),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      aliases: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getScheduleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      channelId: Schema.String,
      start: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2015-05-05T00:00:00')),
      ),
      end: Schema.String.check(Schema.isPattern(/date-time/)).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('2015-05-06T00:00:00')),
      ),
      aliases: Schema.String.check(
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
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})
