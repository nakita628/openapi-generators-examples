import { t, type UnwrapSchema } from 'elysia'
import { CatSchema, DogSchema } from '../../components/schemas'

export const PetsModel = { patchPetsBody: t.Union([CatSchema, DogSchema]) } as const

export type PetsModel = { [k in keyof typeof PetsModel]: UnwrapSchema<(typeof PetsModel)[k]> }
