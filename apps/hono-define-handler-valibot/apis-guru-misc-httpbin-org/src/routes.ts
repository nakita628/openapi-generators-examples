import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PostRedirectToRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: v.object({
        status_code: v.optional(v.pipe(v.number(), v.integer())),
        url: v.string(),
      }),
    },
  },
  required: true,
}

export const getAbsoluteRedirectNHandler = defineHandler({
  param: v.object({
    n: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getAnythingHandler = defineHandler({})

export const putAnythingHandler = defineHandler({})

export const postAnythingHandler = defineHandler({})

export const deleteAnythingHandler = defineHandler({})

export const patchAnythingHandler = defineHandler({})

export const traceAnythingHandler = defineHandler({})

export const getAnythingAnythingHandler = defineHandler({
  param: v.object({ anything: v.string() }),
})

export const putAnythingAnythingHandler = defineHandler({
  param: v.object({ anything: v.string() }),
})

export const postAnythingAnythingHandler = defineHandler({
  param: v.object({ anything: v.string() }),
})

export const deleteAnythingAnythingHandler = defineHandler({
  param: v.object({ anything: v.string() }),
})

export const patchAnythingAnythingHandler = defineHandler({
  param: v.object({ anything: v.string() }),
})

export const traceAnythingAnythingHandler = defineHandler({
  param: v.object({ anything: v.string() }),
})

export const getBase64ValueHandler = defineHandler({
  param: v.object({ value: v.optional(v.string(), 'SFRUUEJJTiBpcyBhd2Vzb21l') }),
})

export const getBasicAuthUserPasswdHandler = defineHandler({
  param: v.object({ user: v.string(), passwd: v.string() }),
})

export const getBearerHandler = defineHandler({
  header: v.partial(v.object({ authorization: v.string() })),
})

export const getBrotliHandler = defineHandler({})

export const getBytesNHandler = defineHandler({
  param: v.object({
    n: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getCacheHandler = defineHandler({
  header: v.partial(v.object({ 'if-modified-since': v.string(), 'if-none-match': v.string() })),
})

export const getCacheValueHandler = defineHandler({
  param: v.object({
    value: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getCookiesHandler = defineHandler({})

export const getCookiesDeleteHandler = defineHandler({
  query: v.partial(v.object({ freeform: v.string() })),
})

export const getCookiesSetHandler = defineHandler({
  query: v.partial(v.object({ freeform: v.string() })),
})

export const getCookiesSetNameValueHandler = defineHandler({
  param: v.object({ name: v.string(), value: v.string() }),
})

export const getDeflateHandler = defineHandler({})

export const getDelayDelayHandler = defineHandler({
  param: v.object({
    delay: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const putDelayDelayHandler = defineHandler({
  param: v.object({
    delay: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postDelayDelayHandler = defineHandler({
  param: v.object({
    delay: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const deleteDelayDelayHandler = defineHandler({
  param: v.object({
    delay: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchDelayDelayHandler = defineHandler({
  param: v.object({
    delay: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const traceDelayDelayHandler = defineHandler({
  param: v.object({
    delay: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const deleteDeleteHandler = defineHandler({})

export const getDenyHandler = defineHandler({})

export const getDigestAuthQopUserPasswdHandler = defineHandler({
  param: v.object({ qop: v.string(), user: v.string(), passwd: v.string() }),
})

export const getDigestAuthQopUserPasswdAlgorithmHandler = defineHandler({
  param: v.object({
    qop: v.string(),
    user: v.string(),
    passwd: v.string(),
    algorithm: v.optional(v.string(), 'MD5'),
  }),
})

export const getDigestAuthQopUserPasswdAlgorithmStaleAfterHandler = defineHandler({
  param: v.object({
    qop: v.string(),
    user: v.string(),
    passwd: v.string(),
    algorithm: v.optional(v.string(), 'MD5'),
    stale_after: v.optional(v.string(), 'never'),
  }),
})

export const getDripHandler = defineHandler({
  query: v.object({
    duration: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '2',
      ),
      v.metadata({ default: 2 }),
    ),
    numbytes: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    code: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '200',
      ),
      v.metadata({ default: 200 }),
    ),
    delay: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '2',
      ),
      v.metadata({ default: 2 }),
    ),
  }),
})

export const getEncodingUtf8Handler = defineHandler({})

export const getEtagEtagHandler = defineHandler({
  param: v.object({ etag: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string(), 'if-match': v.string() })),
})

export const getGetHandler = defineHandler({})

export const getGzipHandler = defineHandler({})

export const getHeadersHandler = defineHandler({})

export const getHiddenBasicAuthUserPasswdHandler = defineHandler({
  param: v.object({ user: v.string(), passwd: v.string() }),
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
  param: v.object({
    n: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    offset: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const patchPatchHandler = defineHandler({})

export const postPostHandler = defineHandler({})

export const putPutHandler = defineHandler({})

export const getRangeNumbytesHandler = defineHandler({
  param: v.object({
    numbytes: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getRedirectToHandler = defineHandler({
  query: v.object({
    url: v.string(),
    status_code: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
})

export const putRedirectToHandler = defineHandler({
  form: v.object({
    status_code: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    url: v.string(),
  }),
})

export const postRedirectToHandler = defineHandler({
  form: v.object({
    status_code: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    url: v.string(),
  }),
})

export const deleteRedirectToHandler = defineHandler({})

export const patchRedirectToHandler = defineHandler({})

export const traceRedirectToHandler = defineHandler({})

export const getRedirectNHandler = defineHandler({
  param: v.object({
    n: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getRelativeRedirectNHandler = defineHandler({
  param: v.object({
    n: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getResponseHeadersHandler = defineHandler({
  query: v.partial(v.object({ freeform: v.string() })),
})

export const postResponseHeadersHandler = defineHandler({
  query: v.partial(v.object({ freeform: v.string() })),
})

export const getRobotsTxtHandler = defineHandler({})

export const getStatusCodesHandler = defineHandler({ param: v.object({ codes: v.string() }) })

export const putStatusCodesHandler = defineHandler({ param: v.object({ codes: v.string() }) })

export const postStatusCodesHandler = defineHandler({ param: v.object({ codes: v.string() }) })

export const deleteStatusCodesHandler = defineHandler({ param: v.object({ codes: v.string() }) })

export const patchStatusCodesHandler = defineHandler({ param: v.object({ codes: v.string() }) })

export const traceStatusCodesHandler = defineHandler({ param: v.object({ codes: v.string() }) })

export const getStreamBytesNHandler = defineHandler({
  param: v.object({
    n: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getStreamNHandler = defineHandler({
  param: v.object({
    n: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getUserAgentHandler = defineHandler({})

export const getUuidHandler = defineHandler({})

export const getXmlHandler = defineHandler({})
