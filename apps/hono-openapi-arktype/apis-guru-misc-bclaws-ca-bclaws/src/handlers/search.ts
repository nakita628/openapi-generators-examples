import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const searchHandler = new Hono().get(
  '/search/:aspectId/fullsearch',
  describeRoute({
    responses: {
      '200': { description: 'List of metadata available for the specified aspect and search term' },
    },
    summary:
      'A listing of metadata available for the specified aspect and search term from the BCLaws legislative repository',
    tags: ['search'],
  }),
  validator(
    'param',
    type({
      aspectId:
        "'complete' | 'corpreg' | 'bcgaz1' | 'bcgaz2' | 'oic' | 'psl' | 'ecb' | 'hscr' | 'arch_oic'",
    }),
  ),
  validator(
    'query',
    type({
      q: 'string',
      s: 'string',
      e: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      nFrag: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      lFrag: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
