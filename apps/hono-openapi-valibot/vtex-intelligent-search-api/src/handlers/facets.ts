import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { FacetsSchema } from '../components'

export const facetsHandler = new Hono().get(
  '/facets/:facets',
  describeRoute({
    description: 'Lists the possible facets for a given query',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(FacetsSchema) } },
        description: 'List of facets for the given query.',
      },
    },
    summary: 'Get list of the possible facets for a given query',
    tags: ['Product List Page'],
  }),
  validator('param', v.object({ facets: v.optional(v.nullable(v.string()), '/') })),
  validator(
    'query',
    v.object({
      query: v.optional(v.string()),
      locale: v.optional(v.nullable(v.string())),
      hideUnavailableItems: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
