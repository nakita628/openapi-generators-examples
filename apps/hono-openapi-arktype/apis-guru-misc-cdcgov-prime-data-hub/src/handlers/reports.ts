import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ReportSchema } from '../components'

export const reportsHandler = new Hono().post(
  '/reports',
  describeRoute({
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ReportSchema) } },
        description: 'OK',
      },
      '201': {
        content: { 'application/json': { schema: resolver(ReportSchema) } },
        description: 'Created. A report was created, but items may have been rejected.',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ReportSchema) } },
        description: 'Invalid request. No report created.',
      },
      '500': { description: 'Internal Server Error' },
    },
    security: [{ ApiKeyAuth: [] }],
    summary: 'Post a report to the data hub',
  }),
  validator(
    'query',
    type({
      client: 'string',
      'option?':
        "'ValidatePayload' | 'CheckConnections' | 'SendImmediately' | 'SkipSend' | 'SkipInvalidItems'",
      'default?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'routeTo?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
