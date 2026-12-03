import { t, type UnwrapSchema } from 'elysia'

export const BusinessUnitsModel = {
  getBusinessUnitsPublic202609BusinessUnitsUserUserIdGetByUserIDParams: t.Object({
    userId: t.String({ example: null }),
  }),
  getBusinessUnitsPublic202609BusinessUnitsUserUserIdGetByUserIDQuery: t.Object({
    name: t.Optional(t.Array(t.String({ example: null }), { example: null })),
    properties: t.Optional(t.Array(t.String({ example: null }), { example: null })),
  }),
} as const

export type BusinessUnitsModel = {
  [k in keyof typeof BusinessUnitsModel]: UnwrapSchema<(typeof BusinessUnitsModel)[k]>
}
