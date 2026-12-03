import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const caseDocumentDownloadHandler = new Hono().get(
  '/caseDocumentDownload/:caseDocumentId',
  sValidator('param', z.object({ caseDocumentId: z.string().length(18) })),
  sValidator(
    'query',
    z.object({ isPreviewDocument: z.stringbool().default(false).exactOptional() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
