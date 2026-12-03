import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v3Handler = new Hono().post(
  '/v3/generate-upload-url',
  sValidator(
    'json',
    z.object({
      sessionId: z.string(),
      blockId: z.string(),
      fileName: z.string(),
      fileType: z.string().exactOptional(),
      fileSize: z.number().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
