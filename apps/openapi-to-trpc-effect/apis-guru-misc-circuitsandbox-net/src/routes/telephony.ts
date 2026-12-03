import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { ConversationItemSchema } from '../components'

const t = initTRPC.create()

export const telephonyRouter = t.router({
  getTelephonyDeviceInfos: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTelephonyTelephonyConversationId: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTelephonyTelephonyConversationIdJournal: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          telephonyConversationId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          timestamp: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9223372036854776000),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(0))),
          numberOfEntries: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          direction: Schema.Literals(['AFTER', 'BEFORE', 'BOTH']).pipe(
            Schema.withDecodingDefault(Effect.succeed('AFTER')),
          ),
          journalFilter: Schema.Literals([
            'ALL',
            'MISSED',
            'DIALED',
            'RECEIVED',
            'DIVERTED',
            'VOICEMAILS',
            'UNHERAD_VOICEMAILS',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('ALL'))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ConversationItemSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
