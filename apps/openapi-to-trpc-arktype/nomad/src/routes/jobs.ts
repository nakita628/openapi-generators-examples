import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  JobListStubSchema,
  JobRegisterResponseSchema,
  JobSchema,
  JobsParseRequestSchema,
} from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobs: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'wait?': 'string',
        'stale?': 'string',
        'prefix?': 'string',
        'per_page?': 'number.integer',
        'next_token?': 'string',
      }),
    )
    .output(type(JobListStubSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobs: t.procedure
    .input(
      type({
        'region?': 'string',
        'namespace?': 'string',
        'idempotency_token?': 'string',
        'EnforceIndex?': 'boolean',
        'EvalPriority?': 'number.integer',
        'Job?': JobSchema,
        'JobModifyIndex?': 'number.integer >= 0 & number.integer <= 18446744073709552000',
        'Namespace?': 'string',
        'PolicyOverride?': 'boolean',
        'PreserveCounts?': 'boolean',
        'Region?': 'string',
        'SecretID?': 'string',
      }),
    )
    .output(JobRegisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postJobsParse: t.procedure
    .input(JobsParseRequestSchema)
    .output(JobSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
