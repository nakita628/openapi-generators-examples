import { t, type UnwrapSchema } from 'elysia'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../../components/schemas'

export const DiscriminatorWithNoMappingModel = {
  oneOfWithTopLevelDiscriminatorNoMappingBody: t.Union([
    OptionOneNoDiscSchema,
    OptionTwoNoDiscSchema,
  ]),
} as const

export type DiscriminatorWithNoMappingModel = {
  [k in keyof typeof DiscriminatorWithNoMappingModel]: UnwrapSchema<
    (typeof DiscriminatorWithNoMappingModel)[k]
  >
}
