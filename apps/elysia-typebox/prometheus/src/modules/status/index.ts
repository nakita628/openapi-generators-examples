import { Elysia } from 'elysia'
import {
  BlockDescSchema,
  BlockMetaSchema,
  BlockMetaCompactionSchema,
  BlockStatsSchema,
  ErrorSchema,
  HeadStatsSchema,
  PrometheusVersionSchema,
  RuntimeInfoSchema,
  StatusBuildInfoOutputBodySchema,
  StatusConfigDataSchema,
  StatusConfigOutputBodySchema,
  StatusFlagsOutputBodySchema,
  StatusRuntimeInfoOutputBodySchema,
  StatusSelfMetricsOutputBodySchema,
  StatusTSDBBlocksDataSchema,
  StatusTSDBBlocksOutputBodySchema,
  StatusTSDBOutputBodySchema,
  StatusWALReplayDataSchema,
  StatusWALReplayOutputBodySchema,
  TSDBStatSchema,
  TSDBStatusSchema,
} from '../../components/schemas'
import { StatusModel } from './model'

export const status = new Elysia()
  .model({
    BlockDesc: BlockDescSchema,
    BlockMeta: BlockMetaSchema,
    BlockMetaCompaction: BlockMetaCompactionSchema,
    BlockStats: BlockStatsSchema,
    Error: ErrorSchema,
    HeadStats: HeadStatsSchema,
    PrometheusVersion: PrometheusVersionSchema,
    RuntimeInfo: RuntimeInfoSchema,
    StatusBuildInfoOutputBody: StatusBuildInfoOutputBodySchema,
    StatusConfigData: StatusConfigDataSchema,
    StatusConfigOutputBody: StatusConfigOutputBodySchema,
    StatusFlagsOutputBody: StatusFlagsOutputBodySchema,
    StatusRuntimeInfoOutputBody: StatusRuntimeInfoOutputBodySchema,
    StatusSelfMetricsOutputBody: StatusSelfMetricsOutputBodySchema,
    StatusTSDBBlocksData: StatusTSDBBlocksDataSchema,
    StatusTSDBBlocksOutputBody: StatusTSDBBlocksOutputBodySchema,
    StatusTSDBOutputBody: StatusTSDBOutputBodySchema,
    StatusWALReplayData: StatusWALReplayDataSchema,
    StatusWALReplayOutputBody: StatusWALReplayOutputBodySchema,
    TSDBStat: TSDBStatSchema,
    TSDBStatus: TSDBStatusSchema,
  })
  .get('/status/config', () => { throw new Error('Not implemented') }, {
    response: { 200: 'StatusConfigOutputBody', default: 'Error' },
    detail: { tags: ['status'], summary: 'Get status config', operationId: 'get-status-config' },
  })
  .get('/status/runtimeinfo', () => { throw new Error('Not implemented') }, {
    response: { 200: 'StatusRuntimeInfoOutputBody', default: 'Error' },
    detail: {
      tags: ['status'],
      summary: 'Get status runtimeinfo',
      operationId: 'get-status-runtimeinfo',
    },
  })
  .get('/status/buildinfo', () => { throw new Error('Not implemented') }, {
    response: { 200: 'StatusBuildInfoOutputBody', default: 'Error' },
    detail: {
      tags: ['status'],
      summary: 'Get status buildinfo',
      operationId: 'get-status-buildinfo',
    },
  })
  .get('/status/flags', () => { throw new Error('Not implemented') }, {
    response: { 200: 'StatusFlagsOutputBody', default: 'Error' },
    detail: { tags: ['status'], summary: 'Get status flags', operationId: 'get-status-flags' },
  })
  .get('/status/tsdb', ({ query }) => { throw new Error('Not implemented') }, {
    query: StatusModel.statusTsdbQuery,
    response: { 200: 'StatusTSDBOutputBody', default: 'Error' },
    detail: { tags: ['status'], summary: 'Get TSDB status', operationId: 'status-tsdb' },
  })
  .get('/status/tsdb/blocks', () => { throw new Error('Not implemented') }, {
    response: { 200: 'StatusTSDBBlocksOutputBody', default: 'Error' },
    detail: {
      tags: ['status'],
      summary: 'Get TSDB blocks information',
      operationId: 'status-tsdb-blocks',
    },
  })
  .get('/status/walreplay', () => { throw new Error('Not implemented') }, {
    response: { 200: 'StatusWALReplayOutputBody', default: 'Error' },
    detail: {
      tags: ['status'],
      summary: 'Get status walreplay',
      operationId: 'get-status-walreplay',
    },
  })
  .get('/status/self_metrics', ({ query }) => { throw new Error('Not implemented') }, {
    query: StatusModel.getStatusSelfMetricsQuery,
    response: { 200: 'StatusSelfMetricsOutputBody', default: 'Error' },
    detail: {
      tags: ['status'],
      summary: 'Get Prometheus self-instrumentation metrics',
      description:
        "Returns Prometheus' own instrumentation metrics from its internal client registry, as structured JSON. Supports optional regex filtering via the metric_name_pattern parameter.",
      operationId: 'get-status-self-metrics',
    },
  })
