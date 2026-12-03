import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { MetadataQueryIndicesSchema } from '../components'

const t = initTRPC.create()

export const metadataQueryIndicesRouter = t.router({
  getMetadataQueryIndices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.Literals(['global', 'enterprise']),
          template_key: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MetadataQueryIndicesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
