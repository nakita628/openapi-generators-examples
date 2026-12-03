import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { BigOvenModelAPI2CollectionInfoSchema } from '../components'

export const collectionsHandler = new Hono().get(
  '/collections',
  describeRoute({
    deprecated: false,
    operationId: 'Collection_Collections',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(type(BigOvenModelAPI2CollectionInfoSchema).array()),
          },
          'application/xml': {
            schema: resolver(type(BigOvenModelAPI2CollectionInfoSchema).array()),
          },
          'text/json': { schema: resolver(type(BigOvenModelAPI2CollectionInfoSchema).array()) },
          'text/xml': { schema: resolver(type(BigOvenModelAPI2CollectionInfoSchema).array()) },
        },
        description: 'OK',
      },
    },
    summary:
      'Get the list of current, seasonal recipe collections. From here, you can use the /collection/{id} endpoint to retrieve the recipes in those collections.',
    tags: ['Collection'],
  }),
  validator('query', type({ 'test?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
