import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BigOvenModelAPI2CollectionInfoSchema } from '../components'

export const collectionsHandler = new Hono().get(
  '/collections',
  describeRoute({
    deprecated: false,
    operationId: 'Collection_Collections',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(z.array(BigOvenModelAPI2CollectionInfoSchema)) },
          'application/xml': { schema: resolver(z.array(BigOvenModelAPI2CollectionInfoSchema)) },
          'text/json': { schema: resolver(z.array(BigOvenModelAPI2CollectionInfoSchema)) },
          'text/xml': { schema: resolver(z.array(BigOvenModelAPI2CollectionInfoSchema)) },
        },
        description: 'OK',
      },
    },
    summary:
      'Get the list of current, seasonal recipe collections. From here, you can use the /collection/{id} endpoint to retrieve the recipes in those collections.',
    tags: ['Collection'],
  }),
  validator('query', z.object({ test: z.string().exactOptional() })),
  (c) => { throw new Error('Not implemented') },
)
