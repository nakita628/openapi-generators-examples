import { t, type UnwrapSchema } from 'elysia'

export const ApiModel = {
  execute_app_action_endpointParams: t.Object({
    exposed_app_action_id: t.String({ pattern: '^[A-Z0-9]{26}$', title: 'Exposed App Action Id' }),
  }),
} as const

export type ApiModel = { [k in keyof typeof ApiModel]: UnwrapSchema<(typeof ApiModel)[k]> }
