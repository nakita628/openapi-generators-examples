import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('OvertureService.DeleteLag'),
    }),
  ),
  validator('json', DeleteLagRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
