import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      comicId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
