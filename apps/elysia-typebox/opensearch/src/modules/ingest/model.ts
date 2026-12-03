import { t, type UnwrapSchema } from 'elysia'
import {
  CommonMetadataSchema,
  CommonVersionNumberSchema,
  IngestCommonPipelineSchema,
  IngestCommonProcessorContainerSchema,
  IngestSimulateDocumentSchema,
  IngestSimulatePipelineSimulationSchema,
} from '../../components/schemas'

export const IngestModel = {
  ingestGetPipeline0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  ingestGetPipeline0Response200: t.Record(t.String(), IngestCommonPipelineSchema),
  ingestSimulate0Query: t.Object({
    verbose: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  ingestSimulate0Body: t.Object(
    {
      docs: t.Optional(
        t.Array(IngestSimulateDocumentSchema, {
          description: 'A list of sample documents to test in the pipeline.',
        }),
      ),
      pipeline: t.Optional(IngestCommonPipelineSchema),
    },
    { description: 'The simulate definition' },
  ),
  ingestSimulate0Response200: t.Object({ docs: t.Array(IngestSimulatePipelineSimulationSchema) }),
  ingestSimulate1Query: t.Object({
    verbose: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  ingestSimulate1Body: t.Object(
    {
      docs: t.Optional(
        t.Array(IngestSimulateDocumentSchema, {
          description: 'A list of sample documents to test in the pipeline.',
        }),
      ),
      pipeline: t.Optional(IngestCommonPipelineSchema),
    },
    { description: 'The simulate definition' },
  ),
  ingestSimulate1Response200: t.Object({ docs: t.Array(IngestSimulatePipelineSimulationSchema) }),
  ingestGetPipeline1Params: t.Object({
    id: t.String({ description: 'The unique identifier for a resource.' }),
  }),
  ingestGetPipeline1Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  ingestGetPipeline1Response200: t.Record(t.String(), IngestCommonPipelineSchema),
  ingestPutPipeline0Params: t.Object({
    id: t.String({ description: 'The unique identifier for a resource.' }),
  }),
  ingestPutPipeline0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  ingestPutPipeline0Body: t.Object(
    {
      _meta: t.Optional(CommonMetadataSchema),
      description: t.Optional(
        t.String({ description: 'The description for the ingest pipeline.' }),
      ),
      on_failure: t.Optional(
        t.Array(IngestCommonProcessorContainerSchema, {
          description:
            "The new processor to run immediately after another processor fails. The processors specified in the `on_failure` parameter run sequentially in the order specified. \nIf no pipeline are specified in `on_failure` array is specified, OpenSearch will not attempt to run the pipeline's remaining processors.",
        }),
      ),
      processors: t.Optional(
        t.Array(IngestCommonProcessorContainerSchema, {
          description:
            'The processors used to perform transformations on documents before indexing. Processors run sequentially in the order specified.',
        }),
      ),
      version: t.Optional(CommonVersionNumberSchema),
    },
    { description: 'The ingest definition.' },
  ),
  ingestDeletePipeline0Params: t.Object({
    id: t.String({ description: 'The unique identifier for a resource.' }),
  }),
  ingestDeletePipeline0Query: t.Object({
    cluster_manager_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    master_timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    timeout: t.Optional(
      t.String({
        pattern: '^(?:(-1)|([0-9\\.]+)(?:d|h|m|s|ms|micros|nanos))$',
        description:
          'A duration. Units can be `nanos`, `micros`, `ms` (milliseconds), `s` (seconds), `m` (minutes), `h` (hours) and `d` (days). Also accepts `0` without a unit and `-1` to indicate an unspecified value.',
      }),
    ),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  ingestSimulate2Params: t.Object({
    id: t.String({ description: 'The unique identifier for a resource.' }),
  }),
  ingestSimulate2Query: t.Object({
    verbose: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  ingestSimulate2Body: t.Object(
    {
      docs: t.Optional(
        t.Array(IngestSimulateDocumentSchema, {
          description: 'A list of sample documents to test in the pipeline.',
        }),
      ),
      pipeline: t.Optional(IngestCommonPipelineSchema),
    },
    { description: 'The simulate definition' },
  ),
  ingestSimulate2Response200: t.Object({ docs: t.Array(IngestSimulatePipelineSimulationSchema) }),
  ingestSimulate3Params: t.Object({
    id: t.String({ description: 'The unique identifier for a resource.' }),
  }),
  ingestSimulate3Query: t.Object({
    verbose: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  ingestSimulate3Body: t.Object(
    {
      docs: t.Optional(
        t.Array(IngestSimulateDocumentSchema, {
          description: 'A list of sample documents to test in the pipeline.',
        }),
      ),
      pipeline: t.Optional(IngestCommonPipelineSchema),
    },
    { description: 'The simulate definition' },
  ),
  ingestSimulate3Response200: t.Object({ docs: t.Array(IngestSimulatePipelineSimulationSchema) }),
  ingestProcessorGrok0Query: t.Object({
    s: t.Optional(t.Boolean({ default: false })),
    pretty: t.Optional(t.Boolean({ default: false })),
    human: t.Optional(t.Boolean({ default: false })),
    error_trace: t.Optional(t.Boolean({ default: false })),
    source: t.Optional(t.String()),
    filter_path: t.Optional(t.Union([t.String(), t.Array(t.String())])),
  }),
  ingestProcessorGrok0Response200: t.Object({ patterns: t.Record(t.String(), t.String()) }),
} as const

export type IngestModel = { [k in keyof typeof IngestModel]: UnwrapSchema<(typeof IngestModel)[k]> }
