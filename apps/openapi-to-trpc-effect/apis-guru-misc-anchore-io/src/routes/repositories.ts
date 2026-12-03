import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { SubscriptionListSchema } from '../components'

const t = initTRPC.create()

export const repositoriesRouter = t.router({
  postRepositories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          repository: Schema.String,
          autosubscribe: Schema.optionalKey(Schema.Boolean),
          dryrun: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
