import { Elysia, t } from 'elysia'
import { PlatformModel } from './model'

export const platform = new Elysia()
  .get('/platform/docs', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['private'],
      summary: 'Browse API documentation',
      description: 'Access api docs as served by Redoc',
      operationId: 'getApiDocs',
    },
  })
  .get('/platform/docs/swagger-ui', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['private'],
      summary: 'Browse interactive API documentation',
      description: 'Interactive API docs using swagger-ui',
      operationId: 'getApiSwaggerUI',
    },
  })
  .get('/platform/private/autocomplete', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlatformModel.getAutocompleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['private'],
      summary: 'Get `autocomplete` objects.',
      description: 'Search for the closest term to autocomplete in the search box.\n',
      operationId: 'getAutocomplete',
    },
  })
  .post('/platform/private/besthitsearch', ({ body }) => { throw new Error('Not implemented') }, {
    body: PlatformModel.postBestHitSearchBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['private'],
      summary: 'Find the best hit',
      description: 'Fire the search method for multiple strings\n',
      operationId: 'postBestHitSearch',
    },
  })
  .post('/platform/private/disease', ({ body }) => { throw new Error('Not implemented') }, {
    body: PlatformModel.postDiseaseByIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['private'],
      summary: 'Find information about a list of diseases',
      description: 'Get `disease` objects.\n',
      operationId: 'postDiseaseById',
    },
  })
  .get('/platform/private/disease/:disease', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.getDiseaseByIdParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['private'],
      summary: 'Find information about a disease',
      description: 'Get `disease` objects.\n',
      operationId: 'getDiseaseById',
    },
  })
  .get('/platform/private/drug/:DRUG_ID', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.getDrugByIDParams,
    query: PlatformModel.getDrugByIDQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['private'],
      summary: 'Get drug by ID',
      description: 'Get `drug` objects.\n',
      operationId: 'getDrugByID',
    },
  })
  .get('/platform/private/eco/:ECO_ID', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.getECObyIDParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['private'],
      summary: 'Get evidence code by ID',
      description: 'Get `ECO` objects.\n',
      operationId: 'getECObyID',
    },
  })
  .post('/platform/private/enrichment/targets', ({ body }) => { throw new Error('Not implemented') }, {
    body: PlatformModel.postEnrichmentTargetBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['private'],
      summary: 'Enrichment analysis',
      description: 'Returns an enrichment analysis for a list of targets passed in the body\n',
      operationId: 'postEnrichmentTarget',
    },
  })
  .get('/platform/private/quicksearch', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlatformModel.getQuickSearchQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['private'],
      summary: 'Search most relevant results',
      description: 'Get `search-result` objects. Enables search bar functionality.\n',
      operationId: 'getQuickSearch',
    },
  })
  .post('/platform/private/relation', ({ body }) => { throw new Error('Not implemented') }, {
    body: PlatformModel.postRelationBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['private'],
      summary: 'Find related entities',
      description: 'Get `relation` objects.\n',
      operationId: 'postRelation',
    },
  })
  .get('/platform/private/relation/disease/:disease', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.getRelationByEFOIDParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['private'],
      summary: 'Find related entities by disease',
      description: 'Get `relation` objects starting from diseases.\n',
      operationId: 'getRelationByEFOID',
    },
  })
  .get('/platform/private/relation/target/:target', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.getRelationByENSGIDParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['private'],
      summary: 'Find related entities by target',
      description: 'Get `relation` objects starting from diseases.\n',
      operationId: 'getRelationByENSGID',
    },
  })
  .post('/platform/private/target', ({ body }) => { throw new Error('Not implemented') }, {
    body: PlatformModel.postTargetByENSGIDBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['private'],
      summary: 'Find information about a list of targets',
      description: 'Get `target` objects. Used for the target profile page.\n',
      operationId: 'postTargetByENSGID',
    },
  })
  .get('/platform/private/target/expression', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlatformModel.getTargetExpressionByENSGIDQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['private'],
      summary: 'Query expression levels',
      description: 'Get `gene-expression` objects.\n',
      operationId: 'getTargetExpressionByENSGID',
    },
  })
  .post('/platform/private/target/expression', ({ body }) => { throw new Error('Not implemented') }, {
    body: PlatformModel.postTargetExpressionByENSGIDBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['private'],
      summary: 'Batch query expression levels',
      description: 'Get `gene-expression` objects.\n',
      operationId: 'postTargetExpressionByENSGID',
    },
  })
  .get('/platform/private/target/:target', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.getTargetByENSGIDParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['private'],
      summary: 'Find information about a target',
      description: 'Get `target` objects.\n',
      operationId: 'getTargetByENSGID',
    },
  })
  .get('/platform/public/association', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlatformModel.getAssociationByIdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['public', 'retrieve'],
      summary: 'Get association by id',
      description:
        'Once we integrate all evidence connecting a target to a specific disease, we\n compute an association score by the means of an harmonic sum. This *association score* provides\n an indication of how strong the evidence behind each connection is and can be\n used to rank genes in order of likelihood as drug targets.\n The association ID is constructed by using the Ensembl ID of the gene and the\n EFO ID for the disease (e.g. ENSG00000073756-EFO_0003767).\n The method returns an association object, which contains the data and summary\n on each evidence type included in the calculation of the score, as well as the score itself.\n',
      operationId: 'getAssociationById',
    },
  })
  .get('/platform/public/association/filter', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlatformModel.getAssociationFilterQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['public', 'filter'],
      summary: 'Filter available associations',
      description:
        'More complex queries for associations scores and objects can be done using\nthis method, which allows to sort in different order, restrict to a specific class\nof diseases or targets, as well as filtering results by score and associated pathways.\n',
      operationId: 'getAssociationFilter',
    },
  })
  .post('/platform/public/association/filter', ({ body }) => { throw new Error('Not implemented') }, {
    body: PlatformModel.postAssociationFilterBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['public', 'filter'],
      summary: 'Batch query available associations',
      description:
        'Complex queries and filters for association objects can also be submitted using a JSON\nobject and the equivalent POST method.\n',
      operationId: 'postAssociationFilter',
    },
  })
  .get('/platform/public/evidence', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlatformModel.getEvidenceByIdQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['public', 'retrieve'],
      summary: 'Get evidence by ID',
      description:
        'We call **evidence** a unit of data that support a connection between a target and a disease.\nThe Open Targets Platform integrates multiple types of evidence including genetic associations,\nsomatic mutations, RNA expression and target-disease associations mined from the literature.\nThis method allows you to retrieve a single evidence item or a list of pieces of evidence by using their\ntargetvalidation.org ID.\n\nEvidence IDs are unique within each data release (e.g. `8ed3d7568a8c6cac9c95cfb869bac762` for release 1.2).\nYou can obtain a list of evidence and their IDs from other API calls such as [/public/evidence/filter](#!/public/get_public_evidence_filter).\n\n**Please note** that a specific evidence ID may change between data releases. We can not guarantee that a specific evidence ID will refer to the same piece of evidence connecting a target and its diseases.\n',
      operationId: 'getEvidenceById',
    },
  })
  .post('/platform/public/evidence', ({ body }) => { throw new Error('Not implemented') }, {
    body: PlatformModel.postEvidenceByIdBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['public', 'retrieve'],
      summary: 'Get evidence for a list of IDs',
      description:
        'This is the POST version of [/public/evidence](#!/public/get_public_evidence).\nIt allows to query for a list of evidence strings encoded in a `json` object to be passed in the body.\n',
      operationId: 'postEvidenceById',
    },
  })
  .get('/platform/public/evidence/filter', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlatformModel.getEvidenceFilterQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['public', 'filter'],
      summary: 'Filter available evidence',
      description:
        'The filter method allows to retrieve the specific data that supports a connection between targets and diseases.\nFilters can be used to restrict the results by source and type of data,\nor limit results to targets which are part of a particular pathway.\nMinimum and maximum scores can be specified as well as the type of evidence linking target and disease.\n**Note** that multiple genes and diseases can be specified in the same request.\n',
      operationId: 'getEvidenceFilter',
    },
  })
  .post('/platform/public/evidence/filter', ({ body }) => { throw new Error('Not implemented') }, {
    body: PlatformModel.postEvidenceFilterBody,
    response: { 200: t.Void() },
    detail: {
      tags: ['public', 'filter'],
      summary: 'Batch filter available evidence',
      description:
        'POST version of [/public/evidence/filter](#!/public/get_public_evidence_filter).\nFilters can be specified as part of a `json` object in the body, simplifying the submission of queries.\n',
      operationId: 'postEvidenceFilter',
    },
  })
  .get('/platform/public/search', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlatformModel.getSearchQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['public', 'search'],
      summary: 'Search for a disease or a target',
      description:
        'This method allows you to look for gene or diseases of interest using a free text search,\nreplicating the functionality of the search box on our homepage. It should be used to identify\nthe best match for a disease or target of interest, rather than gathering a specific set of evidence.\n',
      operationId: 'getSearch',
    },
  })
  .get('/platform/public/utils/metrics', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['public', 'utils'],
      summary: 'Get metrics about the current data release',
      description:
        'Returns the metrics about associations and evidences, divided by datasource, genes and so on.\n',
      operationId: 'getDataMetrics',
    },
  })
  .get('/platform/public/utils/ping', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['public', 'utils'],
      summary: 'Ping service',
      description: 'Check if the API is up\n',
      operationId: 'getPing',
    },
  })
  .get('/platform/public/utils/stats', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['public', 'utils'],
      summary: 'Get statistics about the current data release',
      description: 'Returns the number of associations and evidences, divided by datasource.\n',
      operationId: 'getDataStats',
    },
  })
  .get('/platform/public/utils/therapeuticareas', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['public', 'utils'],
      summary: 'Get the list of therapeutic areas about the current data release',
      description: 'Returns the list of therapeutic areas for the current data release\n',
      operationId: 'getTherapeuticAreas',
    },
  })
  .get('/platform/public/utils/version', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['public', 'utils'],
      summary: 'Get API version',
      description: 'Returns current API version.\n',
      operationId: 'getVersion',
    },
  })
  .get('/platform/swagger', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['private'],
      summary: 'Get OpenAPI schema',
      description: 'Get swagger.yaml specs for the API',
      operationId: 'getSwagger',
    },
  })
