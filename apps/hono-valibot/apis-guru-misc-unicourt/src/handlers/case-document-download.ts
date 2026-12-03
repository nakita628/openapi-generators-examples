import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const caseDocumentDownloadHandler = new Hono().get(
  '/caseDocumentDownload/:caseDocumentId',
  sValidator('param', v.object({ caseDocumentId: v.pipe(v.string(), v.codePoints(18)) })),
  sValidator(
    'query',
    v.object({
      isPreviewDocument: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
