import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { BankAccountIdentificationValidationRequestSchema } from '../components'

export const validateBankAccountIdentificationHandler = new Hono().post(
  '/validateBankAccountIdentification',
  tbValidator('json', BankAccountIdentificationValidationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
