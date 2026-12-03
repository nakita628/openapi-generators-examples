import { t, type UnwrapSchema } from 'elysia'
import { SequenceFeatureSchema } from '../../components/schemas'

export const GenomeModel = {
  get_features_within_resourceParams: t.Object({
    build: t.String(),
    reference: t.String(),
    begin: t.String(),
    end: t.String(),
  }),
  get_features_within_resourceResponse200: t.Array(SequenceFeatureSchema),
} as const

export type GenomeModel = { [k in keyof typeof GenomeModel]: UnwrapSchema<(typeof GenomeModel)[k]> }
