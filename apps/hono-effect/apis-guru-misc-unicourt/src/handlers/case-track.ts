import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CaseTrackRequestSchema } from '../components'

export const caseTrackHandler = new Hono()
  .put(
    '/caseTrack',
    sValidator('json', Schema.toStandardSchemaV1(CaseTrackRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/caseTrack/:caseId',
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
  .delete(
    '/caseTrack/:caseId',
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
