import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { BrowseParamsObjectSchema } from '../components'

const t = initTRPC.create()

export const browseObjectsRouter = t.router({
  getBrowseObjects: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ indexName: Schema.String, browseParams: BrowseParamsObjectSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
