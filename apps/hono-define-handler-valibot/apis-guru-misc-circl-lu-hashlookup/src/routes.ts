import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const MaskErrorResponse = { description: 'When any error occurs on mask' }
export const ParseErrorResponse = { description: "When a mask can't be parsed" }

export const postBulkMd5Handler = defineHandler({})

export const postBulkSha1Handler = defineHandler({})

export const getChildrenSha1CountCursorHandler = defineHandler({
  param: v.object({
    sha1: v.string(),
    count: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    cursor: v.string(),
  }),
})

export const getInfoHandler = defineHandler({})

export const getLookupMd5Md5Handler = defineHandler({ param: v.object({ md5: v.string() }) })

export const getLookupSha1Sha1Handler = defineHandler({ param: v.object({ sha1: v.string() }) })

export const getLookupSha256Sha256Handler = defineHandler({
  param: v.object({ sha256: v.string() }),
})

export const getParentsSha1CountCursorHandler = defineHandler({
  param: v.object({
    sha1: v.string(),
    count: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    cursor: v.string(),
  }),
})

export const getSessionCreateNameHandler = defineHandler({ param: v.object({ name: v.string() }) })

export const getSessionGetNameHandler = defineHandler({ param: v.object({ name: v.string() }) })

export const getStatsTopHandler = defineHandler({})
