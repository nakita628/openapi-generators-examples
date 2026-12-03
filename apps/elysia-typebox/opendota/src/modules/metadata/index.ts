import { Elysia, t } from 'elysia'
import { MetadataModel } from './model'

export const metadata = new Elysia().get('/metadata', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: ['metadata'],
    summary: 'GET /metadata',
    description: 'Site metadata',
    operationId: 'get_metadata',
  },
})
