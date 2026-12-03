import { t, type UnwrapSchema } from 'elysia'

export const AbilitiesModel = {
  listAbilitiesHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  listAbilitiesResponse200: t.Object({
    abilities: t.Array(t.String({ description: 'A single ability, as a name.', readOnly: true }), {
      description: 'The set of abilities your account has.',
    }),
  }),
  listAbilitiesResponse401: t.Unknown(),
  listAbilitiesResponse403: t.Unknown(),
  listAbilitiesResponse429: t.Unknown(),
  getAbilityParams: t.Object({ id: t.String() }),
  getAbilityHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getAbilityResponse401: t.Unknown(),
  getAbilityResponse402: t.Unknown(),
  getAbilityResponse403: t.Unknown(),
  getAbilityResponse404: t.Unknown(),
  getAbilityResponse429: t.Unknown(),
} as const

export type AbilitiesModel = {
  [k in keyof typeof AbilitiesModel]: UnwrapSchema<(typeof AbilitiesModel)[k]>
}
