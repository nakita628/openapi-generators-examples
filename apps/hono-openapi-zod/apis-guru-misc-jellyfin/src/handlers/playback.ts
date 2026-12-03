import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ProblemDetailsSchema } from '../components'

export const playbackHandler = new Hono().get(
  '/Playback/BitrateTest',
  describeRoute({
    operationId: 'GetBitrateTestBytes',
    responses: {
      '200': {
        content: { 'application/octet-stream': { schema: resolver(z.file()) } },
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
    z.object({
      size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .default(102400)
        .meta({ description: 'The bitrate. Defaults to 102400.' })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
