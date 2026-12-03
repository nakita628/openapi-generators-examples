import { Elysia } from 'elysia'
import {
  GoogleApiHttpBodySchema,
  GoogleProtobufAnySchema,
  StatusV1GetBuildInfoDataSchema,
  StatusV1GetBuildInfoResponseSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    GoogleApiHttpBody: GoogleApiHttpBodySchema,
    GoogleProtobufAny: GoogleProtobufAnySchema,
    StatusV1GetBuildInfoData: StatusV1GetBuildInfoDataSchema,
    StatusV1GetBuildInfoResponse: StatusV1GetBuildInfoResponseSchema,
  })
  .get('/api/v1/status/buildinfo', () => { throw new Error('Not implemented') }, {
    response: { 200: 'StatusV1GetBuildInfoResponse' },
    detail: {
      tags: ['status.v1.StatusService'],
      summary: 'GetBuildInfo',
      description: 'Retrieve build information about the binary',
      operationId: 'status.v1.StatusService.GetBuildInfo',
    },
  })
  .get('/api/v1/status/config', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GoogleApiHttpBody' },
    detail: {
      tags: ['status.v1.StatusService'],
      summary: 'GetConfig',
      description: 'Retrieve the running config',
      operationId: 'status.v1.StatusService.GetConfig',
    },
  })
  .get('/api/v1/status/config/default', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GoogleApiHttpBody' },
    detail: {
      tags: ['status.v1.StatusService'],
      summary: 'GetDefaultConfig',
      operationId: 'status.v1.StatusService.GetDefaultConfig',
    },
  })
  .get('/api/v1/status/config/diff', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GoogleApiHttpBody' },
    detail: {
      tags: ['status.v1.StatusService'],
      summary: 'GetDiffConfig',
      description: 'Retrieve the diff config to the defaults',
      operationId: 'status.v1.StatusService.GetDiffConfig',
    },
  })
