import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { BankAccountIdentificationValidationRequestSchema } from '../components'

export const validateBankAccountIdentificationHandler = new Hono().post(
  '/validateBankAccountIdentification',
  sValidator('json', BankAccountIdentificationValidationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
