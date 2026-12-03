import { t, type UnwrapSchema } from 'elysia'

export const ResourceProofsModel = {
  resource_proof_retrieveParams: t.Object({
    res_prf_id: t.String({
      pattern: '^res_prf_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `res_prf_`.',
    }),
  }),
  resource_proof_updateParams: t.Object({
    res_prf_id: t.String({
      pattern: '^res_prf_[a-zA-Z0-9]+$',
      description: 'Unique identifier prefixed with `res_prf_`.',
    }),
  }),
} as const

export type ResourceProofsModel = {
  [k in keyof typeof ResourceProofsModel]: UnwrapSchema<(typeof ResourceProofsModel)[k]>
}
