import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ProvisioningJobInfoSchema } from '../components'

const t = initTRPC.create()

export const provisioningjobsRouter = t.router({
  getProvisioningjobsJobId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ job_id: Schema.String.check(Schema.isUUID()), jobId: Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ProvisioningJobInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
