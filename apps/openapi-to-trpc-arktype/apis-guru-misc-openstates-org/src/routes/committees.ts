import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CommitteeClassificationSchema,
  CommitteeIncludeSchema,
  CommitteeListSchema,
  CommitteeSchema,
  OrgClassificationSchema,
} from '../components'

const t = initTRPC.create()

export const committeesRouter = t.router({
  getCommittees: t.procedure
    .input(
      type({
        'jurisdiction?': type('string').describe('Filter by jurisdiction name or ID.'),
        'classification?': CommitteeClassificationSchema,
        'parent?': type('string').describe('ocd-organization ID of parent committee.'),
        'chamber?': OrgClassificationSchema.describe(
          'Chamber of committee, generally upper or lower.',
        ),
        'include?': type(CommitteeIncludeSchema)
          .array()
          .describe('Additional includes for the Committee response.'),
        'apikey?': 'string',
        'page?': 'number.integer',
        'per_page?': 'number.integer',
      }),
    )
    .output(CommitteeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommitteesCommitteeId: t.procedure
    .input(
      type({
        committee_id: 'string',
        'include?': type(CommitteeIncludeSchema)
          .array()
          .describe('Additional includes for the Committee response.'),
        'apikey?': 'string',
      }),
    )
    .output(CommitteeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
