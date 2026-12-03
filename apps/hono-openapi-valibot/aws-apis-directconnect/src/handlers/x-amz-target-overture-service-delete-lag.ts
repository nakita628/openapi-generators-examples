import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('OvertureService.DeleteLag'),
    }),
  ),
  validator('json', DeleteLagRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
