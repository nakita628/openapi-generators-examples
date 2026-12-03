import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CertificateSchema } from '../components'

const t = initTRPC.create()

export const certificateRouter = t.router({
  getCertificateType: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.String, expand: Schema.optionalKey(Schema.String) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CertificateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
