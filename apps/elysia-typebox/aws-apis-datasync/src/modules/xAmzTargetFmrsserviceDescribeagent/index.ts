import { Elysia } from 'elysia'
import {
  AgentArnSchema,
  AgentStatusSchema,
  DescribeAgentRequestSchema,
  DescribeAgentResponseSchema,
  Ec2SecurityGroupArnSchema,
  Ec2SubnetArnSchema,
  EndpointSchema,
  EndpointTypeSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  PLSecurityGroupArnListSchema,
  PLSubnetArnListSchema,
  PrivateLinkConfigSchema,
  TagValueSchema,
  TimeSchema,
  VpcEndpointIdSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceDescribeagentModel } from './model'

export const xAmzTargetFmrsserviceDescribeagent = new Elysia()
  .model({
    AgentArn: AgentArnSchema,
    AgentStatus: AgentStatusSchema,
    DescribeAgentRequest: DescribeAgentRequestSchema,
    DescribeAgentResponse: DescribeAgentResponseSchema,
    Ec2SecurityGroupArn: Ec2SecurityGroupArnSchema,
    Ec2SubnetArn: Ec2SubnetArnSchema,
    Endpoint: EndpointSchema,
    EndpointType: EndpointTypeSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    PLSecurityGroupArnList: PLSecurityGroupArnListSchema,
    PLSubnetArnList: PLSubnetArnListSchema,
    PrivateLinkConfig: PrivateLinkConfigSchema,
    TagValue: TagValueSchema,
    Time: TimeSchema,
    VpcEndpointId: VpcEndpointIdSchema,
  })
  .post('/#X-Amz-Target=FmrsService.DescribeAgent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceDescribeagentModel.DescribeAgentHeaders,
    body: 'DescribeAgentRequest',
    response: {
      200: 'DescribeAgentResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        'Returns metadata about an DataSync agent, such as its name, endpoint type, and status.',
      operationId: 'DescribeAgent',
    },
  })
