import { Elysia } from 'elysia'
import { ComponentVersionSchema } from '../../components/schemas'
import { ReleasesModel } from './model'

export const releases = new Elysia()
  .model({ ComponentVersion: ComponentVersionSchema })
  .get('/releases/agent/version', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ComponentVersion' },
    detail: {
      tags: ['Public'],
      summary: 'Returns latest agent version',
      operationId: 'getLatestAgentVersion',
    },
  })
  .get('/releases/platform/version', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ComponentVersion' },
    detail: {
      tags: ['Public'],
      summary: 'Returns latest platform version',
      operationId: 'getLatestPlatformVersion',
    },
  })
  .get('/releases/scanner/version', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ComponentVersion' },
    detail: {
      tags: ['Public'],
      summary: 'Returns latest scanner version',
      operationId: 'getLatestScannerVersion',
    },
  })
