import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  DirectConnectServerExceptionSchema,
  DirectConnectClientExceptionSchema,
  LagSchema,
  DeleteLagRequestSchema,
} from '../components'

export const xAmzTargetOvertureServiceDeleteLagHandler = new Hono().post(
  '/#X-Amz-Target=OvertureService.DeleteLag',
  describeRoute({
    operationId: 'DeleteLag',
    description:
      'Deletes the specified link aggregation group (LAG). You cannot delete a LAG if it has active virtual interfaces or hosted connections.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(LagSchema) } },
      },
      '480': {
        description: 'DirectConnectServerException',
        content: { 'application/json': { schema: resolver(DirectConnectServerExceptionSchema) } },
      },
      '481': {
        description: 'DirectConnectClientException',
        content: { 'application/json': { schema: resolver(DirectConnectClientExceptionSchema) } },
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
      'x-amz-target': "'OvertureService.DeleteLag'",
    }),
  ),
  validator('json', DeleteLagRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
