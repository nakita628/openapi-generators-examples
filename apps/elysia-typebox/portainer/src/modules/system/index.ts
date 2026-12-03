import { Elysia, t } from 'elysia'
import {
  BuildBuildInfoSchema,
  BuildDependenciesInfoSchema,
  BuildRuntimeInfoSchema,
  PlatformContainerPlatformSchema,
  SystemNodesCountResponseSchema,
  SystemStatusSchema,
  SystemSystemInfoResponseSchema,
  SystemVersionResponseSchema,
} from '../../components/schemas'
import { SystemModel } from './model'

export const system = new Elysia()
  .model({
    BuildBuildInfo: BuildBuildInfoSchema,
    BuildDependenciesInfo: BuildDependenciesInfoSchema,
    BuildRuntimeInfo: BuildRuntimeInfoSchema,
    PlatformContainerPlatform: PlatformContainerPlatformSchema,
    SystemNodesCountResponse: SystemNodesCountResponseSchema,
    SystemStatus: SystemStatusSchema,
    SystemSystemInfoResponse: SystemSystemInfoResponseSchema,
    SystemVersionResponse: SystemVersionResponseSchema,
  })
  .get('/system/info', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemSystemInfoResponse', 500: t.Void() },
    detail: {
      tags: ['system'],
      summary: 'Retrieve system info',
      description: '**Access policy**: authenticated',
      operationId: 'systemInfo',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/system/nodes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemNodesCountResponse', 500: t.Void() },
    detail: {
      tags: ['system'],
      summary: 'Retrieve the count of nodes',
      description: '**Access policy**: authenticated',
      operationId: 'systemNodesCount',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
  .get('/system/status', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemStatus' },
    detail: {
      tags: ['system'],
      summary: 'Check Portainer status',
      description: 'Retrieve Portainer status\n**Access policy**: public',
      operationId: 'systemStatus',
    },
  })
  .post('/system/upgrade', () => { throw new Error('Not implemented') }, {
    response: { 204: 'SystemStatus' },
    detail: {
      tags: ['system'],
      summary: 'Upgrade Portainer to BE',
      description: 'Upgrade Portainer to BE\n**Access policy**: administrator',
      operationId: 'systemUpgrade',
    },
  })
  .get('/system/version', () => { throw new Error('Not implemented') }, {
    response: { 200: 'SystemVersionResponse' },
    detail: {
      tags: ['system'],
      summary: 'Check for portainer updates',
      description: 'Check if portainer has an update available\n**Access policy**: authenticated',
      operationId: 'systemVersion',
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
    },
  })
