import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const MaskErrorResponse = { description: 'When any error occurs on mask' }
export const ParseErrorResponse = { description: "When a mask can't be parsed" }

export const postBulkMd5Handler = defineHandler({})

export const postBulkSha1Handler = defineHandler({})

export const getChildrenSha1CountCursorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sha1: Schema.String,
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      cursor: Schema.String,
    }),
  ),
})

export const getInfoHandler = defineHandler({})

export const getLookupMd5Md5Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ md5: Schema.String })),
})

export const getLookupSha1Sha1Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sha1: Schema.String })),
})

export const getLookupSha256Sha256Handler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sha256: Schema.String })),
})

export const getParentsSha1CountCursorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      sha1: Schema.String,
      count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      cursor: Schema.String,
    }),
  ),
})

export const getSessionCreateNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
})

export const getSessionGetNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
})

export const getStatsTopHandler = defineHandler({})
