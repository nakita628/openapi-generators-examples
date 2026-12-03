import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ListServiceVersionsResponseSchema } from '../components'

const t = initTRPC.create()

export const serviceVersionsRouter = t.router({
  getServiceVersions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          visible_until: Schema.Literals(['end-of-availability', 'end-of-life']).pipe(
            Schema.withDecodingDefault(Effect.succeed('end-of-availability')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ListServiceVersionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
