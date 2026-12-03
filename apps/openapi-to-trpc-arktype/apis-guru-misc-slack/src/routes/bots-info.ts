import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DefsAppIdSchema, DefsBotIdSchema, DefsOkTrueSchema, DefsUserIdSchema } from '../components'

const t = initTRPC.create()

export const botsInfoRouter = t.router({
  getBotsInfo: t.procedure
    .input(type({ token: 'string', 'bot?': 'string' }))
    .output(
      type({
        bot: type({
          app_id: DefsAppIdSchema,
          deleted: 'boolean',
          icons: type({
            image_36: 'string.url',
            image_48: 'string.url',
            image_72: 'string.url',
            '+': 'reject',
          }),
          id: DefsBotIdSchema,
          name: 'string',
          updated: 'number.integer',
          'user_id?': DefsUserIdSchema,
          '+': 'reject',
        }),
        ok: DefsOkTrueSchema,
        '+': 'reject',
      }).describe('Schema for successful response from bots.info method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
