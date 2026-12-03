import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const hooksRouter = t.router({
  getHooks: t.procedure
    .input(type({ action: "'read'" }))
    .output(
      type({
        'hooks?': type(
          type({
            'created?': 'string',
            'event_type?': 'string',
            'id?': 'string',
            'request_method?': 'string',
            'target_url?': 'string',
          }),
        ).array(),
        'success?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postHooks: t.procedure
    .input(
      type({
        action: "'subscribe' | 'unsubscribe'",
        'id?': 'number.integer',
        'target_url?': 'string',
        'event_type?': "'all' | 'sms_mo' | 'dlr' | 'voice_status'",
        'request_method?': "'POST' | 'JSON' | 'GET'",
      }),
    )
    .output(type({ 'id?': 'number.integer', 'success?': 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
