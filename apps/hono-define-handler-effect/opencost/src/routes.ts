import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const WindowSchema = Schema.Struct({
  start: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  end: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type Window = Schema.Schema.Type<typeof WindowSchema>

export const AllocationSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  cpuCost: Schema.optionalKey(Schema.Number),
  cpuCoreUsageAverage: Schema.optionalKey(Schema.Number),
  ramCost: Schema.optionalKey(Schema.Number),
  ramByteUsageAverage: Schema.optionalKey(Schema.Number),
  pvCost: Schema.optionalKey(Schema.Number),
  networkCost: Schema.optionalKey(Schema.Number),
  sharedCost: Schema.optionalKey(Schema.Number),
  externalCost: Schema.optionalKey(Schema.Number),
  totalCost: Schema.optionalKey(Schema.Number),
  minutes: Schema.optionalKey(Schema.Number),
  window: Schema.optionalKey(WindowSchema),
  properties: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type Allocation = Schema.Schema.Type<typeof AllocationSchema>

export const AllocationResponseSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  status: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Array(Schema.Record(Schema.String, AllocationSchema))),
})

export type AllocationResponse = Schema.Schema.Type<typeof AllocationResponseSchema>

export const AssetSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  totalCost: Schema.optionalKey(Schema.Number),
  cpuCost: Schema.optionalKey(Schema.Number),
  ramCost: Schema.optionalKey(Schema.Number),
  providerID: Schema.optionalKey(Schema.String),
  window: Schema.optionalKey(WindowSchema),
})

export type Asset = Schema.Schema.Type<typeof AssetSchema>

export const AssetsResponseSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  status: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Record(Schema.String, AssetSchema)),
})

export type AssetsResponse = Schema.Schema.Type<typeof AssetsResponseSchema>

export const CloudCostItemSchema = Schema.Struct({
  netCost: Schema.optionalKey(Schema.Struct({ cost: Schema.optionalKey(Schema.Number) })),
})

export type CloudCostItem = Schema.Schema.Type<typeof CloudCostItemSchema>

export const CloudCostSetSchema = Schema.Struct({
  cloudCosts: Schema.optionalKey(Schema.Record(Schema.String, CloudCostItemSchema)),
})

export type CloudCostSet = Schema.Schema.Type<typeof CloudCostSetSchema>

export const CloudCostResponseSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  status: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(
    Schema.Struct({ sets: Schema.optionalKey(Schema.Array(CloudCostSetSchema)) }),
  ),
})

export type CloudCostResponse = Schema.Schema.Type<typeof CloudCostResponseSchema>

export const InferenceCostPropertiesSchema = Schema.Struct({
  modelName: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the AI model (e.g. `Qwen/Qwen3-32B`).' }),
  ),
  modelVersion: Schema.optionalKey(
    Schema.String.annotate({ description: 'Version of the model. Omitted when not available.' }),
  ),
  namespace: Schema.optionalKey(
    Schema.String.annotate({ description: 'Kubernetes namespace where the model is deployed.' }),
  ),
  cluster: Schema.optionalKey(
    Schema.String.annotate({ description: 'Cluster identifier. Omitted when not available.' }),
  ),
  pod: Schema.optionalKey(
    Schema.String.annotate({ description: 'Kubernetes pod name. Omitted when not available.' }),
  ),
  controller: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kubernetes controller name (e.g. deployment, statefulset). Omitted when not available.',
    }),
  ),
  controllerKind: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Kubernetes controller kind (e.g. Deployment, StatefulSet). Omitted when not available.',
    }),
  ),
  container: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Container name within the pod. Omitted when not available.',
    }),
  ),
  workloadType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Type of workload generating these costs. Currently always 'inference'. Future values may include 'training', 'fine-tuning', etc.",
      jsonSchemaExamples: ['inference'],
    }),
  ),
})

export type InferenceCostProperties = Schema.Schema.Type<typeof InferenceCostPropertiesSchema>

export const InferenceCostResponseSchema = Schema.Struct({
  properties: Schema.optionalKey(InferenceCostPropertiesSchema),
  window: Schema.optionalKey(WindowSchema),
  costBasis: Schema.optionalKey(
    Schema.Literals(['allocation', 'usage']).annotate({
      description:
        'The cost basis used for this response. `allocation`: max(request,usage) × price + idle + shared infra; reconciles to the bill. `usage`: actual consumption only; idle and shared infra costs excluded; does not reconcile to the bill.',
    }),
  ),
  totalCost: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total infrastructure cost for the window under the chosen cost basis, in USD.',
    }),
  ),
  promptTokens: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total prompt (input) tokens processed in the window.' }),
  ),
  generationTokens: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total generation (output) tokens produced in the window.',
    }),
  ),
  totalTokens: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total tokens delivered (prompt + generation).' }),
  ),
  costPerMillionTokens: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Blended infrastructure cost per 1M delivered tokens (input + output combined), in USD.',
    }),
  ),
  inputCost: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Portion of totalCost attributed to input (prompt) processing, in USD.',
    }),
  ),
  outputCost: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Portion of totalCost attributed to output (generation) processing, in USD.',
    }),
  ),
  inputCostPerMillionTokens: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Infrastructure cost per 1M delivered input (prompt) tokens, in USD. Uses promptTokens as the denominator so the rate is meaningful regardless of KV cache hit rate. See cacheSavingsFraction for cache utilization.',
    }),
  ),
  outputCostPerMillionTokens: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Infrastructure cost per 1M output (generation) tokens, in USD.',
    }),
  ),
  cacheSavingsFraction: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Fraction of prompt tokens served from the KV cache (range 0–1). Sourced from vllm:prefix_cache_hits_total, which reports cached tokens directly. Zero when prefix caching is disabled (see allocationMethod), when no cache hits occurred in the window, or when the metric is unavailable.',
    }),
  ),
  allocationMethod: Schema.optionalKey(
    Schema.Literals(['compute_time', 'prefix_caching_off', 'multiplier']).annotate({
      description:
        'Method used to split costs between input and output tokens. `compute_time`: split proportionally by vLLM prefill/decode time; KV cache savings are reflected in cacheSavingsFraction. `prefix_caching_off`: same time-based split but prefix caching is explicitly disabled on the vLLM instance — cacheSavingsFraction will be zero by configuration. `multiplier`: fixed output/input ratio (fallback when timing metrics are unavailable).',
    }),
  ),
}).annotate({
  description: 'Inference cost data for a single model/namespace combination within a time window.',
})

export type InferenceCostResponse = Schema.Schema.Type<typeof InferenceCostResponseSchema>

export const InferenceCostSetSchema = Schema.Struct({
  inferenceCosts: Schema.optionalKey(Schema.Record(Schema.String, InferenceCostResponseSchema)),
  window: Schema.optionalKey(WindowSchema),
}).annotate({
  description:
    'A collection of InferenceCostResponse entries for a single time window, keyed by aggregation key (e.g. `modelName:namespace`).',
})

export type InferenceCostSet = Schema.Schema.Type<typeof InferenceCostSetSchema>

export const InferenceCostSetResponseSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  status: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(InferenceCostSetSchema),
}).annotate({ description: 'Response envelope for /inferenceCost/total.' })

export type InferenceCostSetResponse = Schema.Schema.Type<typeof InferenceCostSetResponseSchema>

export const InferenceCostSetRangeResponseSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  status: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(
    Schema.Struct({
      inferenceCostSets: Schema.optionalKey(
        Schema.Array(InferenceCostSetSchema).annotate({
          description: 'One InferenceCostSet per time step.',
        }),
      ),
      window: Schema.optionalKey(WindowSchema),
    }),
  ),
}).annotate({ description: 'Response envelope for /inferenceCost/timeseries.' })

export type InferenceCostSetRangeResponse = Schema.Schema.Type<
  typeof InferenceCostSetRangeResponseSchema
>

export const getAllocationHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      window: Schema.String,
      aggregate: Schema.optionalKey(Schema.String),
      step: Schema.optionalKey(Schema.String),
      accumulate: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AllocationResponseSchema),
})

export const getAssetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ window: Schema.String })),
  response: Schema.toStandardSchemaV1(AssetsResponseSchema),
})

export const getCloudCostHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ window: Schema.String })),
  response: Schema.toStandardSchemaV1(CloudCostResponseSchema),
})

export const getInferenceCostTotalHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      window: Schema.String,
      costBasis: Schema.Literals(['allocation', 'usage']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('allocation')),
      ),
      aggregate: Schema.optionalKey(Schema.String),
      accumulate: Schema.optionalKey(Schema.Literals(['hour', 'day', 'week', 'month'])),
      filter: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(InferenceCostSetResponseSchema),
})

export const getInferenceCostTimeseriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      window: Schema.String,
      accumulate: Schema.Literals(['hour', 'day', 'week', 'month']),
      costBasis: Schema.Literals(['allocation', 'usage']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('allocation')),
      ),
      aggregate: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(InferenceCostSetRangeResponseSchema),
})
