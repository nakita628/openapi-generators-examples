import { t, type UnwrapSchema } from 'elysia'
import { CatSchema, DogSchema } from '../../components/schemas'

export const EmbeddedDiscriminatorModel = {
  patchEmbeddedDiscriminatorBody: t.Union([CatSchema, DogSchema]),
} as const

export type EmbeddedDiscriminatorModel = {
  [k in keyof typeof EmbeddedDiscriminatorModel]: UnwrapSchema<
    (typeof EmbeddedDiscriminatorModel)[k]
  >
}
