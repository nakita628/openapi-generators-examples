import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { JobSchema, JobValidateResponseSchema } from '../components'

const t = initTRPC.create()

export const validateRouter = t.router({
  postValidateJob: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        'Job?': JobSchema,
        'Namespace?': 'string',
        'Region?': 'string',
        'SecretID?': 'string',
      }),
    )
    .output(JobValidateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
