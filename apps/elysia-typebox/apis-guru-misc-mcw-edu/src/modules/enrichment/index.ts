import { Elysia, t } from 'elysia'
import { EnrichmentGeneRequestSchema, EnrichmentRequestSchema } from '../../components/schemas'
import { EnrichmentModel } from './model'

export const enrichment = new Elysia()
  .model({
    EnrichmentGeneRequest: EnrichmentGeneRequestSchema,
    EnrichmentRequest: EnrichmentRequestSchema,
  })
  .post('/enrichment/annotatedGenes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EnrichmentGeneRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['enrichment-web-service'],
      summary:
        'Return a list of genes annotated to the term.Genes are rgdids separated by comma.Species type is an integer value.term is the ontology',
      operationId: 'getEnrichmentDataUsingPOST',
    },
  })
  .post('/enrichment/data', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EnrichmentRequest',
    response: { 200: t.Void(), 201: t.Void(), 401: t.Void(), 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['enrichment-web-service'],
      summary:
        'Return a chart of ontology terms annotated to the genes.Genes are rgdids separated by comma.Species type is an integer value.Aspect is the Ontology group',
      operationId: 'getEnrichmentDataUsingPOST_1',
    },
  })
