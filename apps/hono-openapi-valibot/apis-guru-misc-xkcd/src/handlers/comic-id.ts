import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ComicSchema } from '../components'

export const comicIdHandler = new Hono().get(
  '/:comicId/info.0.json',
  describeRoute({
    description: 'Fetch comics and metadata  by comic id.\n',
    responses: {
      '200': { content: { '*/*': { schema: resolver(ComicSchema) } }, description: 'OK' },
    },
  }),
  validator(
    'param',
    v.object({
      comicId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
