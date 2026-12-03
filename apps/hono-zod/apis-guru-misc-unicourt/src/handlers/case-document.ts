import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const caseDocumentHandler = new Hono().get(
  '/caseDocument/:caseDocumentId',
  sValidator(
    'param',
    z.object({
      caseDocumentId: z
        .string()
        .length(18)
        .meta({ examples: ['CDOCag3e5eba43b870'] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
