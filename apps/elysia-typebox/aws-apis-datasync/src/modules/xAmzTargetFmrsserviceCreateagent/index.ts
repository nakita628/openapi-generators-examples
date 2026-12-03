import { Elysia } from 'elysia'
import {
  ActivationKeySchema,
  AgentArnSchema,
  CreateAgentRequestSchema,
  CreateAgentResponseSchema,
  Ec2SecurityGroupArnSchema,
  Ec2SubnetArnSchema,
  InputTagListSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  PLSecurityGroupArnListSchema,
  PLSubnetArnListSchema,
  TagKeySchema,
  TagListEntrySchema,
  TagValueSchema,
  VpcEndpointIdSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceCreateagentModel } from './model'

export const xAmzTargetFmrsserviceCreateagent = new Elysia()
  .model({
    ActivationKey: ActivationKeySchema,
    AgentArn: AgentArnSchema,
    CreateAgentRequest: CreateAgentRequestSchema,
    CreateAgentResponse: CreateAgentResponseSchema,
    Ec2SecurityGroupArn: Ec2SecurityGroupArnSchema,
    Ec2SubnetArn: Ec2SubnetArnSchema,
    InputTagList: InputTagListSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    PLSecurityGroupArnList: PLSecurityGroupArnListSchema,
    PLSubnetArnList: PLSubnetArnListSchema,
    TagKey: TagKeySchema,
    TagListEntry: TagListEntrySchema,
    TagValue: TagValueSchema,
    VpcEndpointId: VpcEndpointIdSchema,
  })
  .post('/#X-Amz-Target=FmrsService.CreateAgent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceCreateagentModel.CreateAgentHeaders,
    body: 'CreateAgentRequest',
    response: {
      200: 'CreateAgentResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        '<p>Activates an DataSync agent that you have deployed in your storage environment. The activation process associates your agent with your account. In the activation process, you specify information such as the Amazon Web Services Region that you want to activate the agent in. You activate the agent in the Amazon Web Services Region where your target locations (in Amazon S3 or Amazon EFS) reside. Your tasks are created in this Amazon Web Services Region.</p> <p>You can activate the agent in a VPC (virtual private cloud) or provide the agent access to a VPC endpoint so you can run tasks without going over the public internet.</p> <p>You can use an agent for more than one location. If a task uses multiple agents, all of them need to have status AVAILABLE for the task to run. If you use multiple agents for a source location, the status of all the agents must be AVAILABLE for the task to run. </p> <p>Agents are automatically updated by Amazon Web Services on a regular basis, using a mechanism that ensures minimal interruption to your tasks.</p>',
      operationId: 'CreateAgent',
    },
  })
