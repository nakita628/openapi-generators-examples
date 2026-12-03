import { t } from 'elysia'

export const WindowSchema = t.Object({ start: t.Optional(t.Date()), end: t.Optional(t.Date()) })

export const AllocationSchema = t.Object({
  name: t.Optional(t.String()),
  cpuCost: t.Optional(t.Number()),
  cpuCoreUsageAverage: t.Optional(t.Number()),
  ramCost: t.Optional(t.Number()),
  ramByteUsageAverage: t.Optional(t.Number()),
  pvCost: t.Optional(t.Number()),
  networkCost: t.Optional(t.Number()),
  sharedCost: t.Optional(t.Number()),
  externalCost: t.Optional(t.Number()),
  totalCost: t.Optional(t.Number()),
  minutes: t.Optional(t.Number()),
  window: t.Optional(WindowSchema),
  properties: t.Optional(t.Record(t.String(), t.String())),
})

export const AllocationResponseSchema = t.Object({
  code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  status: t.Optional(t.String()),
  data: t.Optional(t.Array(t.Record(t.String(), AllocationSchema))),
})

export const AssetSchema = t.Object({
  type: t.Optional(t.String()),
  totalCost: t.Optional(t.Number()),
  cpuCost: t.Optional(t.Number()),
  ramCost: t.Optional(t.Number()),
  providerID: t.Optional(t.String()),
  window: t.Optional(WindowSchema),
})

export const AssetsResponseSchema = t.Object({
  code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  status: t.Optional(t.String()),
  data: t.Optional(t.Record(t.String(), AssetSchema)),
})

export const CloudCostItemSchema = t.Object({
  netCost: t.Optional(t.Object({ cost: t.Optional(t.Number()) })),
})

export const CloudCostSetSchema = t.Object({
  cloudCosts: t.Optional(t.Record(t.String(), CloudCostItemSchema)),
})

export const CloudCostResponseSchema = t.Object({
  code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  status: t.Optional(t.String()),
  data: t.Optional(t.Object({ sets: t.Optional(t.Array(CloudCostSetSchema)) })),
})

export const InferenceCostPropertiesSchema = t.Object({
  modelName: t.Optional(t.String({ description: 'Name of the AI model (e.g. `Qwen/Qwen3-32B`).' })),
  modelVersion: t.Optional(
    t.String({ description: 'Version of the model. Omitted when not available.' }),
  ),
  namespace: t.Optional(
    t.String({ description: 'Kubernetes namespace where the model is deployed.' }),
  ),
  cluster: t.Optional(t.String({ description: 'Cluster identifier. Omitted when not available.' })),
  pod: t.Optional(t.String({ description: 'Kubernetes pod name. Omitted when not available.' })),
  controller: t.Optional(
    t.String({
      description:
        'Kubernetes controller name (e.g. deployment, statefulset). Omitted when not available.',
    }),
  ),
  controllerKind: t.Optional(
    t.String({
      description:
        'Kubernetes controller kind (e.g. Deployment, StatefulSet). Omitted when not available.',
    }),
  ),
  container: t.Optional(
    t.String({ description: 'Container name within the pod. Omitted when not available.' }),
  ),
  workloadType: t.Optional(
    t.String({
      example: 'inference',
      description:
        "Type of workload generating these costs. Currently always 'inference'. Future values may include 'training', 'fine-tuning', etc.",
    }),
  ),
})

export const InferenceCostResponseSchema = t.Object(
  {
    properties: t.Optional(InferenceCostPropertiesSchema),
    window: t.Optional(WindowSchema),
    costBasis: t.Optional(
      t.UnionEnum(['allocation', 'usage'], {
        description:
          'The cost basis used for this response. `allocation`: max(request,usage) × price + idle + shared infra; reconciles to the bill. `usage`: actual consumption only; idle and shared infra costs excluded; does not reconcile to the bill.',
        default: undefined,
      }),
    ),
    totalCost: t.Optional(
      t.Number({
        description:
          'Total infrastructure cost for the window under the chosen cost basis, in USD.',
      }),
    ),
    promptTokens: t.Optional(
      t.Number({ description: 'Total prompt (input) tokens processed in the window.' }),
    ),
    generationTokens: t.Optional(
      t.Number({ description: 'Total generation (output) tokens produced in the window.' }),
    ),
    totalTokens: t.Optional(
      t.Number({ description: 'Total tokens delivered (prompt + generation).' }),
    ),
    costPerMillionTokens: t.Optional(
      t.Number({
        description:
          'Blended infrastructure cost per 1M delivered tokens (input + output combined), in USD.',
      }),
    ),
    inputCost: t.Optional(
      t.Number({
        description: 'Portion of totalCost attributed to input (prompt) processing, in USD.',
      }),
    ),
    outputCost: t.Optional(
      t.Number({
        description: 'Portion of totalCost attributed to output (generation) processing, in USD.',
      }),
    ),
    inputCostPerMillionTokens: t.Optional(
      t.Number({
        description:
          'Infrastructure cost per 1M delivered input (prompt) tokens, in USD. Uses promptTokens as the denominator so the rate is meaningful regardless of KV cache hit rate. See cacheSavingsFraction for cache utilization.',
      }),
    ),
    outputCostPerMillionTokens: t.Optional(
      t.Number({ description: 'Infrastructure cost per 1M output (generation) tokens, in USD.' }),
    ),
    cacheSavingsFraction: t.Optional(
      t.Number({
        description:
          'Fraction of prompt tokens served from the KV cache (range 0–1). Sourced from vllm:prefix_cache_hits_total, which reports cached tokens directly. Zero when prefix caching is disabled (see allocationMethod), when no cache hits occurred in the window, or when the metric is unavailable.',
      }),
    ),
    allocationMethod: t.Optional(
      t.UnionEnum(['compute_time', 'prefix_caching_off', 'multiplier'], {
        description:
          'Method used to split costs between input and output tokens. `compute_time`: split proportionally by vLLM prefill/decode time; KV cache savings are reflected in cacheSavingsFraction. `prefix_caching_off`: same time-based split but prefix caching is explicitly disabled on the vLLM instance — cacheSavingsFraction will be zero by configuration. `multiplier`: fixed output/input ratio (fallback when timing metrics are unavailable).',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Inference cost data for a single model/namespace combination within a time window.',
  },
)

export const InferenceCostSetSchema = t.Object(
  {
    inferenceCosts: t.Optional(t.Record(t.String(), InferenceCostResponseSchema)),
    window: t.Optional(WindowSchema),
  },
  {
    description:
      'A collection of InferenceCostResponse entries for a single time window, keyed by aggregation key (e.g. `modelName:namespace`).',
  },
)

export const InferenceCostSetResponseSchema = t.Object(
  {
    code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    status: t.Optional(t.String()),
    data: t.Optional(InferenceCostSetSchema),
  },
  { description: 'Response envelope for /inferenceCost/total.' },
)

export const InferenceCostSetRangeResponseSchema = t.Object(
  {
    code: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    status: t.Optional(t.String()),
    data: t.Optional(
      t.Object({
        inferenceCostSets: t.Optional(
          t.Array(InferenceCostSetSchema, { description: 'One InferenceCostSet per time step.' }),
        ),
        window: t.Optional(WindowSchema),
      }),
    ),
  },
  { description: 'Response envelope for /inferenceCost/timeseries.' },
)
