import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getPathwayHandler = new Hono().get(
  '/getPathway',
  sValidator(
    'query',
    type({
      pwId: 'string',
      'revision?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'format?': "'json' | 'xml' | 'html' | 'dump' | 'jpg' | 'pdf'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
