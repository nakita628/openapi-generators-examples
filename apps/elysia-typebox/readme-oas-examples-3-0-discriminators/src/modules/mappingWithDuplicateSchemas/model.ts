import { t, type UnwrapSchema } from 'elysia'
import {
  OptionOneNoDiscSchema,
  OptionThreeNoDiscSchema,
  OptionTwoNoDiscSchema,
} from '../../components/schemas'

export const MappingWithDuplicateSchemasModel = {
  patchMappingWithDuplicateSchemasBody: t.Union([
    OptionOneNoDiscSchema,
    OptionTwoNoDiscSchema,
    OptionThreeNoDiscSchema,
  ]),
} as const

export type MappingWithDuplicateSchemasModel = {
  [k in keyof typeof MappingWithDuplicateSchemasModel]: UnwrapSchema<
    (typeof MappingWithDuplicateSchemasModel)[k]
  >
}
