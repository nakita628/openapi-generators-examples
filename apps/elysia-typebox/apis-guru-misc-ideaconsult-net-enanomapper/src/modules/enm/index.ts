import { Elysia, t } from 'elysia'
import {
  DatasetSchema,
  FacetSchema,
  InvestigationSchema,
  SubstanceSchema,
  SubstanceCompositionSchema,
  SubstanceStudySchema,
  SubstanceStudySummarySchema,
} from '../../components/schemas'
import { EnmModel } from './model'

export const enm = new Elysia()
  .model({
    Dataset: DatasetSchema,
    Facet: FacetSchema,
    Investigation: InvestigationSchema,
    Substance: SubstanceSchema,
    SubstanceComposition: SubstanceCompositionSchema,
    SubstanceStudy: SubstanceStudySchema,
    SubstanceStudySummary: SubstanceStudySummarySchema,
  })
  .get('/enm/:db/investigation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnmModel.getInvestigationResultsParams,
    query: EnmModel.getInvestigationResultsQuery,
    response: { 200: 'Investigation', 404: t.Void() },
    detail: {
      tags: ['Studies'],
      summary: 'Details of multiple studies',
      description: 'Multiple studies in tabular form',
      operationId: 'getInvestigationResults',
    },
  })
  .get('/enm/:db/query/compound/:term/:representation', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnmModel.searchByIdentifierParams,
    query: EnmModel.searchByIdentifierQuery,
    response: { 200: 'Dataset', 404: t.Void() },
    detail: {
      tags: ['Structures'],
      summary: 'Exact chemical structure search',
      description: 'Returns compounds found',
      operationId: 'searchByIdentifier',
    },
  })
  .get('/enm/:db/query/similarity', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnmModel.searchBySimilarityParams,
    query: EnmModel.searchBySimilarityQuery,
    response: { 200: 'Dataset', 404: t.Void() },
    detail: {
      tags: ['Structures'],
      summary: 'Exact similarity search',
      description: 'Returns similar compounds',
      operationId: 'searchBySimilarity',
    },
  })
  .get('/enm/:db/query/smarts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnmModel.searchBySmartsParams,
    query: EnmModel.searchBySmartsQuery,
    response: { 200: 'Dataset', 404: t.Void() },
    detail: {
      tags: ['Structures'],
      summary: 'Substructure search',
      description: 'Returns compounds with the specified substructure',
      operationId: 'searchBySmarts',
    },
  })
  .get('/enm/:db/query/study', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnmModel.getEndpointSummaryParams,
    query: EnmModel.getEndpointSummaryQuery,
    response: { 200: 'Facet', 404: t.Void() },
    detail: {
      tags: ['Studies', 'Facets'],
      summary: 'Search endpoint summary',
      description: 'Returns endpoint summary',
      operationId: 'getEndpointSummary',
    },
  })
  .get('/enm/:db/substance', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnmModel.getSubstancesParams,
    query: EnmModel.getSubstancesQuery,
    response: { 200: 'Substance', 404: t.Void() },
    detail: {
      tags: ['Substances'],
      summary: 'List substances',
      description: 'Returns a list of substances, according to the search criteria',
      operationId: 'getSubstances',
    },
  })
  .get('/enm/:db/substance/:uuid', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnmModel.getSubstanceByUUIDParams,
    query: EnmModel.getSubstanceByUUIDQuery,
    response: { 200: 'Substance', 404: t.Void() },
    detail: {
      tags: ['Substances'],
      summary: 'Get a substance',
      description: 'Returns substance representation',
      operationId: 'getSubstanceByUUID',
    },
  })
  .get('/enm/:db/substance/:uuid/composition', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnmModel.getSubstanceCompositionParams,
    query: EnmModel.getSubstanceCompositionQuery,
    response: { 200: 'SubstanceComposition', 404: t.Void() },
    detail: {
      tags: ['Structures', 'Substances'],
      summary: 'Substance composition',
      description: 'Returns substance composition',
      operationId: 'getSubstanceComposition',
    },
  })
  .get('/enm/:db/substance/:uuid/structures', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnmModel.getSubstanceStructuresParams,
    query: EnmModel.getSubstanceStructuresQuery,
    response: { 200: 'Dataset', 404: t.Void() },
    detail: {
      tags: ['Structures', 'Substances'],
      summary: 'Get substance composition as a dataset',
      description: 'Returns substance composition',
      operationId: 'getSubstanceStructures',
    },
  })
  .get('/enm/:db/substance/:uuid/study', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnmModel.getSubstanceStudyParams,
    query: EnmModel.getSubstanceStudyQuery,
    response: { 200: 'SubstanceStudy', 404: t.Void() },
    detail: {
      tags: ['Studies', 'Substances'],
      summary: 'get substance study',
      description: 'Returns substance study representation',
      operationId: 'getSubstanceStudy',
    },
  })
  .get('/enm/:db/substance/:uuid/studySummary', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EnmModel.getSubstanceStudySummaryParams,
    query: EnmModel.getSubstanceStudySummaryQuery,
    response: { 200: 'SubstanceStudySummary', 404: t.Void() },
    detail: {
      tags: ['Studies', 'Substances'],
      summary: 'Get study summary for the substance',
      description: 'Study summary',
      operationId: 'getSubstanceStudySummary',
    },
  })
