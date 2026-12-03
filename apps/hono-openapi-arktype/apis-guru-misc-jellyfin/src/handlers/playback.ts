import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ProblemDetailsSchema } from '../components'

export const playbackHandler = new Hono().get(
  '/Playback/BitrateTest',
  describeRoute({
    operationId: 'GetBitrateTestBytes',
    responses: {
      '200': {
        content: { 'application/octet-stream': { schema: resolver(type('File')) } },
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
    type({
      'size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647')
        .describe('The bitrate. Defaults to 102400.'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
