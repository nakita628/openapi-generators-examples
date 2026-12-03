import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PostRedirectToRequestBody = {
  content: {
    'application/x-www-form-urlencoded': {
      schema: type({ 'status_code?': 'number.integer', url: 'string' }),
    },
  },
  required: true,
}

export const getAbsoluteRedirectNHandler = defineHandler({
  param: {
    '~standard': type({
      n: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getAnythingHandler = defineHandler({})

export const putAnythingHandler = defineHandler({})

export const postAnythingHandler = defineHandler({})

export const deleteAnythingHandler = defineHandler({})

export const patchAnythingHandler = defineHandler({})

export const traceAnythingHandler = defineHandler({})

export const getAnythingAnythingHandler = defineHandler({
  param: { '~standard': type({ anything: 'string' })['~standard'] },
})

export const putAnythingAnythingHandler = defineHandler({
  param: { '~standard': type({ anything: 'string' })['~standard'] },
})

export const postAnythingAnythingHandler = defineHandler({
  param: { '~standard': type({ anything: 'string' })['~standard'] },
})

export const deleteAnythingAnythingHandler = defineHandler({
  param: { '~standard': type({ anything: 'string' })['~standard'] },
})

export const patchAnythingAnythingHandler = defineHandler({
  param: { '~standard': type({ anything: 'string' })['~standard'] },
})

export const traceAnythingAnythingHandler = defineHandler({
  param: { '~standard': type({ anything: 'string' })['~standard'] },
})

export const getBase64ValueHandler = defineHandler({
  param: { '~standard': type({ value: 'string' })['~standard'] },
})

export const getBasicAuthUserPasswdHandler = defineHandler({
  param: { '~standard': type({ user: 'string', passwd: 'string' })['~standard'] },
})

export const getBearerHandler = defineHandler({
  header: { '~standard': type({ 'authorization?': 'string' })['~standard'] },
})

export const getBrotliHandler = defineHandler({})

export const getBytesNHandler = defineHandler({
  param: {
    '~standard': type({
      n: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getCacheHandler = defineHandler({
  header: {
    '~standard': type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })['~standard'],
  },
})

export const getCacheValueHandler = defineHandler({
  param: {
    '~standard': type({
      value: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getCookiesHandler = defineHandler({})

export const getCookiesDeleteHandler = defineHandler({
  query: { '~standard': type({ 'freeform?': 'string' })['~standard'] },
})

export const getCookiesSetHandler = defineHandler({
  query: { '~standard': type({ 'freeform?': 'string' })['~standard'] },
})

export const getCookiesSetNameValueHandler = defineHandler({
  param: { '~standard': type({ name: 'string', value: 'string' })['~standard'] },
})

export const getDeflateHandler = defineHandler({})

export const getDelayDelayHandler = defineHandler({
  param: {
    '~standard': type({
      delay: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const putDelayDelayHandler = defineHandler({
  param: {
    '~standard': type({
      delay: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postDelayDelayHandler = defineHandler({
  param: {
    '~standard': type({
      delay: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const deleteDelayDelayHandler = defineHandler({
  param: {
    '~standard': type({
      delay: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchDelayDelayHandler = defineHandler({
  param: {
    '~standard': type({
      delay: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const traceDelayDelayHandler = defineHandler({
  param: {
    '~standard': type({
      delay: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const deleteDeleteHandler = defineHandler({})

export const getDenyHandler = defineHandler({})

export const getDigestAuthQopUserPasswdHandler = defineHandler({
  param: { '~standard': type({ qop: 'string', user: 'string', passwd: 'string' })['~standard'] },
})

export const getDigestAuthQopUserPasswdAlgorithmHandler = defineHandler({
  param: {
    '~standard': type({ qop: 'string', user: 'string', passwd: 'string', algorithm: 'string' })[
      '~standard'
    ],
  },
})

export const getDigestAuthQopUserPasswdAlgorithmStaleAfterHandler = defineHandler({
  param: {
    '~standard': type({
      qop: 'string',
      user: 'string',
      passwd: 'string',
      algorithm: 'string',
      stale_after: 'string',
    })['~standard'],
  },
})

export const getDripHandler = defineHandler({
  query: {
    '~standard': type({
      'duration?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'numbytes?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'code?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'delay?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})

export const getEncodingUtf8Handler = defineHandler({})

export const getEtagEtagHandler = defineHandler({
  param: { '~standard': type({ etag: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string', 'if-match?': 'string' })['~standard'] },
})

export const getGetHandler = defineHandler({})

export const getGzipHandler = defineHandler({})

export const getHeadersHandler = defineHandler({})

export const getHiddenBasicAuthUserPasswdHandler = defineHandler({
  param: { '~standard': type({ user: 'string', passwd: 'string' })['~standard'] },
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
  param: {
    '~standard': type({
      n: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      offset: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const patchPatchHandler = defineHandler({})

export const postPostHandler = defineHandler({})

export const putPutHandler = defineHandler({})

export const getRangeNumbytesHandler = defineHandler({
  param: {
    '~standard': type({
      numbytes: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getRedirectToHandler = defineHandler({
  query: {
    '~standard': type({
      url: 'string',
      'status_code?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const putRedirectToHandler = defineHandler({
  form: {
    '~standard': type({
      'status_code?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      url: 'string',
    })['~standard'],
  },
})

export const postRedirectToHandler = defineHandler({
  form: {
    '~standard': type({
      'status_code?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      url: 'string',
    })['~standard'],
  },
})

export const deleteRedirectToHandler = defineHandler({})

export const patchRedirectToHandler = defineHandler({})

export const traceRedirectToHandler = defineHandler({})

export const getRedirectNHandler = defineHandler({
  param: {
    '~standard': type({
      n: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getRelativeRedirectNHandler = defineHandler({
  param: {
    '~standard': type({
      n: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getResponseHeadersHandler = defineHandler({
  query: { '~standard': type({ 'freeform?': 'string' })['~standard'] },
})

export const postResponseHeadersHandler = defineHandler({
  query: { '~standard': type({ 'freeform?': 'string' })['~standard'] },
})

export const getRobotsTxtHandler = defineHandler({})

export const getStatusCodesHandler = defineHandler({
  param: { '~standard': type({ codes: 'string' })['~standard'] },
})

export const putStatusCodesHandler = defineHandler({
  param: { '~standard': type({ codes: 'string' })['~standard'] },
})

export const postStatusCodesHandler = defineHandler({
  param: { '~standard': type({ codes: 'string' })['~standard'] },
})

export const deleteStatusCodesHandler = defineHandler({
  param: { '~standard': type({ codes: 'string' })['~standard'] },
})

export const patchStatusCodesHandler = defineHandler({
  param: { '~standard': type({ codes: 'string' })['~standard'] },
})

export const traceStatusCodesHandler = defineHandler({
  param: { '~standard': type({ codes: 'string' })['~standard'] },
})

export const getStreamBytesNHandler = defineHandler({
  param: {
    '~standard': type({
      n: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getStreamNHandler = defineHandler({
  param: {
    '~standard': type({
      n: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getUserAgentHandler = defineHandler({})

export const getUuidHandler = defineHandler({})

export const getXmlHandler = defineHandler({})
