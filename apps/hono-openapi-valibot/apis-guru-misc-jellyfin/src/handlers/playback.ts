import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ProblemDetailsSchema } from '../components'

export const playbackHandler = new Hono().get(
  '/Playback/BitrateTest',
  describeRoute({
    operationId: 'GetBitrateTestBytes',
    responses: {
      '200': {
        content: { 'application/octet-stream': { schema: resolver(v.file()) } },
        description: 'Test buffer returned.',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(ProblemDetailsSchema) },
          'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
          'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          'application/octet-stream': { schema: resolver(ProblemDetailsSchema) },
        },
        description: 'Size has to be a numer between 0 and 10,000,000.',
      },
      '401': { description: 'Unauthorized' },
      '403': { description: 'Forbidden' },
    },
    security: [{ CustomAuthentication: [] }],
    summary: 'Tests the network with a request with the size of the bitrate.',
    tags: ['MediaInfo'],
  }),
  validator(
    'query',
    v.object({
      size: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          '102400',
        ),
        v.description('The bitrate. Defaults to 102400.'),
        v.metadata({ default: 102400 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
