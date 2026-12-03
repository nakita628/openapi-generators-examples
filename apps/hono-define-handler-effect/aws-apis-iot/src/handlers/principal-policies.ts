import { Hono } from 'hono'
import {
  putPrincipalPoliciesPolicyNameXAmznIotPrincipalHandler,
  deletePrincipalPoliciesPolicyNameXAmznIotPrincipalHandler,
} from '../routes'

export const principalPoliciesHandler = new Hono()
  .put(
    '/principal-policies/:policyName#x-amzn-iot-principal',
    putPrincipalPoliciesPolicyNameXAmznIotPrincipalHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/principal-policies/:policyName#x-amzn-iot-principal',
    deletePrincipalPoliciesPolicyNameXAmznIotPrincipalHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
