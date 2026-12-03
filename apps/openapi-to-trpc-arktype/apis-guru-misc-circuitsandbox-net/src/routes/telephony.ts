import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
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
      type({
        telephonyConversationId: type('string').narrow(
          (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
        ),
        'timestamp?': 'number >= 0 & number <= 9223372036854776000',
        'numberOfEntries?': 'number >= 1 & number <= 100',
        'direction?': "'AFTER' | 'BEFORE' | 'BOTH'",
        'journalFilter?':
          "'ALL' | 'MISSED' | 'DIALED' | 'RECEIVED' | 'DIVERTED' | 'VOICEMAILS' | 'UNHERAD_VOICEMAILS'",
      }),
    )
    .output(type(ConversationItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
