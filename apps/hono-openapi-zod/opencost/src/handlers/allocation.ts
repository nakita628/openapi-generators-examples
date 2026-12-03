import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AllocationResponseSchema } from '../components'

export const allocationHandler = new Hono().get(
  '/allocation',
  describeRoute({
    summary: 'query for costs and resources allocated to Kubernetes workloads',
    description:
      "The standard OpenCost API query for costs and resources allocated to Kubernetes workloads.  Note that 'data' is an array of sets (one per 'step').\n",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AllocationResponseSchema) } },
      },
      '400': {
        description:
          'Bad request — missing or invalid parameters (e.g. `window`, `step`, `accumulateBy`)',
      },
      '500': { description: 'Internal server error — the allocation query failed' },
    },
  }),
  validator(
    'query',
    z.object({
      window: z.string(),
      aggregate: z.string().exactOptional(),
      step: z.string().exactOptional(),
      accumulate: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
