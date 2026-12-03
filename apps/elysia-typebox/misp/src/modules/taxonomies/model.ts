import { t, type UnwrapSchema } from 'elysia'
import {
  ExtendedTaxonomyEntrySchema,
  TaxonomySchema,
  TaxonomyDescriptionSchema,
  TaxonomyEntrySchema,
  TaxonomyNamespaceSchema,
  TaxonomyPredicateExportSchema,
  TaxonomyValueExportSchema,
} from '../../components/schemas'

export const TaxonomiesModel = {
  getTaxonomiesResponse200: t.Array(
    t.Object({
      Taxonomy: t.Optional(TaxonomySchema),
      total_count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Amount of related tags to this taxonomy.',
        }),
      ),
      current_count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Amount of active related tags to this taxonomy.',
        }),
      ),
    }),
  ),
  getTaxonomyByIdParams: t.Object({
    taxonomyId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
  }),
  getTaxonomyByIdResponse200: t.Object({
    Taxonomy: t.Optional(TaxonomySchema),
    entries: t.Optional(t.Array(TaxonomyEntrySchema)),
  }),
  enableTaxonomyParams: t.Object({
    taxonomyId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
  }),
  enableTaxonomyResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'Taxonomy enabled' })),
    message: t.Optional(t.String({ example: 'Taxonomy enabled' })),
    url: t.Optional(t.String({ example: '/taxonomies/enable/1234' })),
  }),
  disableTaxonomyParams: t.Object({
    taxonomyId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
  }),
  disableTaxonomyResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'Taxonomy disabled' })),
    message: t.Optional(t.String({ example: 'Taxonomy disabled' })),
    url: t.Optional(t.String({ example: '/taxonomies/disabled/1234' })),
  }),
  updateTaxonomiesResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'Successfully updated 120 taxonomy libraries.' })),
    message: t.Optional(t.String({ example: 'Successfully updated 120 taxonomy libraries.' })),
    url: t.Optional(t.String({ example: '/taxonomies/update' })),
  }),
  getTaxonomyTagsParams: t.Object({
    taxonomyId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
  }),
  getTaxonomyTagsResponse200: t.Object({
    Taxonomy: t.Optional(TaxonomySchema),
    entries: t.Optional(t.Array(ExtendedTaxonomyEntrySchema)),
  }),
  exportTaxonomyParams: t.Object({
    taxonomyId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
  }),
  exportTaxonomyResponse200: t.Object({
    namespace: t.Optional(TaxonomyNamespaceSchema),
    description: t.Optional(TaxonomyDescriptionSchema),
    version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    exclusive: t.Optional(t.Boolean()),
    predicates: t.Optional(t.Array(TaxonomyPredicateExportSchema)),
    values: t.Optional(t.Array(TaxonomyValueExportSchema)),
  }),
} as const

export type TaxonomiesModel = {
  [k in keyof typeof TaxonomiesModel]: UnwrapSchema<(typeof TaxonomiesModel)[k]>
}
