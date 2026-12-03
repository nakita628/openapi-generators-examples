import { Elysia } from 'elysia'
import { VersionModel } from './model'

export const version = new Elysia().get('/version', () => { throw new Error('Not implemented') }, {
  response: { 200: VersionModel.versionResponse200 },
  detail: {
    tags: ['その他'],
    summary: 'Version',
    description: 'エンジンのバージョンを取得します。',
    operationId: 'version',
  },
})
