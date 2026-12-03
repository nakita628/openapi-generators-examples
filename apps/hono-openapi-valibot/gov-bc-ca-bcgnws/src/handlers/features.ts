import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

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
    v.object({
      featureId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
