import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      comicId: z.preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
