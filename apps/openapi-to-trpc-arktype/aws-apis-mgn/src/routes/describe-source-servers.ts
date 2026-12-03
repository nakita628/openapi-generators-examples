import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BooleanSchema,
  DescribeSourceServersRequestApplicationIDsSchema,
  DescribeSourceServersRequestFiltersIDsSchema,
  DescribeSourceServersResponseSchema,
  LifeCycleStatesSchema,
  ReplicationTypesSchema,
} from '../components'

const t = initTRPC.create()

export const DescribeSourceServersRouter = t.router({
  postDescribeSourceServers: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filters?': type({
          'applicationIDs?': type(DescribeSourceServersRequestApplicationIDsSchema).and(
            type('unknown').describe('Request to filter Source Servers list by application IDs.'),
          ),
          'isArchived?': type(BooleanSchema).and(
            type('unknown').describe('Request to filter Source Servers list by archived.'),
          ),
          'lifeCycleStates?': type(LifeCycleStatesSchema).and(
            type('unknown').describe('Request to filter Source Servers list by life cycle states.'),
          ),
          'replicationTypes?': type(ReplicationTypesSchema).and(
            type('unknown').describe('Request to filter Source Servers list by replication type.'),
          ),
          'sourceServerIDs?': type(DescribeSourceServersRequestFiltersIDsSchema).and(
            type('unknown').describe('Request to filter Source Servers list by Source Server ID.'),
          ),
        }).describe('Request to filter Source Servers list.'),
      }),
    )
    .output(DescribeSourceServersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
