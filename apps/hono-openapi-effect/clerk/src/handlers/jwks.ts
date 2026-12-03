import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'
import { WellKnownJWKSResponse } from '../components'

export const jwksHandler = new Hono().get(
  '/jwks',
  describeRoute({
    operationId: 'GetJWKS',
    summary: 'Retrieve the JSON Web Key Set of the instance',
    description: 'Retrieve the JSON Web Key Set of the instance',
    tags: ['JWKS'],
    responses: { '200': WellKnownJWKSResponse },
  }),
  (c) => { throw new Error('Not implemented') },
)
