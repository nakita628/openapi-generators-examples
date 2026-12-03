import { t, type UnwrapSchema } from 'elysia'
import { BulkIdResponseDtoSchema, DuplicateResponseDtoSchema } from '../../components/schemas'

export const DuplicatesModel = {
  getAssetDuplicatesResponse200: t.Array(DuplicateResponseDtoSchema),
  resolveDuplicatesResponse200: t.Array(BulkIdResponseDtoSchema),
  deleteDuplicateParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
} as const

export type DuplicatesModel = {
  [k in keyof typeof DuplicatesModel]: UnwrapSchema<(typeof DuplicatesModel)[k]>
}
