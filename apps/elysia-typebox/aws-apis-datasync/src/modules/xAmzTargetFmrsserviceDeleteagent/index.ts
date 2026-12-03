import { Elysia } from 'elysia'
import {
  AgentArnSchema,
  DeleteAgentRequestSchema,
  DeleteAgentResponseSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceDeleteagentModel } from './model'

export const xAmzTargetFmrsserviceDeleteagent = new Elysia()
  .model({
    AgentArn: AgentArnSchema,
    DeleteAgentRequest: DeleteAgentRequestSchema,
    DeleteAgentResponse: DeleteAgentResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
  })
  .post('/#X-Amz-Target=FmrsService.DeleteAgent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceDeleteagentModel.DeleteAgentHeaders,
    body: 'DeleteAgentRequest',
    response: {
      200: 'DeleteAgentResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        "Deletes an agent. To specify which agent to delete, use the Amazon Resource Name (ARN) of the agent in your request. The operation disassociates the agent from your Amazon Web Services account. However, it doesn't delete the agent virtual machine (VM) from your on-premises environment.",
      operationId: 'DeleteAgent',
    },
  })
