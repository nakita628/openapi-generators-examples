import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const getHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
})

export const getApiHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
})

export const getHeartbeatHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
})

export const getLbheartbeatHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
})

export const postBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      defaults: Schema.optionalKey(
        Schema.Struct({
          body: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          method: Schema.optionalKey(
            Schema.Literals(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH']),
          ),
          path: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^\//))),
        }),
      ),
      requests: Schema.Array(
        Schema.Struct({
          body: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          method: Schema.optionalKey(
            Schema.Literals(['GET', 'HEAD', 'DELETE', 'TRACE', 'POST', 'PUT', 'PATCH']),
          ),
          path: Schema.String.check(Schema.isPattern(/^\//)),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      responses: Schema.Array(
        Schema.Struct({
          body: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          path: Schema.String,
          status: Schema.Number.check(Schema.isInt()),
        }),
      ),
    }),
  ),
})

export const getBucketsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      _limit: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      _sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      _token: Schema.optionalKey(Schema.String),
      _since: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      _to: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      _before: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      id: Schema.optionalKey(Schema.String),
      last_modified: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      _fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'if-match': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/))),
      'if-none-match': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            'collection:schema': Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            'group:schema': Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            'record:schema': Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['collection:schema', 'group:schema', 'record:schema'].includes(key) ||
                Schema.is(Schema.toEncoded(Schema.Unknown))(value),
            ),
          ),
        ),
      ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
    }),
  ),
})

export const getBucketsMonitorCollectionsChangesRecordsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      _limit: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      _sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      _token: Schema.optionalKey(Schema.String),
      _since: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      _to: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      _before: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      id: Schema.optionalKey(Schema.String),
      last_modified: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      _fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'if-match': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/))),
      'if-none-match': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(
        Schema.Struct({ bucket: Schema.String, collection: Schema.String, host: Schema.String }),
      ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
    }),
  ),
})

export const getBucketsBidCollectionsCidChangesetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bid: Schema.String, cid: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      _since: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$/))),
      _expected: Schema.String,
      _limit: Schema.optionalKey(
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
      bucket: Schema.optionalKey(Schema.String),
      collection: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getBucketsBucketIdCollectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      _limit: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      _sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      _token: Schema.optionalKey(Schema.String),
      _since: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      _to: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      _before: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      id: Schema.optionalKey(Schema.String),
      last_modified: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      _fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'if-match': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/))),
      'if-none-match': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            cache_expires: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            schema: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['cache_expires', 'schema'].includes(key) ||
                Schema.is(Schema.toEncoded(Schema.Unknown))(value),
            ),
          ),
        ),
      ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
    }),
  ),
})

export const getBucketsBucketIdCollectionsCollectionIdRecordsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucket_id: Schema.String, collection_id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      _limit: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      _sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      _token: Schema.optionalKey(Schema.String),
      _since: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      _to: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      _before: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      id: Schema.optionalKey(Schema.String),
      last_modified: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      _fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'if-match': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/))),
      'if-none-match': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(Schema.Record(Schema.String, Schema.Unknown)).pipe(
        Schema.withDecodingDefault(Effect.succeed([])),
      ),
    }),
  ),
})

export const getBucketsBucketIdCollectionsCollectionIdRecordsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucket_id: Schema.String, collection_id: Schema.String, id: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      _fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'if-match': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/))),
      'if-none-match': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
      permissions: Schema.optionalKey(
        Schema.Struct({
          read: Schema.optionalKey(Schema.Array(Schema.String)),
          write: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    }),
  ),
})

export const postBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ bucket_id: Schema.String, collection_id: Schema.String, id: Schema.String }),
  ),
})

export const deleteBucketsBucketIdCollectionsCollectionIdRecordsIdAttachmentHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ bucket_id: Schema.String, collection_id: Schema.String, id: Schema.String }),
    ),
  },
)

export const getBucketsBucketIdCollectionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket_id: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      _fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'if-match': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/))),
      'if-none-match': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            cache_expires: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            schema: Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['cache_expires', 'schema'].includes(key) ||
                Schema.is(Schema.toEncoded(Schema.Unknown))(value),
            ),
          ),
        ),
      ),
      permissions: Schema.optionalKey(
        Schema.Struct({
          read: Schema.optionalKey(Schema.Array(Schema.String)),
          'record:create': Schema.optionalKey(Schema.Array(Schema.String)),
          write: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    }),
  ),
})

export const getBucketsBucketIdGroupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      _limit: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      _sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      _token: Schema.optionalKey(Schema.String),
      _since: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      _to: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      _before: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      id: Schema.optionalKey(Schema.String),
      last_modified: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ),
      ),
      _fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'if-match': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/))),
      'if-none-match': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            members: Schema.Array(Schema.String).pipe(
              Schema.withDecodingDefault(Effect.succeed([])),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['members'].includes(key) || Schema.is(Schema.toEncoded(Schema.Unknown))(value),
            ),
          ),
        ),
      ).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
    }),
  ),
})

export const getBucketsBucketIdGroupsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bucket_id: Schema.String, id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      _fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'if-match': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/))),
      'if-none-match': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.StructWithRest(
        Schema.Struct({
          members: Schema.Array(Schema.String).pipe(Schema.withDecodingDefault(Effect.succeed([]))),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['members'].includes(key) || Schema.is(Schema.toEncoded(Schema.Unknown))(value),
          ),
        ),
      ),
      permissions: Schema.optionalKey(
        Schema.Struct({
          read: Schema.optionalKey(Schema.Array(Schema.String)),
          write: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    }),
  ),
})

export const getBucketsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      _fields: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'if-match': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/))),
      'if-none-match': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^"([0-9]+?)"$|\*/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            'collection:schema': Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            'group:schema': Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
            'record:schema': Schema.optionalKey(Schema.Record(Schema.String, Schema.Unknown)),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.entries(input).every(
              ([key, value]) =>
                ['collection:schema', 'group:schema', 'record:schema'].includes(key) ||
                Schema.is(Schema.toEncoded(Schema.Unknown))(value),
            ),
          ),
        ),
      ),
      permissions: Schema.optionalKey(
        Schema.Struct({
          'collection:create': Schema.optionalKey(Schema.Array(Schema.String)),
          'group:create': Schema.optionalKey(Schema.Array(Schema.String)),
          read: Schema.optionalKey(Schema.Array(Schema.String)),
          write: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    }),
  ),
})

export const getContributeJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.Unknown)),
})
