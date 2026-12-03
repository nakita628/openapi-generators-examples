import { Elysia, t } from 'elysia'
import {
  AssistantManagedConflictResponseDTOSchema,
  AssistantManagedVapiAgentsDTOSchema,
  CreateTrafficAllocationDTOSchema,
  CreateTrafficAllocationTargetDTOSchema,
  PaginationMetaSchema,
  TrafficAllocationSchema,
  TrafficAllocationLatestResponseDTOSchema,
  TrafficAllocationPaginatedResponseSchema,
  TrafficAllocationStaleConflictResponseDTOSchema,
  TrafficAllocationTargetSchema,
  TrafficTabCostBreakdownPerMinuteDTOSchema,
  TrafficTabCostPerMinuteDTOSchema,
  TrafficTabDurationSecondsDTOSchema,
  TrafficTabEndedReasonCountDTOSchema,
  TrafficTabLatencyMsDTOSchema,
  TrafficTabLatencyStatsDTOSchema,
  TrafficTabMetricsDTOSchema,
  TrafficTabMetricsWindowDTOSchema,
  TrafficTabStructuredOutputDTOSchema,
  TrafficTabStructuredOutputNumericDTOSchema,
  TrafficTabStructuredOutputValueCountDTOSchema,
  TrafficTabTimeseriesPointDTOSchema,
  TrafficTabVersionMetricsDTOSchema,
} from '../../components/schemas'
import { TrafficAllocationsModel } from './model'

export const trafficAllocations = new Elysia()
  .model({
    AssistantManagedConflictResponseDTO: AssistantManagedConflictResponseDTOSchema,
    AssistantManagedVapiAgentsDTO: AssistantManagedVapiAgentsDTOSchema,
    CreateTrafficAllocationDTO: CreateTrafficAllocationDTOSchema,
    CreateTrafficAllocationTargetDTO: CreateTrafficAllocationTargetDTOSchema,
    PaginationMeta: PaginationMetaSchema,
    TrafficAllocation: TrafficAllocationSchema,
    TrafficAllocationLatestResponseDTO: TrafficAllocationLatestResponseDTOSchema,
    TrafficAllocationPaginatedResponse: TrafficAllocationPaginatedResponseSchema,
    TrafficAllocationStaleConflictResponseDTO: TrafficAllocationStaleConflictResponseDTOSchema,
    TrafficAllocationTarget: TrafficAllocationTargetSchema,
    TrafficTabCostBreakdownPerMinuteDTO: TrafficTabCostBreakdownPerMinuteDTOSchema,
    TrafficTabCostPerMinuteDTO: TrafficTabCostPerMinuteDTOSchema,
    TrafficTabDurationSecondsDTO: TrafficTabDurationSecondsDTOSchema,
    TrafficTabEndedReasonCountDTO: TrafficTabEndedReasonCountDTOSchema,
    TrafficTabLatencyMsDTO: TrafficTabLatencyMsDTOSchema,
    TrafficTabLatencyStatsDTO: TrafficTabLatencyStatsDTOSchema,
    TrafficTabMetricsDTO: TrafficTabMetricsDTOSchema,
    TrafficTabMetricsWindowDTO: TrafficTabMetricsWindowDTOSchema,
    TrafficTabStructuredOutputDTO: TrafficTabStructuredOutputDTOSchema,
    TrafficTabStructuredOutputNumericDTO: TrafficTabStructuredOutputNumericDTOSchema,
    TrafficTabStructuredOutputValueCountDTO: TrafficTabStructuredOutputValueCountDTOSchema,
    TrafficTabTimeseriesPointDTO: TrafficTabTimeseriesPointDTOSchema,
    TrafficTabVersionMetricsDTO: TrafficTabVersionMetricsDTOSchema,
  })
  .get('/traffic-allocations', ({ query }) => { throw new Error('Not implemented') }, {
    query: TrafficAllocationsModel.TrafficAllocationController_findAllPaginatedQuery,
    response: { 200: 'TrafficAllocationPaginatedResponse', 403: t.Void() },
    detail: {
      tags: ['Traffic Allocations'],
      summary: 'List traffic allocations',
      description: "The append-only history of an assistant's allocations, newest first.",
      operationId: 'TrafficAllocationController_findAllPaginated',
      security: [{ bearer: [] }],
    },
  })
  .post('/traffic-allocations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateTrafficAllocationDTO',
    response: {
      201: 'TrafficAllocation',
      400: t.Void(),
      403: t.Void(),
      404: t.Void(),
      409: TrafficAllocationsModel.TrafficAllocationController_createResponse409,
    },
    detail: {
      tags: ['Traffic Allocations'],
      summary: 'Create traffic allocation',
      description:
        "Creates a new traffic allocation for an assistant, replacing the one currently in effect. To start or adjust a split, send targets naming published versions (such as \"v7\") with percentages totaling 100; allocationIntent is inferred as 'explicit'. To stop splitting and send every call to the newest published version, send allocationIntent 'follow-latest' with no targets field; stopping always names its intent, so a dropped targets field can never end a split by accident.",
      operationId: 'TrafficAllocationController_create',
      security: [{ bearer: [] }],
    },
  })
  .get('/traffic-allocations/latest', ({ query }) => { throw new Error('Not implemented') }, {
    query: TrafficAllocationsModel.TrafficAllocationController_latestGetQuery,
    response: { 200: 'TrafficAllocationLatestResponseDTO', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Traffic Allocations'],
      summary: 'Get latest traffic allocation',
      description:
        'The allocation currently in effect for the assistant, with its targets. The response carries no allocation field when traffic splitting has never been configured.',
      operationId: 'TrafficAllocationController_latestGet',
      security: [{ bearer: [] }],
    },
  })
  .get('/traffic-allocations/metrics', ({ query }) => { throw new Error('Not implemented') }, {
    query: TrafficAllocationsModel.TrafficAllocationController_metricsGetQuery,
    response: { 200: 'TrafficTabMetricsDTO', 400: t.Void(), 403: t.Void() },
    detail: {
      tags: ['Traffic Allocations'],
      summary: 'Get traffic split metrics',
      description:
        "Per-assistant-version call metrics over a time window: call counts, configured vs actual traffic share, duration, cost per minute, latency, ended reasons, a bucketed timeseries, and optional structured output aggregations. Calls with no assistant version are reported as an 'unversioned' row.",
      operationId: 'TrafficAllocationController_metricsGet',
      security: [{ bearer: [] }],
    },
  })
  .get('/traffic-allocations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TrafficAllocationsModel.TrafficAllocationController_findOneParams,
    response: { 200: 'TrafficAllocation', 403: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Traffic Allocations'],
      summary: 'Get traffic allocation',
      description:
        'Returns a single allocation by id, including its targets and actor attribution.',
      operationId: 'TrafficAllocationController_findOne',
      security: [{ bearer: [] }],
    },
  })
