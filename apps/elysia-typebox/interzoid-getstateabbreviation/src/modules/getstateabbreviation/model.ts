import { t, type UnwrapSchema } from 'elysia'

export const GetstateabbreviationModel = {
  getstateabbreviationQuery: t.Object({ license: t.String(), state: t.String() }),
  getstateabbreviationResponse200: t.Object({
    Abbreviation: t.Optional(t.String()),
    Code: t.Optional(t.String()),
    Credits: t.Optional(t.String()),
    State: t.Optional(t.String()),
  }),
} as const

export type GetstateabbreviationModel = {
  [k in keyof typeof GetstateabbreviationModel]: UnwrapSchema<(typeof GetstateabbreviationModel)[k]>
}
