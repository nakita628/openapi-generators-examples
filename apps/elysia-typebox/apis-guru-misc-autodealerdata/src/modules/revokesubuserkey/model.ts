import { t, type UnwrapSchema } from 'elysia'

export const RevokesubuserkeyModel = {
  revokeSubUserKey_revokeSubUserKey_putQuery: t.Object({
    apiID: t.String({ title: 'Apiid' }),
    apiKey: t.String({ title: 'Apikey' }),
    subUserKeyUUID: t.String({ title: 'Subuserkeyuuid' }),
  }),
} as const

export type RevokesubuserkeyModel = {
  [k in keyof typeof RevokesubuserkeyModel]: UnwrapSchema<(typeof RevokesubuserkeyModel)[k]>
}
