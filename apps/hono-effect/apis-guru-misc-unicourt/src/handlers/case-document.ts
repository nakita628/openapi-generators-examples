import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const caseDocumentHandler = new Hono().get(
  '/caseDocument/:caseDocumentId',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        caseDocumentId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 18, {
            expected: 'a string of 18 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['CDOCag3e5eba43b870'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
