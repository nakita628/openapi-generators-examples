import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ColorSchema, ErrorSchema, PossibleListsSchema } from '../components'

export const rootHandler = new Hono().get(
  '/',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              z.object({
                colors: z.array(ColorSchema).exactOptional(),
                paletteTitle: z.string().exactOptional(),
              }),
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
    z.object({
      list: PossibleListsSchema.exactOptional(),
      values: z.string().exactOptional(),
      noduplicates: z.stringbool().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
