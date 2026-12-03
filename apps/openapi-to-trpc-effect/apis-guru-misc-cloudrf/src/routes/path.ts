import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AntennaSchema,
  EnvironmentSchema,
  ModelSchema,
  OutputSchema,
  ReceiverSchema,
  TransmitterSchema,
} from '../components'

const t = initTRPC.create()

export const pathRouter = t.router({
  postPath: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          antenna: Schema.optionalKey(AntennaSchema),
          environment: Schema.optionalKey(EnvironmentSchema),
          model: Schema.optionalKey(ModelSchema),
          network: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 24, {
              expected: 'a string of at most 24 characters',
            }),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('Testing')))
            .annotate({ description: 'Network name/group' }),
          output: Schema.optionalKey(OutputSchema),
          receiver: Schema.optionalKey(ReceiverSchema),
          site: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 24, {
              expected: 'a string of at most 24 characters',
            }),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed('Link')))
            .annotate({ description: 'Site name' }),
          transmitter: Schema.optionalKey(TransmitterSchema),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
