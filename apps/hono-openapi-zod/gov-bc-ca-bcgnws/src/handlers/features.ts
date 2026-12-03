import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const featuresHandler = new Hono().get(
  '/features/:featureId',
  describeRoute({
    description: 'Get information about the geographical feature with the specified featureId.',
    responses: {
      '200': {
        description: 'Information about the feature with the specified featureId (XML format only)',
      },
      '404': { description: "The feature with the given featureId doesn't exist" },
    },
    summary: 'Get a feature by its featureId',
    tags: ['feature'],
  }),
  validator(
    'param',
    z.object({
      featureId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
