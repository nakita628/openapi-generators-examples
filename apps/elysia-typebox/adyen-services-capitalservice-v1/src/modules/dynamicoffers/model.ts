import { t, type UnwrapSchema } from 'elysia'

export const DynamicoffersModel = {
  getDynamicOffersQuery: t.Object({
    accountHolderId: t.String({ minLength: 1 }),
    financingType: t.Optional(
      t.UnionEnum(['hardwareFinancing', 'businessFinancing'], { default: undefined }),
    ),
  }),
  postDynamicOffersIdCalculateParams: t.Object({ id: t.String({ minLength: 1 }) }),
  postDynamicOffersIdGrantOfferParams: t.Object({ id: t.String({ minLength: 1 }) }),
} as const

export type DynamicoffersModel = {
  [k in keyof typeof DynamicoffersModel]: UnwrapSchema<(typeof DynamicoffersModel)[k]>
}
