import { t, type UnwrapSchema } from 'elysia'

export const ContractModel = {
  getContractByIdParams: t.Object({ id: t.String() }),
  postContractByIdParams: t.Object({ id: t.String() }),
  optionsContractByIdParams: t.Object({ id: t.String() }),
} as const

export type ContractModel = {
  [k in keyof typeof ContractModel]: UnwrapSchema<(typeof ContractModel)[k]>
}
