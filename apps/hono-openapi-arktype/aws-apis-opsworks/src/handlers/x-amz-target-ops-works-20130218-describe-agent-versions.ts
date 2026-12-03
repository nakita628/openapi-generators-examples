import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeAgentVersionsResultSchema,
  DescribeAgentVersionsRequestSchema,
} from '../components'

export const xAmzTargetOpsWorks20130218DescribeAgentVersionsHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.DescribeAgentVersions',
  describeRoute({
    operationId: 'DescribeAgentVersions',
    description:
      'Describes the available AWS OpsWorks Stacks agent versions. You must specify a stack ID or a configuration manager. <code>DescribeAgentVersions</code> returns a list of available agent versions for the specified stack or configuration manager.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeAgentVersionsResultSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': "'OpsWorks_20130218.DescribeAgentVersions'",
    }),
  ),
  validator('json', DescribeAgentVersionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
