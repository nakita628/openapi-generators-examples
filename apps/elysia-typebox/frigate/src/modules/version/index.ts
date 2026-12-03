import { Elysia, t } from 'elysia'
import { VersionModel } from './model'

export const version = new Elysia().get('/version', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['App'],
    summary: 'Version',
    description: '**Access:** Public — no authentication required.',
    operationId: 'version_version_get',
  },
})
