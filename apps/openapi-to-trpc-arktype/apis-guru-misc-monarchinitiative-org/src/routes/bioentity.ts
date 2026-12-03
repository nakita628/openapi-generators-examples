import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssociationResultsSchema,
  AssociationSchema,
  BioObjectSchema,
  D2PAssociationResultsSchema,
  NamedObjectSchema,
} from '../components'

const t = initTRPC.create()

export const bioentityRouter = t.router({
  getBioentityAnatomyIdGenes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityAnatomyIdGenesTaxid: t.procedure
    .input(
      type({
        taxid: 'string',
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityCaseIdDiseases: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityCaseIdGenotypes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityCaseIdModels: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityCaseIdPhenotypes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityCaseIdVariants: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdCases: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdGenes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
        'association_type?': "'causal' | 'non_causal' | 'both'",
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdGenotypes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdModels: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdModelsTaxon: t.procedure
    .input(
      type({
        taxon: 'string',
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdPathways: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdPhenotypes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(D2PAssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdPublications: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdTreatment: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityDiseaseIdVariants: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityFunctionId: t.procedure
    .input(
      type({
        id: 'string',
        'start?': 'number.integer',
        'rows?': 'number.integer',
        'evidence?': 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityFunctionIdGenes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
        'relationship_type?':
          "'involved_in' | 'involved_in_regulation_of' | 'acts_upstream_of_or_within'",
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityFunctionIdPublications: t.procedure
    .input(
      type({
        id: 'string',
        'start?': 'number.integer',
        'rows?': 'number.integer',
        'evidence?': 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityFunctionIdTaxons: t.procedure
    .input(
      type({
        id: 'string',
        'start?': 'number.integer',
        'rows?': 'number.integer',
        'evidence?': 'string[]',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdAnatomy: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdCases: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdDiseases: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
        'association_type?': "'causal' | 'non_causal' | 'both'",
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdExpressionAnatomy: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdFunction: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdGenotypes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdHomologs: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'homology_type?': "'P' | 'O' | 'LDO'",
        'direct_taxon?': 'boolean',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdInteractions: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdModels: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdOrthologDiseases: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdOrthologPhenotypes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdPathways: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdPhenotypes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdPublications: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGeneIdVariants: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdCases: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdDiseases: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdGenes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdGenotypes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdModels: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdPhenotypes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdPublications: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGenotypeIdVariants: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityGotermIdGenes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'relationship_type?':
          "'involved_in' | 'involved_in_regulation_of' | 'acts_upstream_of_or_within'",
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdCases: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdDiseases: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdGenes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdGenotypes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdPhenotypes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdPublications: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityModelIdVariants: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPathwayIdDiseases: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPathwayIdGenes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPathwayIdPhenotypes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdAnatomy: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
      }),
    )
    .output(type(NamedObjectSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdCases: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdDiseases: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(D2PAssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdGeneTaxidIds: t.procedure
    .input(
      type({
        taxid: 'string',
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdGenes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdGenotypes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdPathways: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdPublications: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPhenotypeIdVariants: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdDiseases: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdGenes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdGenotypes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdModels: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdPhenotypes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityPublicationIdVariants: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitySubstanceIdParticipantIn: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
      }),
    )
    .output(type(AssociationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitySubstanceIdRoles: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
      }),
    )
    .output(type(AssociationSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentitySubstanceIdTreats: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdCases: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdDiseases: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdGenes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdGenotypes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdModels: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdPhenotypes: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityVariantIdPublications: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityId: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
      }),
    )
    .output(BioObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityIdAssociations: t.procedure
    .input(
      type({
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'taxon?': 'string[]',
        'direct_taxon?': 'boolean',
        'relation?': 'string',
        'sort?': 'string',
        'q?': 'string',
      }),
    )
    .output(AssociationResultsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBioentityTypeId: t.procedure
    .input(
      type({
        type: "'gene' | 'variant' | 'genotype' | 'phenotype' | 'disease' | 'goterm' | 'pathway' | 'anatomy' | 'substance' | 'individual' | 'publication' | 'model' | 'case'",
        id: 'string',
        'rows?': 'number.integer',
        'start?': 'number.integer',
        'facet?': 'boolean',
        'facet_fields?': 'string[]',
        'unselect_evidence?': 'boolean',
        'exclude_automatic_assertions?': 'boolean',
        'fetch_objects?': 'boolean',
        'use_compact_associations?': 'boolean',
        'slim?': 'string[]',
        'evidence?': 'string',
        'direct?': 'boolean',
        'get_association_counts?': 'boolean',
        'distinct_counts?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
