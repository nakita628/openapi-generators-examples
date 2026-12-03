import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ColorSchema, ErrorSchema, PossibleListsSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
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
  validator(
    'query',
    type({
      'list?': PossibleListsSchema,
      'values?': 'string',
      'noduplicates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
