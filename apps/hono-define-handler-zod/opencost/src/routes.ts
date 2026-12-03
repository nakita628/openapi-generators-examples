import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const WindowSchema = z.object({
  start: z.iso.datetime({ offset: true }).exactOptional(),
  end: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Window = z.infer<typeof WindowSchema>

export const AllocationSchema = z.object({
  name: z.string().exactOptional(),
  cpuCost: z.number().exactOptional(),
  cpuCoreUsageAverage: z.number().exactOptional(),
  ramCost: z.number().exactOptional(),
  ramByteUsageAverage: z.number().exactOptional(),
  pvCost: z.number().exactOptional(),
  networkCost: z.number().exactOptional(),
  sharedCost: z.number().exactOptional(),
  externalCost: z.number().exactOptional(),
  totalCost: z.number().exactOptional(),
  minutes: z.number().exactOptional(),
  window: WindowSchema.exactOptional(),
  properties: z.record(z.string(), z.string()).exactOptional(),
})

export type Allocation = z.infer<typeof AllocationSchema>

export const AllocationResponseSchema = z.object({
  code: z.int().exactOptional(),
  status: z.string().exactOptional(),
  data: z.array(z.record(z.string(), AllocationSchema)).exactOptional(),
})

export type AllocationResponse = z.infer<typeof AllocationResponseSchema>

export const AssetSchema = z.object({
  type: z.string().exactOptional(),
  totalCost: z.number().exactOptional(),
  cpuCost: z.number().exactOptional(),
  ramCost: z.number().exactOptional(),
  providerID: z.string().exactOptional(),
  window: WindowSchema.exactOptional(),
})

export type Asset = z.infer<typeof AssetSchema>

export const AssetsResponseSchema = z.object({
  code: z.int().exactOptional(),
  status: z.string().exactOptional(),
  data: z.record(z.string(), AssetSchema).exactOptional(),
})

export type AssetsResponse = z.infer<typeof AssetsResponseSchema>

export const CloudCostItemSchema = z.object({
  netCost: z.object({ cost: z.number().exactOptional() }).exactOptional(),
})

export type CloudCostItem = z.infer<typeof CloudCostItemSchema>

export const CloudCostSetSchema = z.object({
  cloudCosts: z.record(z.string(), CloudCostItemSchema).exactOptional(),
})

export type CloudCostSet = z.infer<typeof CloudCostSetSchema>

export const CloudCostResponseSchema = z.object({
  code: z.int().exactOptional(),
  status: z.string().exactOptional(),
  data: z.object({ sets: z.array(CloudCostSetSchema).exactOptional() }).exactOptional(),
})

export type CloudCostResponse = z.infer<typeof CloudCostResponseSchema>

export const InferenceCostPropertiesSchema = z.object({
  modelName: z
    .string()
    .meta({ description: 'Name of the AI model (e.g. `Qwen/Qwen3-32B`).' })
    .exactOptional(),
  modelVersion: z
    .string()
    .meta({ description: 'Version of the model. Omitted when not available.' })
    .exactOptional(),
  namespace: z
    .string()
    .meta({ description: 'Kubernetes namespace where the model is deployed.' })
    .exactOptional(),
  cluster: z
    .string()
    .meta({ description: 'Cluster identifier. Omitted when not available.' })
    .exactOptional(),
  pod: z
    .string()
    .meta({ description: 'Kubernetes pod name. Omitted when not available.' })
    .exactOptional(),
  controller: z
    .string()
    .meta({
      description:
        'Kubernetes controller name (e.g. deployment, statefulset). Omitted when not available.',
    })
    .exactOptional(),
  controllerKind: z
    .string()
    .meta({
      description:
        'Kubernetes controller kind (e.g. Deployment, StatefulSet). Omitted when not available.',
    })
    .exactOptional(),
  container: z
    .string()
    .meta({ description: 'Container name within the pod. Omitted when not available.' })
    .exactOptional(),
  workloadType: z
    .string()
    .meta({
      description:
        "Type of workload generating these costs. Currently always 'inference'. Future values may include 'training', 'fine-tuning', etc.",
      examples: ['inference'],
    })
    .exactOptional(),
})

export type InferenceCostProperties = z.infer<typeof InferenceCostPropertiesSchema>

export const InferenceCostResponseSchema = z
  .object({
    properties: InferenceCostPropertiesSchema.exactOptional(),
    window: WindowSchema.exactOptional(),
    costBasis: z
      .enum(['allocation', 'usage'])
      .meta({
        description:
          'The cost basis used for this response. `allocation`: max(request,usage) × price + idle + shared infra; reconciles to the bill. `usage`: actual consumption only; idle and shared infra costs excluded; does not reconcile to the bill.',
      })
      .exactOptional(),
    totalCost: z
      .number()
      .meta({
        description:
          'Total infrastructure cost for the window under the chosen cost basis, in USD.',
      })
      .exactOptional(),
    promptTokens: z
      .number()
      .meta({ description: 'Total prompt (input) tokens processed in the window.' })
      .exactOptional(),
    generationTokens: z
      .number()
      .meta({ description: 'Total generation (output) tokens produced in the window.' })
      .exactOptional(),
    totalTokens: z
      .number()
      .meta({ description: 'Total tokens delivered (prompt + generation).' })
      .exactOptional(),
    costPerMillionTokens: z
      .number()
      .meta({
        description:
          'Blended infrastructure cost per 1M delivered tokens (input + output combined), in USD.',
      })
      .exactOptional(),
    inputCost: z
      .number()
      .meta({
        description: 'Portion of totalCost attributed to input (prompt) processing, in USD.',
      })
      .exactOptional(),
    outputCost: z
      .number()
      .meta({
        description: 'Portion of totalCost attributed to output (generation) processing, in USD.',
      })
      .exactOptional(),
    inputCostPerMillionTokens: z
      .number()
      .meta({
        description:
          'Infrastructure cost per 1M delivered input (prompt) tokens, in USD. Uses promptTokens as the denominator so the rate is meaningful regardless of KV cache hit rate. See cacheSavingsFraction for cache utilization.',
      })
      .exactOptional(),
    outputCostPerMillionTokens: z
      .number()
      .meta({ description: 'Infrastructure cost per 1M output (generation) tokens, in USD.' })
      .exactOptional(),
    cacheSavingsFraction: z
      .number()
      .meta({
        description:
          'Fraction of prompt tokens served from the KV cache (range 0–1). Sourced from vllm:prefix_cache_hits_total, which reports cached tokens directly. Zero when prefix caching is disabled (see allocationMethod), when no cache hits occurred in the window, or when the metric is unavailable.',
      })
      .exactOptional(),
    allocationMethod: z
      .enum(['compute_time', 'prefix_caching_off', 'multiplier'])
      .meta({
        description:
          'Method used to split costs between input and output tokens. `compute_time`: split proportionally by vLLM prefill/decode time; KV cache savings are reflected in cacheSavingsFraction. `prefix_caching_off`: same time-based split but prefix caching is explicitly disabled on the vLLM instance — cacheSavingsFraction will be zero by configuration. `multiplier`: fixed output/input ratio (fallback when timing metrics are unavailable).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Inference cost data for a single model/namespace combination within a time window.',
  })

export type InferenceCostResponse = z.infer<typeof InferenceCostResponseSchema>

export const InferenceCostSetSchema = z
  .object({
    inferenceCosts: z.record(z.string(), InferenceCostResponseSchema).exactOptional(),
    window: WindowSchema.exactOptional(),
  })
  .meta({
    description:
      'A collection of InferenceCostResponse entries for a single time window, keyed by aggregation key (e.g. `modelName:namespace`).',
  })

export type InferenceCostSet = z.infer<typeof InferenceCostSetSchema>

export const InferenceCostSetResponseSchema = z
  .object({
    code: z.int().exactOptional(),
    status: z.string().exactOptional(),
    data: InferenceCostSetSchema.exactOptional(),
  })
  .meta({ description: 'Response envelope for /inferenceCost/total.' })

export type InferenceCostSetResponse = z.infer<typeof InferenceCostSetResponseSchema>

export const InferenceCostSetRangeResponseSchema = z
  .object({
    code: z.int().exactOptional(),
    status: z.string().exactOptional(),
    data: z
      .object({
        inferenceCostSets: z
          .array(InferenceCostSetSchema)
          .meta({ description: 'One InferenceCostSet per time step.' })
          .exactOptional(),
        window: WindowSchema.exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ description: 'Response envelope for /inferenceCost/timeseries.' })

export type InferenceCostSetRangeResponse = z.infer<typeof InferenceCostSetRangeResponseSchema>

export const getAllocationHandler = defineHandler({
  query: z.object({
    window: z.string(),
    aggregate: z.string().exactOptional(),
    step: z.string().exactOptional(),
    accumulate: z.stringbool().exactOptional(),
  }),
  response: AllocationResponseSchema,
})

export const getAssetsHandler = defineHandler({
  query: z.object({ window: z.string() }),
  response: AssetsResponseSchema,
})

export const getCloudCostHandler = defineHandler({
  query: z.object({ window: z.string() }),
  response: CloudCostResponseSchema,
})

export const getInferenceCostTotalHandler = defineHandler({
  query: z.object({
    window: z.string(),
    costBasis: z.enum(['allocation', 'usage']).default('allocation').exactOptional(),
    aggregate: z.string().exactOptional(),
    accumulate: z.enum(['hour', 'day', 'week', 'month']).exactOptional(),
    filter: z.string().exactOptional(),
  }),
  response: InferenceCostSetResponseSchema,
})

export const getInferenceCostTimeseriesHandler = defineHandler({
  query: z.object({
    window: z.string(),
    accumulate: z.enum(['hour', 'day', 'week', 'month']),
    costBasis: z.enum(['allocation', 'usage']).default('allocation').exactOptional(),
    aggregate: z.string().exactOptional(),
    filter: z.string().exactOptional(),
  }),
  response: InferenceCostSetRangeResponseSchema,
})
