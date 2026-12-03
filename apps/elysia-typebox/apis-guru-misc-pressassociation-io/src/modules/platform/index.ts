import { Elysia } from 'elysia'
import { PlatformModel } from './model'

export const platform = new Elysia()
  .get('/platform', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlatformModel.listPlatformsQuery,
    response: { 200: PlatformModel.listPlatformsResponse200 },
    detail: {
      tags: ['Platform'],
      summary: 'Platform Collection',
      description: 'Return a list of available platforms.',
      operationId: 'listPlatforms',
      security: [{ apikey: [] }],
    },
  })
  .get('/platform/:platformId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.getPlatformParams,
    response: { 200: PlatformModel.getPlatformResponse200 },
    detail: {
      tags: ['Platform'],
      summary: 'Platform Detail',
      description: 'Return the content of the selected platform.',
      operationId: 'getPlatform',
      security: [{ apikey: [] }],
    },
  })
  .get('/platform/:platformId/region', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlatformModel.listPlatformRegionsParams,
    query: PlatformModel.listPlatformRegionsQuery,
    response: { 200: PlatformModel.listPlatformRegionsResponse200 },
    detail: {
      tags: ['Platform'],
      summary: 'Platform Region Collection',
      description: 'Return a list of regions for a platform.',
      operationId: 'listPlatformRegions',
      security: [{ apikey: [] }],
    },
  })
