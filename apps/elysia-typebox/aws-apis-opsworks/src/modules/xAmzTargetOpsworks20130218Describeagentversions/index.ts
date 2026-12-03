import { Elysia } from 'elysia'
import {
  AgentVersionSchema,
  AgentVersionsSchema,
  DescribeAgentVersionsRequestSchema,
  DescribeAgentVersionsResultSchema,
  ResourceNotFoundExceptionSchema,
  StackConfigurationManagerSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DescribeagentversionsModel } from './model'

export const xAmzTargetOpsworks20130218Describeagentversions = new Elysia()
  .model({
    AgentVersion: AgentVersionSchema,
    AgentVersions: AgentVersionsSchema,
    DescribeAgentVersionsRequest: DescribeAgentVersionsRequestSchema,
    DescribeAgentVersionsResult: DescribeAgentVersionsResultSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StackConfigurationManager: StackConfigurationManagerSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.DescribeAgentVersions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218DescribeagentversionsModel.DescribeAgentVersionsHeaders,
    body: 'DescribeAgentVersionsRequest',
    response: {
      200: 'DescribeAgentVersionsResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Describes the available AWS OpsWorks Stacks agent versions. You must specify a stack ID or a configuration manager. <code>DescribeAgentVersions</code> returns a list of available agent versions for the specified stack or configuration manager.',
      operationId: 'DescribeAgentVersions',
    },
  })
