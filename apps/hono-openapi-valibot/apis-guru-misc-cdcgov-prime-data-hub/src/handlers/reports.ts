import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      client: v.string(),
      option: v.optional(
        v.picklist([
          'ValidatePayload',
          'CheckConnections',
          'SendImmediately',
          'SkipSend',
          'SkipInvalidItems',
        ]),
      ),
      default: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
      routeTo: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
