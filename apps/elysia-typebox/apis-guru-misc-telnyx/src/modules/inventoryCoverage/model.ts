import { t, type UnwrapSchema } from 'elysia'
import { InventoryCoverageSchema, InventoryCoverageMetadataSchema } from '../../components/schemas'

export const InventoryCoverageModel = {
  createInventoryCoverageRequestQuery: t.Object({
    'filter[npa]': t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Filter by npa' }),
    ),
    'filter[nxx]': t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Filter by nxx' }),
    ),
    'filter[administrative_area]': t.Optional(
      t.String({ description: 'Filter by administrative area' }),
    ),
    'filter[number_type]': t.Optional(
      t.UnionEnum(['did', 'toll-free'], {
        description: 'Filter by number type',
        default: undefined,
      }),
    ),
    'filter[phone_number_type]': t.Optional(
      t.UnionEnum(['local', 'toll_free', 'national', 'mobile', 'landline', 'shared_cost'], {
        description: 'Filter by phone number type',
        default: undefined,
      }),
    ),
    'filter[country_code]': t.Optional(
      t.UnionEnum(['US', 'CA', 'GB'], {
        description: 'Filter by country. Defaults to US',
        default: undefined,
      }),
    ),
    'filter[count]': t.Optional(t.Boolean({ description: 'Include count in the result' })),
    'filter[groupBy]': t.UnionEnum(
      ['rate_center', 'locality', 'npa', 'national_destination_code', 'nxx'],
      { description: 'Filter to group results', default: undefined },
    ),
  }),
  createInventoryCoverageRequestResponse200: t.Object({
    data: t.Optional(t.Array(InventoryCoverageSchema)),
    meta: t.Optional(InventoryCoverageMetadataSchema),
  }),
} as const

export type InventoryCoverageModel = {
  [k in keyof typeof InventoryCoverageModel]: UnwrapSchema<(typeof InventoryCoverageModel)[k]>
}
