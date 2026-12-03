import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BotCommandSchema } from '../components'

const t = initTRPC.create()

export const getMyCommandsRouter = t.router({
  postGetMyCommands: t.procedure
    .output(type({ ok: 'boolean', result: type(BotCommandSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
