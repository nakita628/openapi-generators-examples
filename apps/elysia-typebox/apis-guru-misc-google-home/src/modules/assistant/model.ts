import { t, type UnwrapSchema } from 'elysia'

export const AssistantModel = {
  DoNotDisturbHeaders: t.Object({ 'content-type': t.String({ example: 'application/json' }) }),
} as const

export type AssistantModel = {
  [k in keyof typeof AssistantModel]: UnwrapSchema<(typeof AssistantModel)[k]>
}
