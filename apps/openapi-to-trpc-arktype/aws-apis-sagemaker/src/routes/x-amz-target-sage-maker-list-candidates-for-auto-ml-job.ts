import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AutoMLJobNameSchema,
  AutoMLSortOrderSchema,
  CandidateNameSchema,
  CandidateSortBySchema,
  CandidateStatusSchema,
  ListCandidatesForAutoMLJobResponseSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListCandidatesForAutoMLJobRouter = t.router({
  postXAmzTargetSageMakerListCandidatesForAutoMLJob: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        AutoMLJobName: type(AutoMLJobNameSchema).and(
          type('unknown').describe(
            "List the candidates created for the job by providing the job's name.",
          ),
        ),
        'StatusEquals?': type(CandidateStatusSchema).and(
          type('unknown').describe('List the candidates for the job and filter by status.'),
        ),
        'CandidateNameEquals?': type(CandidateNameSchema).and(
          type('unknown').describe('List the candidates for the job and filter by candidate name.'),
        ),
        'SortOrder?': type(AutoMLSortOrderSchema).and(
          type('unknown').describe(
            'The sort order for the results. The default is <code>Ascending</code>.',
          ),
        ),
        'SortBy?': type(CandidateSortBySchema).and(
          type('unknown').describe(
            'The parameter by which to sort the results. The default is <code>Descending</code>.',
          ),
        ),
      }),
    )
    .output(ListCandidatesForAutoMLJobResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
