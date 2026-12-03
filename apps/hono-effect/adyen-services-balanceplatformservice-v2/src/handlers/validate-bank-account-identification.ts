import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { BankAccountIdentificationValidationRequestSchema } from '../components'

export const validateBankAccountIdentificationHandler = new Hono().post(
  '/validateBankAccountIdentification',
  sValidator('json', Schema.toStandardSchemaV1(BankAccountIdentificationValidationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
