import { Type, type Static } from 'typebox'

export const WindowSchema = Type.Object(
  {
    start: Type.Optional(Type.String({ format: 'date-time' })),
    end: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Window' },
)

export type Window = Static<typeof WindowSchema>

export const AllocationSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    cpuCost: Type.Optional(Type.Number()),
    cpuCoreUsageAverage: Type.Optional(Type.Number()),
    ramCost: Type.Optional(Type.Number()),
    ramByteUsageAverage: Type.Optional(Type.Number()),
    pvCost: Type.Optional(Type.Number()),
    networkCost: Type.Optional(Type.Number()),
    sharedCost: Type.Optional(Type.Number()),
    externalCost: Type.Optional(Type.Number()),
    totalCost: Type.Optional(Type.Number()),
    minutes: Type.Optional(Type.Number()),
    window: Type.Optional(WindowSchema),
    properties: Type.Optional(Type.Record(Type.String(), Type.String())),
  },
  { ref: 'Allocation' },
)

export type Allocation = Static<typeof AllocationSchema>

export const AllocationResponseSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.String()),
    data: Type.Optional(Type.Array(Type.Record(Type.String(), AllocationSchema))),
  },
  { ref: 'AllocationResponse' },
)

export type AllocationResponse = Static<typeof AllocationResponseSchema>

export const AssetSchema = Type.Object(
  {
    type: Type.Optional(Type.String()),
    totalCost: Type.Optional(Type.Number()),
    cpuCost: Type.Optional(Type.Number()),
    ramCost: Type.Optional(Type.Number()),
    providerID: Type.Optional(Type.String()),
    window: Type.Optional(WindowSchema),
  },
  { ref: 'Asset' },
)

export type Asset = Static<typeof AssetSchema>

export const AssetsResponseSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.String()),
    data: Type.Optional(Type.Record(Type.String(), AssetSchema)),
  },
  { ref: 'AssetsResponse' },
)

export type AssetsResponse = Static<typeof AssetsResponseSchema>

export const CloudCostItemSchema = Type.Object(
  { netCost: Type.Optional(Type.Object({ cost: Type.Optional(Type.Number()) })) },
  { ref: 'CloudCostItem' },
)

export type CloudCostItem = Static<typeof CloudCostItemSchema>

export const CloudCostSetSchema = Type.Object(
  { cloudCosts: Type.Optional(Type.Record(Type.String(), CloudCostItemSchema)) },
  { ref: 'CloudCostSet' },
)

export type CloudCostSet = Static<typeof CloudCostSetSchema>

export const CloudCostResponseSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.String()),
    data: Type.Optional(Type.Object({ sets: Type.Optional(Type.Array(CloudCostSetSchema)) })),
  },
  { ref: 'CloudCostResponse' },
)

export type CloudCostResponse = Static<typeof CloudCostResponseSchema>

export const InferenceCostPropertiesSchema = Type.Object(
  {
    modelName: Type.Optional(
      Type.String({ description: 'Name of the AI model (e.g. `Qwen/Qwen3-32B`).' }),
    ),
    modelVersion: Type.Optional(
      Type.String({ description: 'Version of the model. Omitted when not available.' }),
    ),
    namespace: Type.Optional(
      Type.String({ description: 'Kubernetes namespace where the model is deployed.' }),
    ),
    cluster: Type.Optional(
      Type.String({ description: 'Cluster identifier. Omitted when not available.' }),
    ),
    pod: Type.Optional(
      Type.String({ description: 'Kubernetes pod name. Omitted when not available.' }),
    ),
    controller: Type.Optional(
      Type.String({
        description:
          'Kubernetes controller name (e.g. deployment, statefulset). Omitted when not available.',
      }),
    ),
    controllerKind: Type.Optional(
      Type.String({
        description:
          'Kubernetes controller kind (e.g. Deployment, StatefulSet). Omitted when not available.',
      }),
    ),
    container: Type.Optional(
      Type.String({ description: 'Container name within the pod. Omitted when not available.' }),
    ),
    workloadType: Type.Optional(
      Type.String({
        description:
          "Type of workload generating these costs. Currently always 'inference'. Future values may include 'training', 'fine-tuning', etc.",
        examples: ['inference'],
      }),
    ),
  },
  { ref: 'InferenceCostProperties' },
)

export type InferenceCostProperties = Static<typeof InferenceCostPropertiesSchema>

export const InferenceCostResponseSchema = Type.Object(
  {
    properties: Type.Optional(InferenceCostPropertiesSchema),
    window: Type.Optional(WindowSchema),
    costBasis: Type.Optional(
      Type.Union([Type.Literal('allocation'), Type.Literal('usage')], {
        description:
          'The cost basis used for this response. `allocation`: max(request,usage) × price + idle + shared infra; reconciles to the bill. `usage`: actual consumption only; idle and shared infra costs excluded; does not reconcile to the bill.',
      }),
    ),
    totalCost: Type.Optional(
      Type.Number({
        description:
          'Total infrastructure cost for the window under the chosen cost basis, in USD.',
      }),
    ),
    promptTokens: Type.Optional(
      Type.Number({ description: 'Total prompt (input) tokens processed in the window.' }),
    ),
    generationTokens: Type.Optional(
      Type.Number({ description: 'Total generation (output) tokens produced in the window.' }),
    ),
    totalTokens: Type.Optional(
      Type.Number({ description: 'Total tokens delivered (prompt + generation).' }),
    ),
    costPerMillionTokens: Type.Optional(
      Type.Number({
        description:
          'Blended infrastructure cost per 1M delivered tokens (input + output combined), in USD.',
      }),
    ),
    inputCost: Type.Optional(
      Type.Number({
        description: 'Portion of totalCost attributed to input (prompt) processing, in USD.',
      }),
    ),
    outputCost: Type.Optional(
      Type.Number({
        description: 'Portion of totalCost attributed to output (generation) processing, in USD.',
      }),
    ),
    inputCostPerMillionTokens: Type.Optional(
      Type.Number({
        description:
          'Infrastructure cost per 1M delivered input (prompt) tokens, in USD. Uses promptTokens as the denominator so the rate is meaningful regardless of KV cache hit rate. See cacheSavingsFraction for cache utilization.',
      }),
    ),
    outputCostPerMillionTokens: Type.Optional(
      Type.Number({
        description: 'Infrastructure cost per 1M output (generation) tokens, in USD.',
      }),
    ),
    cacheSavingsFraction: Type.Optional(
      Type.Number({
        description:
          'Fraction of prompt tokens served from the KV cache (range 0–1). Sourced from vllm:prefix_cache_hits_total, which reports cached tokens directly. Zero when prefix caching is disabled (see allocationMethod), when no cache hits occurred in the window, or when the metric is unavailable.',
      }),
    ),
    allocationMethod: Type.Optional(
      Type.Union(
        [
          Type.Literal('compute_time'),
          Type.Literal('prefix_caching_off'),
          Type.Literal('multiplier'),
        ],
        {
          description:
            'Method used to split costs between input and output tokens. `compute_time`: split proportionally by vLLM prefill/decode time; KV cache savings are reflected in cacheSavingsFraction. `prefix_caching_off`: same time-based split but prefix caching is explicitly disabled on the vLLM instance — cacheSavingsFraction will be zero by configuration. `multiplier`: fixed output/input ratio (fallback when timing metrics are unavailable).',
        },
      ),
    ),
  },
  {
    ref: 'InferenceCostResponse',
    description:
      'Inference cost data for a single model/namespace combination within a time window.',
  },
)

export type InferenceCostResponse = Static<typeof InferenceCostResponseSchema>

export const InferenceCostSetSchema = Type.Object(
  {
    inferenceCosts: Type.Optional(Type.Record(Type.String(), InferenceCostResponseSchema)),
    window: Type.Optional(WindowSchema),
  },
  {
    ref: 'InferenceCostSet',
    description:
      'A collection of InferenceCostResponse entries for a single time window, keyed by aggregation key (e.g. `modelName:namespace`).',
  },
)

export type InferenceCostSet = Static<typeof InferenceCostSetSchema>

export const InferenceCostSetResponseSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.String()),
    data: Type.Optional(InferenceCostSetSchema),
  },
  { ref: 'InferenceCostSetResponse', description: 'Response envelope for /inferenceCost/total.' },
)

export type InferenceCostSetResponse = Static<typeof InferenceCostSetResponseSchema>

export const InferenceCostSetRangeResponseSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.String()),
    data: Type.Optional(
      Type.Object({
        inferenceCostSets: Type.Optional(
          Type.Array(InferenceCostSetSchema, {
            description: 'One InferenceCostSet per time step.',
          }),
        ),
        window: Type.Optional(WindowSchema),
      }),
    ),
  },
  {
    ref: 'InferenceCostSetRangeResponse',
    description: 'Response envelope for /inferenceCost/timeseries.',
  },
)

export type InferenceCostSetRangeResponse = Static<typeof InferenceCostSetRangeResponseSchema>
