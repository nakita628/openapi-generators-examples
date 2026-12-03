import { t, type UnwrapSchema } from 'elysia'

export const PetModel = {
  getPetByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  putPetByIdParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
} as const

export type PetModel = { [k in keyof typeof PetModel]: UnwrapSchema<(typeof PetModel)[k]> }
