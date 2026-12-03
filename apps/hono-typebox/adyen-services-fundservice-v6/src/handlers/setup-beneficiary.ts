import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SetupBeneficiaryRequestSchema } from '../components'

export const setupBeneficiaryHandler = new Hono().post(
  '/setupBeneficiary',
  tbValidator('json', SetupBeneficiaryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
