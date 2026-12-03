import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const MaskErrorResponse = { description: 'When any error occurs on mask' }
export const ParseErrorResponse = { description: "When a mask can't be parsed" }

export const postBulkMd5Handler = defineHandler({})

export const postBulkSha1Handler = defineHandler({})

export const getChildrenSha1CountCursorHandler = defineHandler({
  param: z.object({
    sha1: z.string(),
    count: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    cursor: z.string(),
  }),
})

export const getInfoHandler = defineHandler({})

export const getLookupMd5Md5Handler = defineHandler({ param: z.object({ md5: z.string() }) })

export const getLookupSha1Sha1Handler = defineHandler({ param: z.object({ sha1: z.string() }) })

export const getLookupSha256Sha256Handler = defineHandler({
  param: z.object({ sha256: z.string() }),
})

export const getParentsSha1CountCursorHandler = defineHandler({
  param: z.object({
    sha1: z.string(),
    count: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    cursor: z.string(),
  }),
})

export const getSessionCreateNameHandler = defineHandler({ param: z.object({ name: z.string() }) })

export const getSessionGetNameHandler = defineHandler({ param: z.object({ name: z.string() }) })

export const getStatsTopHandler = defineHandler({})
