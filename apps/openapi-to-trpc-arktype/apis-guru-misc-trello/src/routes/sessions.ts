import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const sessionsRouter = t.router({
  postSessions: t.procedure
    .input(
      type({
        key: 'string',
        token: 'string',
        'idBoard?': type('string').describe(
          'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
        ),
        'status?': type('string').describe('One of: active, disconnected or idle'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSessionsSocket: t.procedure.input(type({ key: 'string', token: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSessionsIdSession: t.procedure
    .input(
      type({
        idSession: 'string',
        key: 'string',
        token: 'string',
        'idBoard?': type('string').describe(
          'The id of the board you&#39;re viewing.  Boards with no viewers will not get updates about members&#39; statuses.',
        ),
        'status?': type('string').describe('One of: active, disconnected or idle'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSessionsIdSessionStatus: t.procedure
    .input(
      type({
        idSession: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe('One of: active, disconnected or idle'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
