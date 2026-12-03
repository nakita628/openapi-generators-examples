import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ChatPermissionsSchema } from '../components'

const t = initTRPC.create()

export const restrictChatMemberRouter = t.router({
  postRestrictChatMember: t.procedure
    .input(
      type({
        chat_id: type('number.integer | string').describe(
          'Unique identifier for the target chat or username of the target supergroup (in the format `@supergroupusername`)',
        ),
        permissions: ChatPermissionsSchema,
        'until_date?': type('number.integer').describe(
          'Date when restrictions will be lifted for the user, unix time. If user is restricted for more than 366 days or less than 30 seconds from the current time, they are considered to be restricted forever',
        ),
        user_id: type('number.integer').describe('Unique identifier of the target user'),
      }),
    )
    .output(type({ ok: 'boolean', result: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
