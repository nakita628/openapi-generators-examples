import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SetupBeneficiaryRequestSchema } from '../components'

export const setupBeneficiaryHandler = new Hono().post(
  '/setupBeneficiary',
  sValidator('json', SetupBeneficiaryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
