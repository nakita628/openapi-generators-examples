import { Elysia } from 'elysia'
import { AccessDeniedSchema, BrowsersSchema, OsBrowsersSchema } from '../../components/schemas'
import { OsBrowsersModel } from './model'

export const osBrowsers = new Elysia()
  .model({
    AccessDenied: AccessDeniedSchema,
    Browsers: BrowsersSchema,
    OsBrowsers: OsBrowsersSchema,
  })
  .get('/os-browsers', ({ query }) => { throw new Error('Not implemented') }, {
    query: OsBrowsersModel.osBrowsersQuery,
    response: { 200: 'OsBrowsers', 401: 'AccessDenied' },
    detail: {
      tags: ['Get OS-Browsers'],
      summary: 'Fetch all available os-browser combinations.',
      description: 'Fetch all os browsers combinations available on lambdatest platform.',
      operationId: 'os-browsers',
      security: [{ basicAuth: [] }],
    },
  })
