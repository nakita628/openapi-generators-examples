import { Elysia } from 'elysia'
import {
  GetSystemInfoResponseSchema,
  GetSystemInfoResponseCapabilitiesSchema,
  GoogleProtobufAnySchema,
  StatusSchema,
} from '../../components/schemas'
import { SystemInfoModel } from './model'

export const systemInfo = new Elysia()
  .model({
    GetSystemInfoResponse: GetSystemInfoResponseSchema,
    GetSystemInfoResponseCapabilities: GetSystemInfoResponseCapabilitiesSchema,
    GoogleProtobufAny: GoogleProtobufAnySchema,
    Status: StatusSchema,
  })
  .get('/system-info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'GetSystemInfoResponse', default: 'Status' },
    detail: {
      tags: ['WorkflowService'],
      description: 'GetSystemInfo returns information about the system.',
      operationId: 'GetSystemInfo',
    },
  })
