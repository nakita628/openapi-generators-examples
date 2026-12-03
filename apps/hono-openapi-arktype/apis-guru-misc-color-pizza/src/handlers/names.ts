import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ColorSchema, ErrorSchema, PossibleListsSchema } from '../components'

export const namesHandler = new Hono().get(
  '/names/',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({ 'colors?': type(ColorSchema).array(), 'paletteTitle?': 'string' }),
            ),
          },
        },
        description: 'OK',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'NOT FOUND',
      },
    },
    summary: 'Get all colors of the default color name list',
  }),
  validator('query', type({ name: 'string', 'list?': PossibleListsSchema })),
  (c) => { throw new Error('Not implemented') },
)
