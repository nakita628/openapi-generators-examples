import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const clipsRouter = t.router({
  getClipsPid: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          pid: Schema.String.check(
            Schema.isPattern(/^([0-9,a-d,f-h,j-n,p-t,v-z]){8,}$/),
            Schema.makeFilter((input) => [...input].length >= 8, {
              expected: 'a string of at least 8 characters',
            }),
          ),
          rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
            Schema.withDecodingDefault(Effect.succeed('web')),
          ),
          availability: Schema.Literals(['all', 'available']).pipe(
            Schema.withDecodingDefault(Effect.succeed('available')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IblSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
