import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { FeatureSchema } from '../components'

const t = initTRPC.create()

export const clutterRouter = t.router({
  postClutterAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          features: Schema.optionalKey(Schema.Array(FeatureSchema)),
          name: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Clutter'))),
          type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('FeatureCollection'))),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
