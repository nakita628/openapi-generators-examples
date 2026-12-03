import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const caseDocumentHandler = new Hono().get(
  '/caseDocument/:caseDocumentId',
  sValidator(
    'param',
    v.object({
      caseDocumentId: v.pipe(
        v.pipe(v.string(), v.codePoints(18)),
        v.metadata({ examples: ['CDOCag3e5eba43b870'] }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
