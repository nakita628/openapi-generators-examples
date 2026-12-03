import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PaginatedPullrequestsSchema } from '../components'

const t = initTRPC.create()

export const pullrequestsRouter = t.router({
  getPullrequestsSelectedUser: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          selected_user: Schema.String,
          state: Schema.optionalKey(Schema.Literals(['OPEN', 'MERGED', 'DECLINED', 'SUPERSEDED'])),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PaginatedPullrequestsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
