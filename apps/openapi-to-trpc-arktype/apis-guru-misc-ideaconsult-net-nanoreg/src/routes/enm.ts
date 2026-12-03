import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DatasetSchema,
  FacetSchema,
  InvestigationSchema,
  SubstanceCompositionSchema,
  SubstanceSchema,
  SubstanceStudySchema,
  SubstanceStudySummarySchema,
} from '../components'

const t = initTRPC.create()

export const enmRouter = t.router({
  getEnmDbInvestigation: t.procedure
    .input(
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        type: "'byinvestigation' | 'byassay' | 'bysubstance' | 'byprovider' | 'bycitation' | 'bystudytype' | 'bystructure_inchikey' | 'bystructure_smiles' | 'bystructure_name' | 'bysubstance_name' | 'bysubstance_type'",
        search: 'string',
        'inchikey?': 'string',
        'id?': 'string',
        'page?': 'number.integer',
        'pagesize?': 'number.integer',
      }),
    )
    .output(InvestigationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbQueryCompoundTermRepresentation: t.procedure
    .input(
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        term: "'search' | 'url' | 'inchikey'",
        representation:
          "'all' | 'smiles' | 'reach' | 'stdinchi' | 'stdinchikey' | 'names' | 'iupac_name' | 'synonym' | 'cas' | 'einecs'",
        'search?': 'string',
        'b64search?': 'string',
        'casesens?': 'boolean',
        'bundle_uri?': 'string',
        'sameas?': 'string',
        'page?': 'number.integer',
        'pagesize?': 'number.integer',
      }),
    )
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbQuerySimilarity: t.procedure
    .input(
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        'search?': 'string',
        'b64search?': 'string',
        'type?': "'smiles' | 'mol' | 'url'",
        'threshold?': 'number',
        'dataset_uri?': 'string',
        'filterBySubstance?': 'boolean',
        'bundle_uri?': 'string',
        'sameas?': 'string',
        'mol?': 'boolean',
        'page?': 'number.integer',
        'pagesize?': 'number.integer',
      }),
    )
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbQuerySmarts: t.procedure
    .input(
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        'search?': 'string',
        'b64search?': 'string',
        'type?': "'smiles' | 'mol' | 'url'",
        'dataset_uri?': 'string',
        'filterBySubstance?': 'boolean',
        'bundle_uri?': 'string',
        'sameas?': 'string',
        'mol?': 'boolean',
        'page?': 'number.integer',
        'pagesize?': 'number.integer',
      }),
    )
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbQueryStudy: t.procedure
    .input(
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        'top?': "'P-CHEM' | 'ECOTOX' | 'ENV FATE' | 'TOX' | 'EXPOSURE'",
        'category?': 'string',
      }),
    )
    .output(FacetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstance: t.procedure
    .input(
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        'search?': 'string',
        'type?': type.enumerated(
          'substancetype',
          'name',
          'like',
          'regexp',
          'uuif',
          'CompTox',
          'DOI',
          'reliability',
          'purposeFlag',
          'studyResultType',
          'isRobustStudy',
          'citation',
          'citationowner',
          'topcategory',
          'endpointcategory',
          'params',
          'owner_name',
          'owner_uuid',
          'related',
          'reference',
          'facet',
        ),
        'compound_uri?': 'string',
        'bundle_uri?': 'string',
        'addDummySubstance?': 'boolean',
        'studysummary?': 'boolean',
        'page?': 'number.integer',
        'pagesize?': 'number.integer',
      }),
    )
    .output(SubstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstanceUuid: t.procedure
    .input(
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        uuid: 'string',
        'property_uris[]?': 'string',
        'page?': 'number.integer',
        'pagesize?': 'number.integer',
      }),
    )
    .output(SubstanceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstanceUuidComposition: t.procedure
    .input(
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        uuid: 'string',
        'all?': 'boolean',
        'page?': 'number.integer',
        'pagesize?': 'number.integer',
      }),
    )
    .output(SubstanceCompositionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstanceUuidStructures: t.procedure
    .input(
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        uuid: 'string',
        'page?': 'number.integer',
        'pagesize?': 'number.integer',
      }),
    )
    .output(DatasetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstanceUuidStudy: t.procedure
    .input(
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        uuid: 'string',
        'top?': "'P-CHEM' | 'ECOTOX' | 'ENV FATE' | 'TOX' | 'EXPOSURE'",
        'category?': 'string',
        'property_uri?': 'string',
        'property?': 'string',
        'investigation_uuid?': 'string',
        'page?': 'number.integer',
        'pagesize?': 'number.integer',
      }),
    )
    .output(SubstanceStudySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEnmDbSubstanceUuidStudySummary: t.procedure
    .input(
      type({
        db: "'calibrate' | 'enanomapper' | 'enpra' | 'marina' | 'nanogenotox' | 'nanoinformatix' | 'nanoreg1' | 'nanoreg2' | 'nanotest'",
        uuid: 'string',
        'top?': "'P-CHEM' | 'ECOTOX' | 'ENV FATE' | 'TOX' | 'EXPOSURE'",
        'category?': 'string',
        'property_uri?': 'string',
        'property?': 'string',
        'result?': 'boolean',
        'page?': 'number.integer',
        'pagesize?': 'number.integer',
      }),
    )
    .output(SubstanceStudySummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
