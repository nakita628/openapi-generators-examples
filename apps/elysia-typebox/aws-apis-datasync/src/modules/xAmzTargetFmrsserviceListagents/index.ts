import { Elysia } from 'elysia'
import {
  AgentArnSchema,
  AgentListSchema,
  AgentListEntrySchema,
  AgentStatusSchema,
  InternalExceptionSchema,
  InvalidRequestExceptionSchema,
  ListAgentsRequestSchema,
  ListAgentsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetFmrsserviceListagentsModel } from './model'

export const xAmzTargetFmrsserviceListagents = new Elysia()
  .model({
    AgentArn: AgentArnSchema,
    AgentList: AgentListSchema,
    AgentListEntry: AgentListEntrySchema,
    AgentStatus: AgentStatusSchema,
    InternalException: InternalExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListAgentsRequest: ListAgentsRequestSchema,
    ListAgentsResponse: ListAgentsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=FmrsService.ListAgents', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetFmrsserviceListagentsModel.ListAgentsQuery,
    headers: XAmzTargetFmrsserviceListagentsModel.ListAgentsHeaders,
    body: 'ListAgentsRequest',
    response: {
      200: 'ListAgentsResponse',
      480: 'InvalidRequestException',
      481: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of DataSync agents that belong to an Amazon Web Services account in the Amazon Web Services Region specified in the request.</p> <p>With pagination, you can reduce the number of agents returned in a response. If you get a truncated list of agents in a response, the response contains a marker that you can specify in your next request to fetch the next page of agents.</p> <p> <code>ListAgents</code> is eventually consistent. This means the result of running the operation might not reflect that you just created or deleted an agent. For example, if you create an agent with <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_CreateAgent.html">CreateAgent</a> and then immediately run <code>ListAgents</code>, that agent might not show up in the list right away. In situations like this, you can always confirm whether an agent has been created (or deleted) by using <a href="https://docs.aws.amazon.com/datasync/latest/userguide/API_DescribeAgent.html">DescribeAgent</a>.</p>',
      operationId: 'ListAgents',
    },
  })
