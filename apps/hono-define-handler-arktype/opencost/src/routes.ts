import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const WindowSchema = type({
  'start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'end?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type Window = typeof WindowSchema.infer

export const AllocationSchema = type({
  'name?': 'string',
  'cpuCost?': 'number',
  'cpuCoreUsageAverage?': 'number',
  'ramCost?': 'number',
  'ramByteUsageAverage?': 'number',
  'pvCost?': 'number',
  'networkCost?': 'number',
  'sharedCost?': 'number',
  'externalCost?': 'number',
  'totalCost?': 'number',
  'minutes?': 'number',
  'window?': WindowSchema,
  'properties?': type({ '[string]': 'string' }),
})

export type Allocation = typeof AllocationSchema.infer

export const AllocationResponseSchema = type({
  'code?': 'number.integer',
  'status?': 'string',
  'data?': type(type({ '[string]': AllocationSchema })).array(),
})

export type AllocationResponse = typeof AllocationResponseSchema.infer

export const AssetSchema = type({
  'type?': 'string',
  'totalCost?': 'number',
  'cpuCost?': 'number',
  'ramCost?': 'number',
  'providerID?': 'string',
  'window?': WindowSchema,
})

export type Asset = typeof AssetSchema.infer

export const AssetsResponseSchema = type({
  'code?': 'number.integer',
  'status?': 'string',
  'data?': type({ '[string]': AssetSchema }),
})

export type AssetsResponse = typeof AssetsResponseSchema.infer

export const CloudCostItemSchema = type({ 'netCost?': type({ 'cost?': 'number' }) })

export type CloudCostItem = typeof CloudCostItemSchema.infer

export const CloudCostSetSchema = type({ 'cloudCosts?': type({ '[string]': CloudCostItemSchema }) })

export type CloudCostSet = typeof CloudCostSetSchema.infer

export const CloudCostResponseSchema = type({
  'code?': 'number.integer',
  'status?': 'string',
  'data?': type({ 'sets?': type(CloudCostSetSchema).array() }),
})

export type CloudCostResponse = typeof CloudCostResponseSchema.infer

export const InferenceCostPropertiesSchema = type({
  'modelName?': type('string').describe('Name of the AI model (e.g. `Qwen/Qwen3-32B`).'),
  'modelVersion?': type('string').describe('Version of the model. Omitted when not available.'),
  'namespace?': type('string').describe('Kubernetes namespace where the model is deployed.'),
  'cluster?': type('string').describe('Cluster identifier. Omitted when not available.'),
  'pod?': type('string').describe('Kubernetes pod name. Omitted when not available.'),
  'controller?': type('string').describe(
    'Kubernetes controller name (e.g. deployment, statefulset). Omitted when not available.',
  ),
  'controllerKind?': type('string').describe(
    'Kubernetes controller kind (e.g. Deployment, StatefulSet). Omitted when not available.',
  ),
  'container?': type('string').describe(
    'Container name within the pod. Omitted when not available.',
  ),
  'workloadType?': type('string').describe(
    "Type of workload generating these costs. Currently always 'inference'. Future values may include 'training', 'fine-tuning', etc.",
  ),
})

export type InferenceCostProperties = typeof InferenceCostPropertiesSchema.infer

export const InferenceCostResponseSchema = type({
  'properties?': InferenceCostPropertiesSchema,
  'window?': WindowSchema,
  'costBasis?': type("'allocation' | 'usage'").describe(
    'The cost basis used for this response. `allocation`: max(request,usage) × price + idle + shared infra; reconciles to the bill. `usage`: actual consumption only; idle and shared infra costs excluded; does not reconcile to the bill.',
  ),
  'totalCost?': type('number').describe(
    'Total infrastructure cost for the window under the chosen cost basis, in USD.',
  ),
  'promptTokens?': type('number').describe('Total prompt (input) tokens processed in the window.'),
  'generationTokens?': type('number').describe(
    'Total generation (output) tokens produced in the window.',
  ),
  'totalTokens?': type('number').describe('Total tokens delivered (prompt + generation).'),
  'costPerMillionTokens?': type('number').describe(
    'Blended infrastructure cost per 1M delivered tokens (input + output combined), in USD.',
  ),
  'inputCost?': type('number').describe(
    'Portion of totalCost attributed to input (prompt) processing, in USD.',
  ),
  'outputCost?': type('number').describe(
    'Portion of totalCost attributed to output (generation) processing, in USD.',
  ),
  'inputCostPerMillionTokens?': type('number').describe(
    'Infrastructure cost per 1M delivered input (prompt) tokens, in USD. Uses promptTokens as the denominator so the rate is meaningful regardless of KV cache hit rate. See cacheSavingsFraction for cache utilization.',
  ),
  'outputCostPerMillionTokens?': type('number').describe(
    'Infrastructure cost per 1M output (generation) tokens, in USD.',
  ),
  'cacheSavingsFraction?': type('number').describe(
    'Fraction of prompt tokens served from the KV cache (range 0–1). Sourced from vllm:prefix_cache_hits_total, which reports cached tokens directly. Zero when prefix caching is disabled (see allocationMethod), when no cache hits occurred in the window, or when the metric is unavailable.',
  ),
  'allocationMethod?': type("'compute_time' | 'prefix_caching_off' | 'multiplier'").describe(
    'Method used to split costs between input and output tokens. `compute_time`: split proportionally by vLLM prefill/decode time; KV cache savings are reflected in cacheSavingsFraction. `prefix_caching_off`: same time-based split but prefix caching is explicitly disabled on the vLLM instance — cacheSavingsFraction will be zero by configuration. `multiplier`: fixed output/input ratio (fallback when timing metrics are unavailable).',
  ),
}).describe('Inference cost data for a single model/namespace combination within a time window.')

export type InferenceCostResponse = typeof InferenceCostResponseSchema.infer

export const InferenceCostSetSchema = type({
  'inferenceCosts?': type({ '[string]': InferenceCostResponseSchema }),
  'window?': WindowSchema,
}).describe(
  'A collection of InferenceCostResponse entries for a single time window, keyed by aggregation key (e.g. `modelName:namespace`).',
)

export type InferenceCostSet = typeof InferenceCostSetSchema.infer

export const InferenceCostSetResponseSchema = type({
  'code?': 'number.integer',
  'status?': 'string',
  'data?': InferenceCostSetSchema,
}).describe('Response envelope for /inferenceCost/total.')

export type InferenceCostSetResponse = typeof InferenceCostSetResponseSchema.infer

export const InferenceCostSetRangeResponseSchema = type({
  'code?': 'number.integer',
  'status?': 'string',
  'data?': type({
    'inferenceCostSets?': type(InferenceCostSetSchema)
      .array()
      .describe('One InferenceCostSet per time step.'),
    'window?': WindowSchema,
  }),
}).describe('Response envelope for /inferenceCost/timeseries.')

export type InferenceCostSetRangeResponse = typeof InferenceCostSetRangeResponseSchema.infer

export const getAllocationHandler = defineHandler({
  query: {
    '~standard': type({
      window: 'string',
      'aggregate?': 'string',
      'step?': 'string',
      'accumulate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': AllocationResponseSchema['~standard'] },
})

export const getAssetsHandler = defineHandler({
  query: { '~standard': type({ window: 'string' })['~standard'] },
  response: { '~standard': AssetsResponseSchema['~standard'] },
})

export const getCloudCostHandler = defineHandler({
  query: { '~standard': type({ window: 'string' })['~standard'] },
  response: { '~standard': CloudCostResponseSchema['~standard'] },
})

export const getInferenceCostTotalHandler = defineHandler({
  query: {
    '~standard': type({
      window: 'string',
      'costBasis?': "'allocation' | 'usage'",
      'aggregate?': 'string',
      'accumulate?': "'hour' | 'day' | 'week' | 'month'",
      'filter?': 'string',
    })['~standard'],
  },
  response: { '~standard': InferenceCostSetResponseSchema['~standard'] },
})

export const getInferenceCostTimeseriesHandler = defineHandler({
  query: {
    '~standard': type({
      window: 'string',
      accumulate: "'hour' | 'day' | 'week' | 'month'",
      'costBasis?': "'allocation' | 'usage'",
      'aggregate?': 'string',
      'filter?': 'string',
    })['~standard'],
  },
  response: { '~standard': InferenceCostSetRangeResponseSchema['~standard'] },
})
