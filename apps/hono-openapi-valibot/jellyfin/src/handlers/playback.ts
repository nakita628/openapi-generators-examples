import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const playbackHandler = new Hono().get(
  '/Playback/BitrateTest',
  describeRoute({
    tags: ['MediaInfo'],
    summary: 'Tests the network with a request with the size of the bitrate.',
    operationId: 'GetBitrateTestBytes',
    responses: {
      '200': {
        description: 'Test buffer returned.',
        content: { 'application/octet-stream': { schema: resolver(v.file()) } },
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
    v.object({
      size: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100000000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(1),
            v.maxValue(100000000),
          ),
          '102400',
        ),
        v.metadata({ default: 102400 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
