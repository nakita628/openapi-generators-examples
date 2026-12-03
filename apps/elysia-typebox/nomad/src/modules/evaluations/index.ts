import { Elysia, t } from 'elysia'
import {
  AffinitySchema,
  AllocationMetricSchema,
  ConstraintSchema,
  DNSConfigSchema,
  EvaluationSchema,
  EvaluationStubSchema,
  NetworkResourceSchema,
  NodeScoreMetaSchema,
  PortSchema,
  RequestedDeviceSchema,
  ResourcesSchema,
} from '../../components/schemas'
import { EvaluationsModel } from './model'

export const evaluations = new Elysia()
  .model({
    Affinity: AffinitySchema,
    AllocationMetric: AllocationMetricSchema,
    Constraint: ConstraintSchema,
    DNSConfig: DNSConfigSchema,
    Evaluation: EvaluationSchema,
    EvaluationStub: EvaluationStubSchema,
    NetworkResource: NetworkResourceSchema,
    NodeScoreMeta: NodeScoreMetaSchema,
    Port: PortSchema,
    RequestedDevice: RequestedDeviceSchema,
    Resources: ResourcesSchema,
  })
  .get('/evaluations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: EvaluationsModel.GetEvaluationsQuery,
    headers: EvaluationsModel.GetEvaluationsHeaders,
    response: {
      200: EvaluationsModel.GetEvaluationsResponse200,
      400: t.Void(),
      403: t.Void(),
      405: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: ['Evaluations'],
      operationId: 'GetEvaluations',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
