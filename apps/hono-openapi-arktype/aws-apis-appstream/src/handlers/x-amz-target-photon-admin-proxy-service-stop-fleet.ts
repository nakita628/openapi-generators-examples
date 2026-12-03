import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ConcurrentModificationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StopFleetResultSchema,
  StopFleetRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceStopFleetHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.StopFleet',
  describeRoute({
    operationId: 'StopFleet',
    description: 'Stops the specified fleet.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StopFleetResultSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.StopFleet'",
    }),
  ),
  validator('json', StopFleetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
