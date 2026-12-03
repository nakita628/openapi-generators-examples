import { Elysia } from 'elysia'
import {
  AgentArnSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  TagValueSchema,
  UpdateAgentRequestSchema,
  UpdateAgentResponseSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceUpdateagentModel } from './model'

export const xAmzTargetFmrsserviceUpdateagent = new Elysia()
  .model({
    AgentArn: AgentArnSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    TagValue: TagValueSchema,
    UpdateAgentRequest: UpdateAgentRequestSchema,
    UpdateAgentResponse: UpdateAgentResponseSchema,
  })
  .post('/#X-Amz-Target=FmrsService.UpdateAgent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetFmrsserviceUpdateagentModel.UpdateAgentHeaders,
    body: 'UpdateAgentRequest',
    response: {
      200: 'UpdateAgentResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: { tags: [], description: 'Updates the name of an agent.', operationId: 'UpdateAgent' },
  })
