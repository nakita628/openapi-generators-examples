import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const featureTypesHandler = new Hono().get(
  '/featureTypes',
  describeRoute({
    description:
      'Gets a list of all feature types used by the BC Geographical Names Information System (BCGNIS).  Note: there are three levels of classification in the BCGNIS feature taxonomy: classes, categories and types.  A type is a subset of a category, and a category is a subset of a class.',
    responses: { '200': { description: 'A list of feature types' } },
    summary: 'Get all feature types',
    tags: ['feature taxonomy'],
  }),
  validator('query', z.object({ outputFormat: z.enum(['json', 'xml']).default('json') })),
  (c) => { throw new Error('Not implemented') },
)
