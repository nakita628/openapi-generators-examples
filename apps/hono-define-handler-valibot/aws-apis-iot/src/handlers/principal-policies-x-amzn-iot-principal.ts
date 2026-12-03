import { Hono } from 'hono'
import { getPrincipalPoliciesXAmznIotPrincipalHandler } from '../routes'

export const principalPoliciesXAmznIotPrincipalHandler = new Hono().get(
  '/principal-policies#x-amzn-iot-principal',
  getPrincipalPoliciesXAmznIotPrincipalHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
)
