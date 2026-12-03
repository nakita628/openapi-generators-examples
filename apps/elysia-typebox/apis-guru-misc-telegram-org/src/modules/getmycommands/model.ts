import { t, type UnwrapSchema } from 'elysia'
import { BotCommandSchema } from '../../components/schemas'

export const GetmycommandsModel = {
  postGetMyCommandsResponse200: t.Object({
    ok: t.Boolean({ default: true }),
    result: t.Array(BotCommandSchema),
  }),
} as const

export type GetmycommandsModel = {
  [k in keyof typeof GetmycommandsModel]: UnwrapSchema<(typeof GetmycommandsModel)[k]>
}
