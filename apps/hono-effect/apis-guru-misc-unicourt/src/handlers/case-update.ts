import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CaseUpdateRequestSchema } from '../components'

export const caseUpdateHandler = new Hono()
  .put(
    '/caseUpdate',
    sValidator('json', Schema.toStandardSchemaV1(CaseUpdateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/caseUpdate/:caseId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          caseId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length === 18, {
              expected: 'a string of 18 characters',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
