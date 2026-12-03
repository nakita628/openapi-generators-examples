import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { IblSchema } from '../components'

const t = initTRPC.create()

export const atozRouter = t.router({
  getAtozLetterProgrammes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          letter: Schema.String.check(Schema.isPattern(/[a-z](0-9)/)),
          rights: Schema.Literals(['mobile', 'tv', 'web']).pipe(
            Schema.withDecodingDefault(Effect.succeed('web')),
          ),
          page: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          per_page: Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
          initial_child_count: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(4),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(4))),
          sort: Schema.Literal('title'),
          sort_direction: Schema.Literals(['asc', 'desc']),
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
