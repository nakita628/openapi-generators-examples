import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const contactsRouter = t.router({
  getContacts: t.procedure
    .input(type({ action: "'read'", 'json?': '0 | 1' }))
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postContacts: t.procedure
    .input(
      type({
        action: "'del' | 'write'",
        'json?': '0 | 1',
        'id?': 'string',
        'nick?': 'string',
        'empfaenger?': 'string',
        'email?': 'string',
      }),
    )
    .output(type('string'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
