import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AgentStatusTypeSchema,
  CreateAgentStatusResponseSchema,
  DescribeAgentStatusResponseSchema,
  ListAgentStatusResponseSchema,
  TagValueSchema,
} from '../components'

const t = initTRPC.create()

export const agentStatusRouter = t.router({
  getAgentStatusInstanceId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'AgentStatusTypes?': type(type(AgentStatusTypeSchema).array()).and(type('unknown[] <= 3')),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListAgentStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAgentStatusInstanceId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
          .describe('The name of the status.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('The description of the status.'),
        State: type("'ENABLED' | 'DISABLED'").describe('The state of the status.'),
        'DisplayOrder?': type('number.integer >= 1 & number.integer <= 50').describe(
          'The display order of the status.',
        ),
        'Tags?': type({ '[string]': TagValueSchema }).describe(
          'The tags used to organize, track, or control access for this resource. For example, { "tags": {"key1":"value1", "key2":"value2"} }.',
        ),
      }),
    )
    .output(CreateAgentStatusResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentStatusInstanceIdAgentStatusId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        AgentStatusId: 'string',
      }),
    )
    .output(DescribeAgentStatusResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentStatusInstanceIdAgentStatusId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        AgentStatusId: 'string',
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))
          .describe('The name of the agent status.'),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
          .describe('The description of the agent status.'),
        'State?': type("'ENABLED' | 'DISABLED'").describe('The state of the agent status.'),
        'DisplayOrder?': type('number.integer >= 1 & number.integer <= 50').describe(
          'The display order of the agent status.',
        ),
        'ResetOrderNumber?': type('boolean').describe(
          'A number indicating the reset order of the agent status.',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
