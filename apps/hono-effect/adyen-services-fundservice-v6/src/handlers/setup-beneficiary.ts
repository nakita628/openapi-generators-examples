import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SetupBeneficiaryRequestSchema } from '../components'

export const setupBeneficiaryHandler = new Hono().post(
  '/setupBeneficiary',
  sValidator('json', Schema.toStandardSchemaV1(SetupBeneficiaryRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
