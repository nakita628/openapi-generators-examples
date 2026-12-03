import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SubmissionSchema } from '../components'

const t = initTRPC.create()

export const submissionsRouter = t.router({
  getSubmissionsSubmissionId: t.procedure
    .input(
      type({
        submission_id: 'string',
        'query?': 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(SubmissionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSubmissionsSubmissionId: t.procedure
    .input(type({ submission_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
