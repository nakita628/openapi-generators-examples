import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ApplicationIDsFilterSchema,
  BooleanSchema,
  ListApplicationsResponseSchema,
  WaveIDsFilterSchema,
} from '../components'

const t = initTRPC.create()

export const ListApplicationsRouter = t.router({
  postListApplications: t.procedure
    .input(
      type({
        'maxResults?': 'string',
        'nextToken?': 'string',
        'filters?': type({
          'applicationIDs?': type(ApplicationIDsFilterSchema).and(
            type('unknown').describe('Filter applications list by application ID.'),
          ),
          'isArchived?': type(BooleanSchema).and(
            type('unknown').describe('Filter applications list by archival status.'),
          ),
          'waveIDs?': type(WaveIDsFilterSchema).and(
            type('unknown').describe('Filter applications list by wave ID.'),
          ),
        }).describe('Applications list filters.'),
      }),
    )
    .output(ListApplicationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
