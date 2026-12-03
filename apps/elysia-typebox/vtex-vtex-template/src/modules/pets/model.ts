import { t, type UnwrapSchema } from 'elysia'

export const PetsModel = {
  listPetsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  showPetByIdParams: t.Object({ petId: t.String() }),
} as const

export type PetsModel = { [k in keyof typeof PetsModel]: UnwrapSchema<(typeof PetsModel)[k]> }
