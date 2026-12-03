import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const v3Handler = new Hono().post(
  '/v3/generate-upload-url',
  sValidator(
    'json',
    v.object({
      sessionId: v.string(),
      blockId: v.string(),
      fileName: v.string(),
      fileType: v.optional(v.string()),
      fileSize: v.optional(v.number()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
