import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NewSecretSchema, SecretUpdateSchema } from '../components'

export const secretsHandler = new Hono()
  .get(
    '/secrets',
    sValidator(
      'query',
      type({
        'nextToken?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets',
    sValidator(
      'header',
      type({
        'idempotency-key?': type('string')
          .and(/^[a-z0-9-]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters')),
      }),
    ),
    sValidator('json', NewSecretSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/secrets/:secretID',
    sValidator(
      'param',
      type({
        secretID: type('string').describe(
          'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/secrets/:secretID',
    sValidator(
      'param',
      type({
        secretID: type('string').describe(
          'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
        ),
      }),
    ),
    sValidator('json', SecretUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/secrets/:secretID',
    sValidator(
      'param',
      type({
        secretID: type('string').describe(
          'Identifier of the secret (sec_ prefixed), or its canonical lower-case name\n',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
