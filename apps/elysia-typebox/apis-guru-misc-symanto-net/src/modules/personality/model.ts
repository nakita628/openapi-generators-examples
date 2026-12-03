import { t, type UnwrapSchema } from 'elysia'

export const PersonalityModel = {
  personalityQuery: t.Object({ all: t.Optional(t.Boolean({ default: false })) }),
} as const

export type PersonalityModel = {
  [k in keyof typeof PersonalityModel]: UnwrapSchema<(typeof PersonalityModel)[k]>
}
