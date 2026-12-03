import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalServiceExceptionSchema,
  UnauthorizedExceptionSchema,
  ListComputeOutputSchema,
  ListComputeInputSchema,
} from '../components'

export const xAmzTargetGameLiftListComputeHandler = new Hono().post(
  '/#X-Amz-Target=GameLift.ListCompute',
  describeRoute({
    operationId: 'ListCompute',
    description:
      'Retrieves all compute resources registered to a fleet in your Amazon Web Services account. You can filter the result set by location.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListComputeOutputSchema) } },
      },
      '480': {
        description: 'UnauthorizedException',
        content: { 'application/json': { schema: resolver(UnauthorizedExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
    },
  }),
  validator(
    'query',
    z.object({ Limit: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  ),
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
      'x-amz-target': z.literal('GameLift.ListCompute'),
    }),
  ),
  validator('json', ListComputeInputSchema),
  (c) => { throw new Error('Not implemented') },
)
