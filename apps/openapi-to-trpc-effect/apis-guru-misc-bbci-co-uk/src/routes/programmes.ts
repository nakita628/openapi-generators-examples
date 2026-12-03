import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const programmesRouter = t.router({
  getProgrammesPid: t.procedure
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
          initial_child_count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(4),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(4))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IblSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProgrammesPidEpisodes: t.procedure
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
          initial_child_count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(4),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(4))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IblSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
