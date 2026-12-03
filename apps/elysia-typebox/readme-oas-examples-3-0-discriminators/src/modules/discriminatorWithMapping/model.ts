import { t, type UnwrapSchema } from 'elysia'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../../components/schemas'

export const DiscriminatorWithMappingModel = {
  oneOfWithTopLevelDiscriminatorAndMappingBody: t.Union([
    OptionOneNoDiscSchema,
    OptionTwoNoDiscSchema,
  ]),
} as const

export type DiscriminatorWithMappingModel = {
  [k in keyof typeof DiscriminatorWithMappingModel]: UnwrapSchema<
    (typeof DiscriminatorWithMappingModel)[k]
  >
}
