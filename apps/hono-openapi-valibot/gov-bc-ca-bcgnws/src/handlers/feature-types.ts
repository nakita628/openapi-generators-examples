import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const featureTypesHandler = new Hono().get(
  '/featureTypes',
  describeRoute({
    description:
      'Gets a list of all feature types used by the BC Geographical Names Information System (BCGNIS).  Note: there are three levels of classification in the BCGNIS feature taxonomy: classes, categories and types.  A type is a subset of a category, and a category is a subset of a class.',
    responses: { '200': { description: 'A list of feature types' } },
    summary: 'Get all feature types',
    tags: ['feature taxonomy'],
  }),
  validator('query', v.object({ outputFormat: v.optional(v.picklist(['json', 'xml']), 'json') })),
  (c) => { throw new Error('Not implemented') },
)
