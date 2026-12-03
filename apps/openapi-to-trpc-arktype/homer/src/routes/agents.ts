import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AgentSearchRequestSchema,
  AgentSubListResponseSchema,
  AgentSubResponseSchema,
  AgentSubSchema,
  AgentTypeListResponseSchema,
  IdResponseSchema,
} from '../components'

const t = initTRPC.create()

export const agentsRouter = t.router({
  getAgentsSubscriptions: t.procedure
    .input(
      type({
        'page[limit]?': 'number.integer >= 1 & number.integer <= 1000',
        'page[cursor]?': 'string',
        'sort?': 'string',
        'filter[type]?': 'string',
        'filter[node]?': 'string',
      }),
    )
    .output(AgentSubListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentsSubscriptions: t.procedure
    .input(AgentSubSchema)
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentsSubscriptionsSubscriptionId: t.procedure
    .input(type({ subscriptionId: 'string' }))
    .output(AgentSubResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAgentsSubscriptionsSubscriptionId: t.procedure
    .input(
      type({
        subscriptionId: 'string',
        'uuid?': 'string',
        'gid?': 'number.integer',
        'host?': 'string',
        'port?': 'number.integer',
        'protocol?': 'string',
        'path?': 'string',
        'node?': 'string',
        'type?': 'string',
        'ttl?': 'number.integer',
        'create_date?': 'string',
        'expire_date?': 'string',
        'active?': 'number.integer',
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAgentsSubscriptionsSubscriptionId: t.procedure
    .input(type({ subscriptionId: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentsTypes: t.procedure
    .input(
      type({
        'page[limit]?': 'number.integer >= 1 & number.integer <= 1000',
        'page[cursor]?': 'string',
        'sort?': 'string',
        'search?': 'string',
      }),
    )
    .output(AgentTypeListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAgentsTypesType: t.procedure
    .input(
      type({
        type: 'string',
        'page[limit]?': 'number.integer >= 1 & number.integer <= 1000',
        'page[cursor]?': 'string',
        'sort?': 'string',
      }),
    )
    .output(AgentSubListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAgentsSearch: t.procedure
    .input(AgentSearchRequestSchema)
    .output(AgentSubListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
