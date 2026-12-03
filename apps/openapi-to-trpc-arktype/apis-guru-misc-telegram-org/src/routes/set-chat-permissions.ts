import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ChatPermissionsSchema } from '../components'

const t = initTRPC.create()

export const setChatPermissionsRouter = t.router({
  postSetChatPermissions: t.procedure
    .input(
      type({
        chat_id: type('number.integer | string').describe(
          'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
        ),
        permissions: ChatPermissionsSchema,
      }),
    )
    .output(type({ ok: 'boolean', result: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
