import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const caseDocumentHandler = new Hono().get(
  '/caseDocument/:caseDocumentId',
  tbValidator(
    'param',
    Type.Object({
      caseDocumentId: Type.String({
        minLength: 18,
        maxLength: 18,
        examples: ['CDOCag3e5eba43b870'],
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
