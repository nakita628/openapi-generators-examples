import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CallListSchema, CallSchema, CallTranscriptTurnSchema } from '../components'

const t = initTRPC.create()

export const callsRouter = t.router({
  getCalls: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer >= 1 & number.integer <= 25',
      }),
    )
    .output(CallListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCallsCallId: t.procedure
    .input(type({ call_id: 'string' }))
    .output(CallSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCallsCallIdRecording: t.procedure.input(type({ call_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCallsIdTranscript: t.procedure
    .input(type({ id: 'string' }))
    .output(type(CallTranscriptTurnSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCallsSearch: t.procedure
    .input(
      type({
        conversation_ids: type('string[]')
          .and(type('1 <= unknown[] <= 20'))
          .describe('A list of conversation ids to fetch calls for. Maximum 20.'),
      }),
    )
    .output(
      type({
        'type?': 'string',
        'data?': type(
          type(CallSchema).and(
            type({
              'transcript?': type('unknown[]').describe(
                'The call transcript if available, otherwise an empty array.',
              ),
              'transcript_status?': type('string | null').describe(
                'The status of the transcript if available.',
              ),
            }),
          ),
        ).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
