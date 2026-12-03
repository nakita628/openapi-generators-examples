import { Hono } from 'hono'
import { postSetupBeneficiaryHandler } from '../routes'

export const setupBeneficiaryHandler = new Hono().post(
  '/setupBeneficiary',
  postSetupBeneficiaryHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
