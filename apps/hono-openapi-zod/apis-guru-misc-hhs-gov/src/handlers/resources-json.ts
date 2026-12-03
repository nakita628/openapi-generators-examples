import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ResourceWrappedSchema } from '../components'

export const resourcesJsonHandler = new Hono().get(
  '/resources.json',
  describeRoute({
    description: 'Global search',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(ResourceWrappedSchema)) } },
        description:
          '"Returns the list of Resources matching the search query \'q\'.<p>The search query \'q\' is a Lucene query.<br>The syntax for a Lucene query can be found <a href="http://lucene.apache.org/core/2_9_4/queryparsersyntax.html">here</a>."',
      },
      '400': { description: 'Invalid ID' },
      '500': { description: 'Internal Server Error' },
    },
    summary: 'Get Resources by search query',
    tags: ['resources'],
  }),
  validator('query', z.object({ q: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
