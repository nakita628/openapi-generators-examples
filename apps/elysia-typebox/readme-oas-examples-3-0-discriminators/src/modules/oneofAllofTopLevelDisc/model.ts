import { t, type UnwrapSchema } from 'elysia'
import { CatNoDiscSchema, DogNoDiscSchema } from '../../components/schemas'

export const OneofAllofTopLevelDiscModel = {
  patchOneofAllofTopLevelDiscBody: t.Union([CatNoDiscSchema, DogNoDiscSchema]),
} as const

export type OneofAllofTopLevelDiscModel = {
  [k in keyof typeof OneofAllofTopLevelDiscModel]: UnwrapSchema<
    (typeof OneofAllofTopLevelDiscModel)[k]
  >
}
