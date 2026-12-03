import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterCombinationExceptionSchema,
  DescribeSessionsResultSchema,
  DescribeSessionsRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeSessionsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeSessions',
  describeRoute({
    operationId: 'DescribeSessions',
    description:
      'Retrieves a list that describes the streaming sessions for a specified stack and fleet. If a UserId is provided for the stack and fleet, only streaming sessions for that user are described. If an authentication type is not provided, the default is to authenticate users using a streaming URL.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeSessionsResultSchema) } },
      },
      '480': {
        description: 'InvalidParameterCombinationException',
        content: {
          'application/json': { schema: resolver(InvalidParameterCombinationExceptionSchema) },
        },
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
      'x-amz-target': z.literal('PhotonAdminProxyService.DescribeSessions'),
    }),
  ),
  validator('json', DescribeSessionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
