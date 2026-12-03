import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PostRedirectToRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: z.object({ status_code: z.int().exactOptional(), url: z.string() }),
    },
  },
  required: true,
}

export const getAbsoluteRedirectNHandler = defineHandler({
  param: z.object({
    n: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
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
  param: z.object({ anything: z.string() }),
})

export const putAnythingAnythingHandler = defineHandler({
  param: z.object({ anything: z.string() }),
})

export const postAnythingAnythingHandler = defineHandler({
  param: z.object({ anything: z.string() }),
})

export const deleteAnythingAnythingHandler = defineHandler({
  param: z.object({ anything: z.string() }),
})

export const patchAnythingAnythingHandler = defineHandler({
  param: z.object({ anything: z.string() }),
})

export const traceAnythingAnythingHandler = defineHandler({
  param: z.object({ anything: z.string() }),
})

export const getBase64ValueHandler = defineHandler({
  param: z.object({ value: z.string().default('SFRUUEJJTiBpcyBhd2Vzb21l') }),
})

export const getBasicAuthUserPasswdHandler = defineHandler({
  param: z.object({ user: z.string(), passwd: z.string() }),
})

export const getBearerHandler = defineHandler({
  header: z.object({ authorization: z.string().exactOptional() }),
})

export const getBrotliHandler = defineHandler({})

export const getBytesNHandler = defineHandler({
  param: z.object({
    n: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getCacheHandler = defineHandler({
  header: z.object({
    'if-modified-since': z.string().exactOptional(),
    'if-none-match': z.string().exactOptional(),
  }),
})

export const getCacheValueHandler = defineHandler({
  param: z.object({
    value: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getCookiesHandler = defineHandler({})

export const getCookiesDeleteHandler = defineHandler({
  query: z.object({ freeform: z.string().exactOptional() }),
})

export const getCookiesSetHandler = defineHandler({
  query: z.object({ freeform: z.string().exactOptional() }),
})

export const getCookiesSetNameValueHandler = defineHandler({
  param: z.object({ name: z.string(), value: z.string() }),
})

export const getDeflateHandler = defineHandler({})

export const getDelayDelayHandler = defineHandler({
  param: z.object({
    delay: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const putDelayDelayHandler = defineHandler({
  param: z.object({
    delay: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postDelayDelayHandler = defineHandler({
  param: z.object({
    delay: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const deleteDelayDelayHandler = defineHandler({
  param: z.object({
    delay: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchDelayDelayHandler = defineHandler({
  param: z.object({
    delay: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const traceDelayDelayHandler = defineHandler({
  param: z.object({
    delay: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const deleteDeleteHandler = defineHandler({})

export const getDenyHandler = defineHandler({})

export const getDigestAuthQopUserPasswdHandler = defineHandler({
  param: z.object({ qop: z.string(), user: z.string(), passwd: z.string() }),
})

export const getDigestAuthQopUserPasswdAlgorithmHandler = defineHandler({
  param: z.object({
    qop: z.string(),
    user: z.string(),
    passwd: z.string(),
    algorithm: z.string().default('MD5'),
  }),
})

export const getDigestAuthQopUserPasswdAlgorithmStaleAfterHandler = defineHandler({
  param: z.object({
    qop: z.string(),
    user: z.string(),
    passwd: z.string(),
    algorithm: z.string().default('MD5'),
    stale_after: z.string().default('never'),
  }),
})

export const getDripHandler = defineHandler({
  query: z.object({
    duration: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(2)
      .exactOptional(),
    numbytes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(10)
      .exactOptional(),
    code: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .default(200)
      .exactOptional(),
    delay: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(2)
      .exactOptional(),
  }),
})

export const getEncodingUtf8Handler = defineHandler({})

export const getEtagEtagHandler = defineHandler({
  param: z.object({ etag: z.string() }),
  header: z.object({
    'if-none-match': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const getGetHandler = defineHandler({})

export const getGzipHandler = defineHandler({})

export const getHeadersHandler = defineHandler({})

export const getHiddenBasicAuthUserPasswdHandler = defineHandler({
  param: z.object({ user: z.string(), passwd: z.string() }),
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
  param: z.object({
    n: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    offset: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const patchPatchHandler = defineHandler({})

export const postPostHandler = defineHandler({})

export const putPutHandler = defineHandler({})

export const getRangeNumbytesHandler = defineHandler({
  param: z.object({
    numbytes: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getRedirectToHandler = defineHandler({
  query: z.object({
    url: z.string(),
    status_code: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const putRedirectToHandler = defineHandler({
  form: z.object({
    status_code: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    url: z.string(),
  }),
})

export const postRedirectToHandler = defineHandler({
  form: z.object({
    status_code: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    url: z.string(),
  }),
})

export const deleteRedirectToHandler = defineHandler({})

export const patchRedirectToHandler = defineHandler({})

export const traceRedirectToHandler = defineHandler({})

export const getRedirectNHandler = defineHandler({
  param: z.object({
    n: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getRelativeRedirectNHandler = defineHandler({
  param: z.object({
    n: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getResponseHeadersHandler = defineHandler({
  query: z.object({ freeform: z.string().exactOptional() }),
})

export const postResponseHeadersHandler = defineHandler({
  query: z.object({ freeform: z.string().exactOptional() }),
})

export const getRobotsTxtHandler = defineHandler({})

export const getStatusCodesHandler = defineHandler({ param: z.object({ codes: z.string() }) })

export const putStatusCodesHandler = defineHandler({ param: z.object({ codes: z.string() }) })

export const postStatusCodesHandler = defineHandler({ param: z.object({ codes: z.string() }) })

export const deleteStatusCodesHandler = defineHandler({ param: z.object({ codes: z.string() }) })

export const patchStatusCodesHandler = defineHandler({ param: z.object({ codes: z.string() }) })

export const traceStatusCodesHandler = defineHandler({ param: z.object({ codes: z.string() }) })

export const getStreamBytesNHandler = defineHandler({
  param: z.object({
    n: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getStreamNHandler = defineHandler({
  param: z.object({
    n: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getUserAgentHandler = defineHandler({})

export const getUuidHandler = defineHandler({})

export const getXmlHandler = defineHandler({})
