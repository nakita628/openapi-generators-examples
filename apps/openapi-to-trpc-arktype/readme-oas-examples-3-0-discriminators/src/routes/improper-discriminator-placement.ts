import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GcsImportSchema, S3ImportSchema } from '../components'

const t = initTRPC.create()

export const improperDiscriminatorPlacementRouter = t.router({
  patchImproperDiscriminatorPlacement: t.procedure
    .input(
      type({
        'connector_type?': "'s3Import' | 'gcsImport'",
        'connector_properties?': type(
          type(GcsImportSchema).and({ connector_type: "'gcsImport'" }),
        ).or(type(S3ImportSchema).and({ connector_type: "'s3Import'" })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
