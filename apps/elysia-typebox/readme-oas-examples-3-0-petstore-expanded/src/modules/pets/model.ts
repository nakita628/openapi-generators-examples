import { t, type UnwrapSchema } from 'elysia'
import { PetSchema } from '../../components/schemas'

export const PetsModel = {
  findPetsQuery: t.Object({
    tags: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
  findPetsResponse200: t.Array(PetSchema),
  findPetByIdParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
  deletePetParams: t.Object({ id: t.Integer({ format: 'int64', maximum: 9007199254740991 }) }),
} as const

export type PetsModel = { [k in keyof typeof PetsModel]: UnwrapSchema<(typeof PetsModel)[k]> }
