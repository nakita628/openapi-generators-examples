import { Hono } from 'hono'
import { getPolicyPrincipalsXAmznIotPolicyHandler } from '../routes'

export const policyPrincipalsXAmznIotPolicyHandler = new Hono().get(
  '/policy-principals#x-amzn-iot-policy',
  getPolicyPrincipalsXAmznIotPolicyHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
