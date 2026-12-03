import { Elysia, t } from 'elysia'
import {
  AffinitySchema,
  ConstraintSchema,
  DNSConfigSchema,
  NetworkResourceSchema,
  PortSchema,
  QuotaLimitSchema,
  QuotaSpecSchema,
  RequestedDeviceSchema,
  ResourcesSchema,
} from '../../components/schemas'
import { QuotaModel } from './model'

export const quota = new Elysia()
  .model({
    Affinity: AffinitySchema,
    Constraint: ConstraintSchema,
    DNSConfig: DNSConfigSchema,
    NetworkResource: NetworkResourceSchema,
    Port: PortSchema,
    QuotaLimit: QuotaLimitSchema,
    QuotaSpec: QuotaSpecSchema,
    RequestedDevice: RequestedDeviceSchema,
    Resources: ResourcesSchema,
  })
  .post('/quota', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: QuotaModel.CreateQuotaSpecQuery,
    headers: QuotaModel.CreateQuotaSpecHeaders,
    body: 'QuotaSpec',
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Enterprise'],
      operationId: 'CreateQuotaSpec',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .get('/quota/:specName', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: QuotaModel.GetQuotaSpecParams,
    query: QuotaModel.GetQuotaSpecQuery,
    headers: QuotaModel.GetQuotaSpecHeaders,
    response: { 200: 'QuotaSpec', 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Enterprise'],
      operationId: 'GetQuotaSpec',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .post('/quota/:specName', ({ params, query, headers, body }) => { throw new Error('Not implemented') }, {
    params: QuotaModel.PostQuotaSpecParams,
    query: QuotaModel.PostQuotaSpecQuery,
    headers: QuotaModel.PostQuotaSpecHeaders,
    body: 'QuotaSpec',
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Enterprise'],
      operationId: 'PostQuotaSpec',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
  .delete('/quota/:specName', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: QuotaModel.DeleteQuotaSpecParams,
    query: QuotaModel.DeleteQuotaSpecQuery,
    headers: QuotaModel.DeleteQuotaSpecHeaders,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 405: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Enterprise'],
      operationId: 'DeleteQuotaSpec',
      security: [{ 'X-Nomad-Token': [] }],
    },
  })
