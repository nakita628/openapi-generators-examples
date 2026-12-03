import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const PostRedirectToRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: Schema.Struct({
        status_code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        url: Schema.String,
      }),
    },
  },
  required: true,
}

export const getAbsoluteRedirectNHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      n: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getAnythingHandler = defineHandler({})

export const putAnythingHandler = defineHandler({})

export const postAnythingHandler = defineHandler({})

export const deleteAnythingHandler = defineHandler({})

export const patchAnythingHandler = defineHandler({})

export const traceAnythingHandler = defineHandler({})

export const getAnythingAnythingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ anything: Schema.String })),
})

export const putAnythingAnythingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ anything: Schema.String })),
})

export const postAnythingAnythingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ anything: Schema.String })),
})

export const deleteAnythingAnythingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ anything: Schema.String })),
})

export const patchAnythingAnythingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ anything: Schema.String })),
})

export const traceAnythingAnythingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ anything: Schema.String })),
})

export const getBase64ValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('SFRUUEJJTiBpcyBhd2Vzb21l')),
      ),
    }),
  ),
})

export const getBasicAuthUserPasswdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, passwd: Schema.String })),
})

export const getBearerHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ authorization: Schema.optionalKey(Schema.String) }),
  ),
})

export const getBrotliHandler = defineHandler({})

export const getBytesNHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      n: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getCacheHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'if-modified-since': Schema.optionalKey(Schema.String),
      'if-none-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCacheValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getCookiesHandler = defineHandler({})

export const getCookiesDeleteHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ freeform: Schema.optionalKey(Schema.String) })),
})

export const getCookiesSetHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ freeform: Schema.optionalKey(Schema.String) })),
})

export const getCookiesSetNameValueHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, value: Schema.String })),
})

export const getDeflateHandler = defineHandler({})

export const getDelayDelayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      delay: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const putDelayDelayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      delay: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const postDelayDelayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      delay: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const deleteDelayDelayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      delay: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchDelayDelayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      delay: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const traceDelayDelayHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      delay: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const deleteDeleteHandler = defineHandler({})

export const getDenyHandler = defineHandler({})

export const getDigestAuthQopUserPasswdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ qop: Schema.String, user: Schema.String, passwd: Schema.String }),
  ),
})

export const getDigestAuthQopUserPasswdAlgorithmHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      qop: Schema.String,
      user: Schema.String,
      passwd: Schema.String,
      algorithm: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('MD5'))),
    }),
  ),
})

export const getDigestAuthQopUserPasswdAlgorithmStaleAfterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      qop: Schema.String,
      user: Schema.String,
      passwd: Schema.String,
      algorithm: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('MD5'))),
      stale_after: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('never'))),
    }),
  ),
})

export const getDripHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      duration: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
      numbytes: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      code: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(200))),
      delay: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(2))),
    }),
  ),
})

export const getEncodingUtf8Handler = defineHandler({})

export const getEtagEtagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ etag: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'if-none-match': Schema.optionalKey(Schema.String),
      'if-match': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getGetHandler = defineHandler({})

export const getGzipHandler = defineHandler({})

export const getHeadersHandler = defineHandler({})

export const getHiddenBasicAuthUserPasswdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ user: Schema.String, passwd: Schema.String })),
})

export const getHtmlHandler = defineHandler({})

export const getImageHandler = defineHandler({})

export const getImageJpegHandler = defineHandler({})

export const getImagePngHandler = defineHandler({})

export const getImageSvgHandler = defineHandler({})

export const getImageWebpHandler = defineHandler({})

export const getIpHandler = defineHandler({})

export const getJsonHandler = defineHandler({})

export const getLinksNOffsetHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      n: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const patchPatchHandler = defineHandler({})

export const postPostHandler = defineHandler({})

export const putPutHandler = defineHandler({})

export const getRangeNumbytesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      numbytes: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getRedirectToHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.String,
      status_code: Schema.optionalKey(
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
})

export const putRedirectToHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      status_code: Schema.optionalKey(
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
      url: Schema.String,
    }),
  ),
})

export const postRedirectToHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      status_code: Schema.optionalKey(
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
      url: Schema.String,
    }),
  ),
})

export const deleteRedirectToHandler = defineHandler({})

export const patchRedirectToHandler = defineHandler({})

export const traceRedirectToHandler = defineHandler({})

export const getRedirectNHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      n: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getRelativeRedirectNHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      n: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getResponseHeadersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ freeform: Schema.optionalKey(Schema.String) })),
})

export const postResponseHeadersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ freeform: Schema.optionalKey(Schema.String) })),
})

export const getRobotsTxtHandler = defineHandler({})

export const getStatusCodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ codes: Schema.String })),
})

export const putStatusCodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ codes: Schema.String })),
})

export const postStatusCodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ codes: Schema.String })),
})

export const deleteStatusCodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ codes: Schema.String })),
})

export const patchStatusCodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ codes: Schema.String })),
})

export const traceStatusCodesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ codes: Schema.String })),
})

export const getStreamBytesNHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      n: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getStreamNHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      n: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
})

export const getUserAgentHandler = defineHandler({})

export const getUuidHandler = defineHandler({})

export const getXmlHandler = defineHandler({})
