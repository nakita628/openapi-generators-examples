import { t, type UnwrapSchema } from 'elysia'
import { PartnerResponseDtoSchema } from '../../components/schemas'

export const PartnersModel = {
  getPartnersQuery: t.Object({
    direction: t.UnionEnum(['shared-by', 'shared-with'], {
      description: 'Partner direction',
      default: undefined,
    }),
  }),
  getPartnersResponse200: t.Array(PartnerResponseDtoSchema),
  updatePartnerParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
  removePartnerParams: t.Object({
    id: t.String({
      format: 'uuid',
      pattern:
        '^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$',
    }),
  }),
} as const

export type PartnersModel = {
  [k in keyof typeof PartnersModel]: UnwrapSchema<(typeof PartnersModel)[k]>
}
