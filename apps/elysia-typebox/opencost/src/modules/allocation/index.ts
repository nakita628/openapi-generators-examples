import { Elysia, t } from 'elysia'
import { AllocationSchema, AllocationResponseSchema, WindowSchema } from '../../components/schemas'
import { AllocationModel } from './model'

export const allocation = new Elysia()
  .model({
    Allocation: AllocationSchema,
    AllocationResponse: AllocationResponseSchema,
    Window: WindowSchema,
  })
  .get('/allocation', ({ query }) => { throw new Error('Not implemented') }, {
    query: AllocationModel.getAllocationQuery,
    response: { 200: 'AllocationResponse', 400: t.Void(), 500: t.Void() },
    detail: {
      tags: [],
      summary: 'query for costs and resources allocated to Kubernetes workloads',
      description:
        "The standard OpenCost API query for costs and resources allocated to Kubernetes workloads.  Note that 'data' is an array of sets (one per 'step').\n",
      operationId: 'getAllocation',
    },
  })
