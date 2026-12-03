import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ValidateAccountNameRequestSchema } from '../components'

export const accountNameValidationHandler = new Hono().post(
  '/account-name-validation',
  sValidator(
    'header',
    type({
      authorization: 'string',
      'revolut-api-timestamp?': 'string',
      'revolut-api-signature?': 'string',
    }),
  ),
  sValidator('json', ValidateAccountNameRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
