import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const playbackHandler = new Hono().get(
  '/Playback/BitrateTest',
  describeRoute({
    tags: ['MediaInfo'],
    summary: 'Tests the network with a request with the size of the bitrate.',
    operationId: 'GetBitrateTestBytes',
    responses: {
      '200': {
        description: 'Test buffer returned.',
        content: { 'application/octet-stream': { schema: resolver(z.file()) } },
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
      '503': {
        description: 'The server is currently starting or is temporarily not available.',
        headers: {
          'Retry-After': {
            description: 'A hint for when to retry the operation in full seconds.',
            allowEmptyValue: true,
            schema: { type: 'integer', format: 'int32' },
          },
          Message: {
            description: 'A short plain-text reason why the server is not available.',
            allowEmptyValue: true,
            schema: { type: 'string', format: 'text' },
          },
        },
        content: { 'text/html': {} },
      },
    },
    security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
  }),
  validator(
    'query',
    z.object({
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100000000),
        )
        .default(102400)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
