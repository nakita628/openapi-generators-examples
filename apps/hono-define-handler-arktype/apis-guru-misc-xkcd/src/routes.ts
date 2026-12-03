import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ComicSchema = type({
  'alt?': 'string',
  'day?': 'string',
  'img?': 'string',
  'link?': 'string',
  'month?': 'string',
  'news?': 'string',
  'num?': 'number',
  'safe_title?': 'string',
  'title?': 'string',
  'transcript?': 'string',
  'year?': 'string',
})

export type Comic = typeof ComicSchema.infer

export const getInfo0JsonHandler = defineHandler({})

export const getComicIdInfo0JsonHandler = defineHandler({
  param: {
    '~standard': type({
      comicId: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
})
