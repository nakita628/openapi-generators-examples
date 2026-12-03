import { t, type UnwrapSchema } from 'elysia'

export const CreativesModel = {
  creative_createHeaders: t.Object({
    'x-lang-output': t.Optional(t.UnionEnum(['native', 'match'], { default: undefined })),
  }),
  creative_retrieveParams: t.Object({
    crv_id: t.String({
      pattern: '^crv_[a-zA-Z0-9]+$',
      example: 'crv_2a3b096c409b32c',
      description: 'Unique identifier prefixed with `crv_`.',
    }),
  }),
  creative_updateParams: t.Object({
    crv_id: t.String({
      pattern: '^crv_[a-zA-Z0-9]+$',
      example: 'crv_2a3b096c409b32c',
      description: 'Unique identifier prefixed with `crv_`.',
    }),
  }),
} as const

export type CreativesModel = {
  [k in keyof typeof CreativesModel]: UnwrapSchema<(typeof CreativesModel)[k]>
}
