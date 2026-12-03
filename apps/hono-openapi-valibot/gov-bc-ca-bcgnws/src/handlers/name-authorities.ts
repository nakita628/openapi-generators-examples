import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const nameAuthoritiesHandler = new Hono().get(
  '/nameAuthorities',
  describeRoute({
    description:
      'Gets a list of all name authorities responsible for naming decisions of the geographical names in the BC Geographical Names Information System (BCGNIS)',
    responses: { '200': { description: 'A list of name authorities' } },
    summary: 'Get all name authorities',
    tags: ['name authority'],
  }),
  validator('query', v.object({ outputFormat: v.optional(v.picklist(['json', 'xml']), 'json') })),
  (c) => { throw new Error('Not implemented') },
)
