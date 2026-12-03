import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EnrichmentGeneRequestSchema, EnrichmentRequestSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const enrichmentHandler = new Hono()
  .post(
    '/enrichment/annotatedGenes',
    describeRoute({
      operationId: 'getEnrichmentDataUsingPOST',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Object({}))) } },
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
    validator('json', toStandardSchemaV1(EnrichmentGeneRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/enrichment/data',
    describeRoute({
      operationId: 'getEnrichmentDataUsingPOST_1',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.Object({}))) } },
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
    validator('json', toStandardSchemaV1(EnrichmentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
