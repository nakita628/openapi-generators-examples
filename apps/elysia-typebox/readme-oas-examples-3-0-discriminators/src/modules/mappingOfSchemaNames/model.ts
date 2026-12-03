import { t, type UnwrapSchema } from 'elysia'
import { OptionOneNoDiscSchema, OptionTwoNoDiscSchema } from '../../components/schemas'

export const MappingOfSchemaNamesModel = {
  patchMappingOfSchemaNamesBody: t.Union([OptionOneNoDiscSchema, OptionTwoNoDiscSchema]),
} as const

export type MappingOfSchemaNamesModel = {
  [k in keyof typeof MappingOfSchemaNamesModel]: UnwrapSchema<(typeof MappingOfSchemaNamesModel)[k]>
}
