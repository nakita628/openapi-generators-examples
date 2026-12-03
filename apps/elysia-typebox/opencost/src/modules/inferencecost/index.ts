import { Elysia, t } from 'elysia'
import {
  InferenceCostPropertiesSchema,
  InferenceCostResponseSchema,
  InferenceCostSetSchema,
  InferenceCostSetRangeResponseSchema,
  InferenceCostSetResponseSchema,
  WindowSchema,
} from '../../components/schemas'
import { InferencecostModel } from './model'

export const inferencecost = new Elysia()
  .model({
    InferenceCostProperties: InferenceCostPropertiesSchema,
    InferenceCostResponse: InferenceCostResponseSchema,
    InferenceCostSet: InferenceCostSetSchema,
    InferenceCostSetRangeResponse: InferenceCostSetRangeResponseSchema,
    InferenceCostSetResponse: InferenceCostSetResponseSchema,
    Window: WindowSchema,
  })
  .get('/inferenceCost/total', ({ query }) => { throw new Error('Not implemented') }, {
    query: InferencecostModel.getInferenceCostTotalQuery,
    response: { 200: 'InferenceCostSetResponse', 400: t.Void(), 501: t.Void() },
    detail: {
      tags: [],
      summary: 'query for aggregated AI inference costs',
      description:
        'Returns a single aggregated InferenceCostSet covering the full requested window. Costs are broken down per model/namespace with blended and differentiated (input/output) cost-per-million-token rates under the chosen cost basis. Requires `INFERENCE_COST_ENABLED=true`.',
      operationId: 'getInferenceCostTotal',
    },
  })
  .get('/inferenceCost/timeseries', ({ query }) => { throw new Error('Not implemented') }, {
    query: InferencecostModel.getInferenceCostTimeseriesQuery,
    response: { 200: 'InferenceCostSetRangeResponse', 400: t.Void(), 501: t.Void() },
    detail: {
      tags: [],
      summary: 'query for AI inference costs as a time series',
      description:
        'Returns one InferenceCostSet per time step within the requested window. The `accumulate` parameter is required and defines the step size. All other parameters are identical to `/inferenceCost/total`. Requires `INFERENCE_COST_ENABLED=true`.',
      operationId: 'getInferenceCostTimeseries',
    },
  })
