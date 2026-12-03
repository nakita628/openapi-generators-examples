import { Elysia } from 'elysia'
import {
  ErrorResponseSchema,
  HardwareUsageSchema,
  InferenceUsageSchema,
  ModelUsageSchema,
  PeerQuotaUsageSchema,
  QuotaConfigSchema,
  QuotaStatusSchema,
  QuotaUsageSchema,
  UsageSchema,
} from '../../components/schemas'
import { QuotasModel } from './model'

export const quotas = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    HardwareUsage: HardwareUsageSchema,
    InferenceUsage: InferenceUsageSchema,
    ModelUsage: ModelUsageSchema,
    PeerQuotaUsage: PeerQuotaUsageSchema,
    QuotaConfig: QuotaConfigSchema,
    QuotaStatus: QuotaStatusSchema,
    QuotaUsage: QuotaUsageSchema,
    Usage: UsageSchema,
  })
  .get('/quotas', () => { throw new Error('Not implemented') }, {
    response: {
      200: QuotasModel.get_quotasResponse200,
      default: 'ErrorResponse',
      '4XX': 'ErrorResponse',
    },
    detail: {
      tags: ['Quotas'],
      summary: 'Get global quotas',
      description:
        'Get the cluster-wide resource quota configuration, together with the current utilization it is measured against.\nThe configuration is the same on every peer, but the reported utilization is for the node serving this request only -\nmemory and disk are node-local, so query each peer to see where the whole cluster stands.\n',
      operationId: 'get_quotas',
    },
  })
  .put('/quotas', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: QuotasModel.update_quotasQuery,
    body: 'QuotaConfig',
    response: {
      200: QuotasModel.update_quotasResponse200,
      default: 'ErrorResponse',
      '4XX': 'ErrorResponse',
    },
    detail: {
      tags: ['Quotas'],
      summary: 'Set global quotas',
      description:
        'Replace the cluster-wide resource quota configuration. The new configuration is propagated to every peer through consensus and persisted, so it survives restarts',
      operationId: 'update_quotas',
    },
  })
