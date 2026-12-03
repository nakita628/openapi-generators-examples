import { t, type UnwrapSchema } from 'elysia'
import { BotCommandSchema } from '../../components/schemas'

export const SetmycommandsModel = {
  postSetMyCommandsBody: t.Object({
    commands: t.Array(BotCommandSchema, {
      description:
        "A JSON-serialized list of bot commands to be set as the list of the bot's commands. At most 100 commands can be specified.",
    }),
  }),
  postSetMyCommandsResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Boolean({ default: true }),
  }),
} as const

export type SetmycommandsModel = {
  [k in keyof typeof SetmycommandsModel]: UnwrapSchema<(typeof SetmycommandsModel)[k]>
}
