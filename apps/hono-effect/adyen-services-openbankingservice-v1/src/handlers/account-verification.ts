import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AccountVerificationRoutesRequestSchema } from '../components'

export const accountVerificationHandler = new Hono()
  .get(
    '/accountVerification/reports/:code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accountVerification/routes',
    sValidator('json', Schema.toStandardSchemaV1(AccountVerificationRoutesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
