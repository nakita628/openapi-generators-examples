import { Elysia, t } from 'elysia'
import { VersionsModel } from './model'

export const versions = new Elysia().get('/versions', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['Versions'],
    summary: 'Get Versions',
    description: 'Respond with the text/csv representation for the served versions.',
    operationId: 'get_versions_versions_get',
  },
})
