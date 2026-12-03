import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const MaskErrorResponse = { description: 'When any error occurs on mask' }
export const ParseErrorResponse = { description: "When a mask can't be parsed" }

export const postBulkMd5Handler = defineHandler({})

export const postBulkSha1Handler = defineHandler({})

export const getChildrenSha1CountCursorHandler = defineHandler({
  param: {
    '~standard': type({
      sha1: 'string',
      count: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cursor: 'string',
    })['~standard'],
  },
})

export const getInfoHandler = defineHandler({})

export const getLookupMd5Md5Handler = defineHandler({
  param: { '~standard': type({ md5: 'string' })['~standard'] },
})

export const getLookupSha1Sha1Handler = defineHandler({
  param: { '~standard': type({ sha1: 'string' })['~standard'] },
})

export const getLookupSha256Sha256Handler = defineHandler({
  param: { '~standard': type({ sha256: 'string' })['~standard'] },
})

export const getParentsSha1CountCursorHandler = defineHandler({
  param: {
    '~standard': type({
      sha1: 'string',
      count: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      cursor: 'string',
    })['~standard'],
  },
})

export const getSessionCreateNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
})

export const getSessionGetNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
})

export const getStatsTopHandler = defineHandler({})
