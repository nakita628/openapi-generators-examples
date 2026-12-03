import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  CommonDurationSchema,
  CommonIdSchema,
  CommonMetadataSchema,
  CommonVersionNumberSchema,
  IngestCommonPipelineSchema,
  IngestCommonProcessorContainerSchema,
  IngestSimulateDocumentSchema,
  IngestDeletePipeline200Response,
  IngestGetPipeline200Response,
  IngestProcessorGrok200Response,
  IngestPutPipeline200Response,
  IngestSimulate200Response,
} from '../components'

export const ingestHandler = new Hono()
  .get(
    '/_ingest/pipeline',
    describeRoute({
      operationId: 'ingest.get_pipeline.0',
      description: 'Returns an ingest pipeline.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/ingest-apis/get-ingest/',
      },
      responses: { '200': IngestGetPipeline200Response },
    }),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/pipeline/_simulate',
    describeRoute({
      operationId: 'ingest.simulate.0',
      description: 'Simulates an ingest pipeline with example documents.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/ingest-apis/simulate-ingest/',
      },
      responses: { '200': IngestSimulate200Response },
    }),
    validator(
      'query',
      z.object({
        verbose: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          docs: z
            .array(IngestSimulateDocumentSchema)
            .meta({ description: 'A list of sample documents to test in the pipeline.' })
            .exactOptional(),
          pipeline: IngestCommonPipelineSchema.exactOptional(),
        })
        .meta({ description: 'The simulate definition' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/pipeline/_simulate',
    describeRoute({
      operationId: 'ingest.simulate.1',
      description: 'Simulates an ingest pipeline with example documents.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/ingest-apis/simulate-ingest/',
      },
      responses: { '200': IngestSimulate200Response },
    }),
    validator(
      'query',
      z.object({
        verbose: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          docs: z
            .array(IngestSimulateDocumentSchema)
            .meta({ description: 'A list of sample documents to test in the pipeline.' })
            .exactOptional(),
          pipeline: IngestCommonPipelineSchema.exactOptional(),
        })
        .meta({ description: 'The simulate definition' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/pipeline/:id',
    describeRoute({
      operationId: 'ingest.get_pipeline.1',
      description: 'Returns an ingest pipeline.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/ingest-apis/get-ingest/',
      },
      responses: { '200': IngestGetPipeline200Response },
    }),
    validator('param', z.object({ id: CommonIdSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/_ingest/pipeline/:id',
    describeRoute({
      operationId: 'ingest.put_pipeline.0',
      description: 'Creates or updates an ingest pipeline.',
      externalDocs: { url: 'https://docs.opensearch.org/latest/ingest-pipelines/create-ingest/' },
      responses: { '200': IngestPutPipeline200Response },
    }),
    validator('param', z.object({ id: CommonIdSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          _meta: CommonMetadataSchema.exactOptional(),
          description: z
            .string()
            .meta({ description: 'The description for the ingest pipeline.' })
            .exactOptional(),
          on_failure: z
            .array(IngestCommonProcessorContainerSchema)
            .meta({
              description:
                "The new processor to run immediately after another processor fails. The processors specified in the `on_failure` parameter run sequentially in the order specified. \nIf no pipeline are specified in `on_failure` array is specified, OpenSearch will not attempt to run the pipeline's remaining processors.",
            })
            .exactOptional(),
          processors: z
            .array(IngestCommonProcessorContainerSchema)
            .meta({
              description:
                'The processors used to perform transformations on documents before indexing. Processors run sequentially in the order specified.',
            })
            .exactOptional(),
          version: CommonVersionNumberSchema.exactOptional(),
        })
        .meta({ description: 'The ingest definition.' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/_ingest/pipeline/:id',
    describeRoute({
      operationId: 'ingest.delete_pipeline.0',
      description: 'Deletes an ingest pipeline.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/ingest-apis/delete-ingest/',
      },
      responses: { '200': IngestDeletePipeline200Response },
    }),
    validator('param', z.object({ id: CommonIdSchema })),
    validator(
      'query',
      z.object({
        cluster_manager_timeout: CommonDurationSchema.exactOptional(),
        master_timeout: CommonDurationSchema.exactOptional(),
        timeout: CommonDurationSchema.exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/pipeline/:id/_simulate',
    describeRoute({
      operationId: 'ingest.simulate.2',
      description: 'Simulates an ingest pipeline with example documents.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/ingest-apis/simulate-ingest/',
      },
      responses: { '200': IngestSimulate200Response },
    }),
    validator('param', z.object({ id: CommonIdSchema })),
    validator(
      'query',
      z.object({
        verbose: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          docs: z
            .array(IngestSimulateDocumentSchema)
            .meta({ description: 'A list of sample documents to test in the pipeline.' })
            .exactOptional(),
          pipeline: IngestCommonPipelineSchema.exactOptional(),
        })
        .meta({ description: 'The simulate definition' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/_ingest/pipeline/:id/_simulate',
    describeRoute({
      operationId: 'ingest.simulate.3',
      description: 'Simulates an ingest pipeline with example documents.',
      externalDocs: {
        url: 'https://opensearch.org/docs/latest/api-reference/ingest-apis/simulate-ingest/',
      },
      responses: { '200': IngestSimulate200Response },
    }),
    validator('param', z.object({ id: CommonIdSchema })),
    validator(
      'query',
      z.object({
        verbose: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          docs: z
            .array(IngestSimulateDocumentSchema)
            .meta({ description: 'A list of sample documents to test in the pipeline.' })
            .exactOptional(),
          pipeline: IngestCommonPipelineSchema.exactOptional(),
        })
        .meta({ description: 'The simulate definition' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/_ingest/processor/grok',
    describeRoute({
      operationId: 'ingest.processor_grok.0',
      description: 'Returns a list of built-in grok patterns.',
      externalDocs: { url: 'https://opensearch.org/docs/latest' },
      responses: { '200': IngestProcessorGrok200Response },
    }),
    validator(
      'query',
      z.object({
        s: z.stringbool().default(false).exactOptional(),
        pretty: z.stringbool().default(false).exactOptional(),
        human: z.stringbool().default(false).exactOptional(),
        error_trace: z.stringbool().default(false).exactOptional(),
        source: z.string().exactOptional(),
        filter_path: z
          .union([
            z.string(),
            z.preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string()),
            ),
          ])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
