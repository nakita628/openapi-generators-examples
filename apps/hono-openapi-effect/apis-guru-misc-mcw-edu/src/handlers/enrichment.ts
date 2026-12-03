import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { EnrichmentGeneRequestSchema, EnrichmentRequestSchema } from '../components'

export const enrichmentHandler = new Hono()
  .post(
    '/enrichment/annotatedGenes',
    describeRoute({
      operationId: 'getEnrichmentDataUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) } },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Return a list of genes annotated to the term.Genes are rgdids separated by comma.Species type is an integer value.term is the ontology',
      tags: ['enrichment-web-service'],
    }),
    validator('json', Schema.toStandardSchemaV1(EnrichmentGeneRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/data',
    describeRoute({
      operationId: 'getEnrichmentDataUsingPOST_1',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) } },
          description: 'OK',
        },
        '201': { description: 'Created' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary:
        'Return a chart of ontology terms annotated to the genes.Genes are rgdids separated by comma.Species type is an integer value.Aspect is the Ontology group',
      tags: ['enrichment-web-service'],
    }),
    validator('json', Schema.toStandardSchemaV1(EnrichmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
