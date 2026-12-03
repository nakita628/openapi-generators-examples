import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DescribeReplicationConfigurationTemplatesResponseSchema,
  ReplicationConfigurationTemplateIDSchema,
} from '../components'

const t = initTRPC.create()

export const DescribeReplicationConfigurationTemplatesRouter = t.router({
  postDescribeReplicationConfigurationTemplates: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'replicationConfigurationTemplateIDs?': type(
          type(ReplicationConfigurationTemplateIDSchema).array(),
        )
          .and(type('0 <= unknown[] <= 200'))
          .describe('Request to describe Replication Configuration template by template IDs.'),
      }),
    )
    .output(DescribeReplicationConfigurationTemplatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
