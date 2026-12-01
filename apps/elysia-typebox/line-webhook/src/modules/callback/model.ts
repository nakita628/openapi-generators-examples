import { t, type UnwrapSchema } from 'elysia'

export const CallbackModel = {
  callbackResponse200: t.String({ example: 'OK', description: 'dummy response' }),
} as const

export type CallbackModel = {
  [k in keyof typeof CallbackModel]: UnwrapSchema<(typeof CallbackModel)[k]>
}
