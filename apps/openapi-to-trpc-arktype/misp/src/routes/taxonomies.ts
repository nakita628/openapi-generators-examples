import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ExtendedTaxonomyEntrySchema,
  TaxonomyDescriptionSchema,
  TaxonomyEntrySchema,
  TaxonomyIdSchema,
  TaxonomyNamespaceSchema,
  TaxonomyPredicateExportSchema,
  TaxonomySchema,
  TaxonomyValueExportSchema,
} from '../components'

const t = initTRPC.create()

export const taxonomiesRouter = t.router({
  getTaxonomies: t.procedure
    .output(
      type(
        type({
          'Taxonomy?': TaxonomySchema,
          'total_count?': type('number.integer').describe(
            'Amount of related tags to this taxonomy.',
          ),
          'current_count?': type('number.integer').describe(
            'Amount of active related tags to this taxonomy.',
          ),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaxonomiesViewTaxonomyId: t.procedure
    .input(type({ taxonomyId: TaxonomyIdSchema }))
    .output(type({ 'Taxonomy?': TaxonomySchema, 'entries?': type(TaxonomyEntrySchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaxonomiesEnableTaxonomyId: t.procedure
    .input(type({ taxonomyId: TaxonomyIdSchema }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaxonomiesDisableTaxonomyId: t.procedure
    .input(type({ taxonomyId: TaxonomyIdSchema }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTaxonomiesUpdate: t.procedure
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaxonomiesTaxonomyTagsTaxonomyId: t.procedure
    .input(type({ taxonomyId: TaxonomyIdSchema }))
    .output(
      type({ 'Taxonomy?': TaxonomySchema, 'entries?': type(ExtendedTaxonomyEntrySchema).array() }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTaxonomiesExportTaxonomyId: t.procedure
    .input(type({ taxonomyId: TaxonomyIdSchema }))
    .output(
      type({
        'namespace?': TaxonomyNamespaceSchema,
        'description?': TaxonomyDescriptionSchema,
        'version?': 'number.integer',
        'exclusive?': 'boolean',
        'predicates?': type(TaxonomyPredicateExportSchema).array(),
        'values?': type(TaxonomyValueExportSchema).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
