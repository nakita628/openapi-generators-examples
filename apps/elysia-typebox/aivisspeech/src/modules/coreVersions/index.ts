import { Elysia } from 'elysia'
import { CoreVersionsModel } from './model'

export const coreVersions = new Elysia().get('/core_versions', () => { throw new Error('Not implemented') }, {
  response: { 200: CoreVersionsModel.core_versionsResponse200 },
  detail: {
    tags: ['その他'],
    summary: 'Core Versions',
    description: '利用可能なコアのバージョン一覧を取得します。',
    operationId: 'core_versions',
  },
})
