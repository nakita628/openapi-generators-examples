import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  GetConnectionStatusResponseSchema,
  GetConnectionStatusRequestSchema,
} from '../components'

export const xAmzTargetAmazonSsmGetConnectionStatusHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetConnectionStatus',
  describeRoute({
    operationId: 'GetConnectionStatus',
    description:
      'Retrieves the Session Manager connection status for a managed node to determine whether it is running and ready to receive Session Manager connections.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetConnectionStatusResponseSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': "'AmazonSSM.GetConnectionStatus'",
    }),
  ),
  validator('json', GetConnectionStatusRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
