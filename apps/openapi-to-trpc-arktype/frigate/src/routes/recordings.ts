import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const recordingsRouter = t.router({
  getRecordingsStorage: t.procedure.output(type('unknown')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getRecordingsSummary: t.procedure
    .input(type({ 'timezone?': 'string', 'cameras?': 'string | null' }))
    .output(type('unknown'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRecordingsUnavailable: t.procedure
    .input(
      type({
        'cameras?': 'string',
        'before?': 'number',
        'after?': 'number',
        'scale?': 'number.integer >= 1',
      }),
    )
    .output(type('unknown[]'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRecordingsStartStartEndEnd: t.procedure
    .input(
      type({
        start: type('number').describe('Start timestamp (unix)'),
        end: type('number').describe('End timestamp (unix)'),
        'keep?': 'string | null',
        'cameras?': 'string | null',
      }),
    )
    .output(GenericResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
