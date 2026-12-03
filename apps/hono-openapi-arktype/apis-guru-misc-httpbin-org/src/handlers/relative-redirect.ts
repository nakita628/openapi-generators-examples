import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

export const relativeRedirectHandler = new Hono().get(
  '/relative-redirect/:n',
  describeRoute({
    responses: { '302': { description: 'A redirection.' } },
    summary: 'Relatively 302 Redirects n times.',
    tags: ['Redirects'],
  }),
  validator(
    'param',
    type({
      n: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
