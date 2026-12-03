import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { JobCompactSchema } from '../components'

const t = initTRPC.create()

export const jobsRouter = t.router({
  getJobsJobGid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          job_gid: Schema.String,
          opt_pretty: Schema.optionalKey(Schema.Boolean),
          opt_fields: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: Schema.optionalKey(JobCompactSchema) })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
