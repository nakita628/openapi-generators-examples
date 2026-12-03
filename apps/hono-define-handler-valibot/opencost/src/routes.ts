import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const WindowSchema = v.partial(
  v.object({
    start: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    end: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type Window = v.InferOutput<typeof WindowSchema>

export const AllocationSchema = v.partial(
  v.object({
    name: v.string(),
    cpuCost: v.number(),
    cpuCoreUsageAverage: v.number(),
    ramCost: v.number(),
    ramByteUsageAverage: v.number(),
    pvCost: v.number(),
    networkCost: v.number(),
    sharedCost: v.number(),
    externalCost: v.number(),
    totalCost: v.number(),
    minutes: v.number(),
    window: WindowSchema,
    properties: v.record(v.string(), v.string()),
  }),
)

export type Allocation = v.InferOutput<typeof AllocationSchema>

export const AllocationResponseSchema = v.partial(
  v.object({
    code: v.pipe(v.number(), v.integer()),
    status: v.string(),
    data: v.array(v.record(v.string(), AllocationSchema)),
  }),
)

export type AllocationResponse = v.InferOutput<typeof AllocationResponseSchema>

export const AssetSchema = v.partial(
  v.object({
    type: v.string(),
    totalCost: v.number(),
    cpuCost: v.number(),
    ramCost: v.number(),
    providerID: v.string(),
    window: WindowSchema,
  }),
)

export type Asset = v.InferOutput<typeof AssetSchema>

export const AssetsResponseSchema = v.partial(
  v.object({
    code: v.pipe(v.number(), v.integer()),
    status: v.string(),
    data: v.record(v.string(), AssetSchema),
  }),
)

export type AssetsResponse = v.InferOutput<typeof AssetsResponseSchema>

export const CloudCostItemSchema = v.partial(
  v.object({ netCost: v.partial(v.object({ cost: v.number() })) }),
)

export type CloudCostItem = v.InferOutput<typeof CloudCostItemSchema>

export const CloudCostSetSchema = v.partial(
  v.object({ cloudCosts: v.record(v.string(), CloudCostItemSchema) }),
)

export type CloudCostSet = v.InferOutput<typeof CloudCostSetSchema>

export const CloudCostResponseSchema = v.partial(
  v.object({
    code: v.pipe(v.number(), v.integer()),
    status: v.string(),
    data: v.partial(v.object({ sets: v.array(CloudCostSetSchema) })),
  }),
)

export type CloudCostResponse = v.InferOutput<typeof CloudCostResponseSchema>

export const InferenceCostPropertiesSchema = v.partial(
  v.object({
    modelName: v.pipe(v.string(), v.description('Name of the AI model (e.g. `Qwen/Qwen3-32B`).')),
    modelVersion: v.pipe(
      v.string(),
      v.description('Version of the model. Omitted when not available.'),
    ),
    namespace: v.pipe(
      v.string(),
      v.description('Kubernetes namespace where the model is deployed.'),
    ),
    cluster: v.pipe(v.string(), v.description('Cluster identifier. Omitted when not available.')),
    pod: v.pipe(v.string(), v.description('Kubernetes pod name. Omitted when not available.')),
    controller: v.pipe(
      v.string(),
      v.description(
        'Kubernetes controller name (e.g. deployment, statefulset). Omitted when not available.',
      ),
    ),
    controllerKind: v.pipe(
      v.string(),
      v.description(
        'Kubernetes controller kind (e.g. Deployment, StatefulSet). Omitted when not available.',
      ),
    ),
    container: v.pipe(
      v.string(),
      v.description('Container name within the pod. Omitted when not available.'),
    ),
    workloadType: v.pipe(
      v.string(),
      v.description(
        "Type of workload generating these costs. Currently always 'inference'. Future values may include 'training', 'fine-tuning', etc.",
      ),
      v.metadata({ examples: ['inference'] }),
    ),
  }),
)

export type InferenceCostProperties = v.InferOutput<typeof InferenceCostPropertiesSchema>

export const InferenceCostResponseSchema = v.pipe(
  v.partial(
    v.object({
      properties: InferenceCostPropertiesSchema,
      window: WindowSchema,
      costBasis: v.pipe(
        v.picklist(['allocation', 'usage']),
        v.description(
          'The cost basis used for this response. `allocation`: max(request,usage) × price + idle + shared infra; reconciles to the bill. `usage`: actual consumption only; idle and shared infra costs excluded; does not reconcile to the bill.',
        ),
      ),
      totalCost: v.pipe(
        v.number(),
        v.description(
          'Total infrastructure cost for the window under the chosen cost basis, in USD.',
        ),
      ),
      promptTokens: v.pipe(
        v.number(),
        v.description('Total prompt (input) tokens processed in the window.'),
      ),
      generationTokens: v.pipe(
        v.number(),
        v.description('Total generation (output) tokens produced in the window.'),
      ),
      totalTokens: v.pipe(
        v.number(),
        v.description('Total tokens delivered (prompt + generation).'),
      ),
      costPerMillionTokens: v.pipe(
        v.number(),
        v.description(
          'Blended infrastructure cost per 1M delivered tokens (input + output combined), in USD.',
        ),
      ),
      inputCost: v.pipe(
        v.number(),
        v.description('Portion of totalCost attributed to input (prompt) processing, in USD.'),
      ),
      outputCost: v.pipe(
        v.number(),
        v.description('Portion of totalCost attributed to output (generation) processing, in USD.'),
      ),
      inputCostPerMillionTokens: v.pipe(
        v.number(),
        v.description(
          'Infrastructure cost per 1M delivered input (prompt) tokens, in USD. Uses promptTokens as the denominator so the rate is meaningful regardless of KV cache hit rate. See cacheSavingsFraction for cache utilization.',
        ),
      ),
      outputCostPerMillionTokens: v.pipe(
        v.number(),
        v.description('Infrastructure cost per 1M output (generation) tokens, in USD.'),
      ),
      cacheSavingsFraction: v.pipe(
        v.number(),
        v.description(
          'Fraction of prompt tokens served from the KV cache (range 0–1). Sourced from vllm:prefix_cache_hits_total, which reports cached tokens directly. Zero when prefix caching is disabled (see allocationMethod), when no cache hits occurred in the window, or when the metric is unavailable.',
        ),
      ),
      allocationMethod: v.pipe(
        v.picklist(['compute_time', 'prefix_caching_off', 'multiplier']),
        v.description(
          'Method used to split costs between input and output tokens. `compute_time`: split proportionally by vLLM prefill/decode time; KV cache savings are reflected in cacheSavingsFraction. `prefix_caching_off`: same time-based split but prefix caching is explicitly disabled on the vLLM instance — cacheSavingsFraction will be zero by configuration. `multiplier`: fixed output/input ratio (fallback when timing metrics are unavailable).',
        ),
      ),
    }),
  ),
  v.description(
    'Inference cost data for a single model/namespace combination within a time window.',
  ),
)

export type InferenceCostResponse = v.InferOutput<typeof InferenceCostResponseSchema>

export const InferenceCostSetSchema = v.pipe(
  v.partial(
    v.object({
      inferenceCosts: v.record(v.string(), InferenceCostResponseSchema),
      window: WindowSchema,
    }),
  ),
  v.description(
    'A collection of InferenceCostResponse entries for a single time window, keyed by aggregation key (e.g. `modelName:namespace`).',
  ),
)

export type InferenceCostSet = v.InferOutput<typeof InferenceCostSetSchema>

export const InferenceCostSetResponseSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.number(), v.integer()),
      status: v.string(),
      data: InferenceCostSetSchema,
    }),
  ),
  v.description('Response envelope for /inferenceCost/total.'),
)

export type InferenceCostSetResponse = v.InferOutput<typeof InferenceCostSetResponseSchema>

export const InferenceCostSetRangeResponseSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.number(), v.integer()),
      status: v.string(),
      data: v.partial(
        v.object({
          inferenceCostSets: v.pipe(
            v.array(InferenceCostSetSchema),
            v.description('One InferenceCostSet per time step.'),
          ),
          window: WindowSchema,
        }),
      ),
    }),
  ),
  v.description('Response envelope for /inferenceCost/timeseries.'),
)

export type InferenceCostSetRangeResponse = v.InferOutput<
  typeof InferenceCostSetRangeResponseSchema
>

export const getAllocationHandler = defineHandler({
  query: v.object({
    window: v.string(),
    aggregate: v.optional(v.string()),
    step: v.optional(v.string()),
    accumulate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: AllocationResponseSchema,
})

export const getAssetsHandler = defineHandler({
  query: v.object({ window: v.string() }),
  response: AssetsResponseSchema,
})

export const getCloudCostHandler = defineHandler({
  query: v.object({ window: v.string() }),
  response: CloudCostResponseSchema,
})

export const getInferenceCostTotalHandler = defineHandler({
  query: v.object({
    window: v.string(),
    costBasis: v.optional(v.picklist(['allocation', 'usage']), 'allocation'),
    aggregate: v.optional(v.string()),
    accumulate: v.optional(v.picklist(['hour', 'day', 'week', 'month'])),
    filter: v.optional(v.string()),
  }),
  response: InferenceCostSetResponseSchema,
})

export const getInferenceCostTimeseriesHandler = defineHandler({
  query: v.object({
    window: v.string(),
    accumulate: v.picklist(['hour', 'day', 'week', 'month']),
    costBasis: v.optional(v.picklist(['allocation', 'usage']), 'allocation'),
    aggregate: v.optional(v.string()),
    filter: v.optional(v.string()),
  }),
  response: InferenceCostSetRangeResponseSchema,
})
