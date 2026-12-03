import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalExceptionSchema,
  DescribeAgentResponseSchema,
  DescribeAgentRequestSchema,
} from '../components'

export const xAmzTargetFmrsServiceDescribeAgentHandler = new Hono().post(
  '/#X-Amz-Target=FmrsService.DescribeAgent',
  describeRoute({
    operationId: 'DescribeAgent',
    description:
      'Returns metadata about an DataSync agent, such as its name, endpoint type, and status.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAgentResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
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
      'x-amz-target': "'FmrsService.DescribeAgent'",
    }),
  ),
  validator('json', DescribeAgentRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
