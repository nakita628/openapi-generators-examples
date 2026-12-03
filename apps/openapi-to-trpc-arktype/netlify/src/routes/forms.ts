import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SubmissionSchema } from '../components'

const t = initTRPC.create()

export const formsRouter = t.router({
  getFormsFormIdSubmissions: t.procedure
    .input(
      type({
        form_id: 'string',
        'page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'per_page?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(SubmissionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
