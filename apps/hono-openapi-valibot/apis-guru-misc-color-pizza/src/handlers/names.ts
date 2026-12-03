import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ColorSchema, ErrorSchema, PossibleListsSchema } from '../components'

export const namesHandler = new Hono().get(
  '/names/',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              v.partial(v.object({ colors: v.array(ColorSchema), paletteTitle: v.string() })),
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
  validator('query', v.object({ name: v.string(), list: v.optional(PossibleListsSchema) })),
  (c) => { throw new Error('Not implemented') },
)
