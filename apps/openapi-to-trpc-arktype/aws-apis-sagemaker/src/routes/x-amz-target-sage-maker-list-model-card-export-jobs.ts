import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EntityNameSchema,
  IntegerSchema,
  ListModelCardExportJobsResponseSchema,
  ModelCardExportJobSortBySchema,
  ModelCardExportJobSortOrderSchema,
  ModelCardExportJobStatusSchema,
  TimestampSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSageMakerListModelCardExportJobsRouter = t.router({
  postXAmzTargetSageMakerListModelCardExportJobs: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        ModelCardName: type(EntityNameSchema).and(
          type('unknown').describe('List export jobs for the model card with the specified name.'),
        ),
        'ModelCardVersion?': type(IntegerSchema).and(
          type('unknown').describe(
            'List export jobs for the model card with the specified version.',
          ),
        ),
        'CreationTimeAfter?': type(TimestampSchema).and(
          type('unknown').describe(
            'Only list model card export jobs that were created after the time specified.',
          ),
        ),
        'CreationTimeBefore?': type(TimestampSchema).and(
          type('unknown').describe(
            'Only list model card export jobs that were created before the time specified.',
          ),
        ),
        'ModelCardExportJobNameContains?': type(EntityNameSchema).and(
          type('unknown').describe(
            'Only list model card export jobs with names that contain the specified string.',
          ),
        ),
        'StatusEquals?': type(ModelCardExportJobStatusSchema).and(
          type('unknown').describe('Only list model card export jobs with the specified status.'),
        ),
        'SortBy?': type(ModelCardExportJobSortBySchema).and(
          type('unknown').describe(
            'Sort model card export jobs by either name or creation time. Sorts by creation time by default.',
          ),
        ),
        'SortOrder?': type(ModelCardExportJobSortOrderSchema).and(
          type('unknown').describe('Sort model card export jobs by ascending or descending order.'),
        ),
      }),
    )
    .output(ListModelCardExportJobsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
