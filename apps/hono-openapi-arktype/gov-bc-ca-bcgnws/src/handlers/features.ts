import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
    type({
      featureId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
