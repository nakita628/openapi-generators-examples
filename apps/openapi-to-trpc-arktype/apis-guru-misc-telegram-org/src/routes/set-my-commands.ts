import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BotCommandSchema } from '../components'

const t = initTRPC.create()

export const setMyCommandsRouter = t.router({
  postSetMyCommands: t.procedure
    .input(
      type({
        commands: type(BotCommandSchema)
          .array()
          .describe(
            "A JSON-serialized list of bot commands to be set as the list of the bot's commands. At most 100 commands can be specified.",
          ),
      }),
    )
    .output(type({ ok: 'boolean', result: 'boolean' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
