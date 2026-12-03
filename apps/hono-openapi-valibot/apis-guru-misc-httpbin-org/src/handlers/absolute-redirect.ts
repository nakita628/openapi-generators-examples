import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'

export const absoluteRedirectHandler = new Hono().get(
  '/absolute-redirect/:n',
  describeRoute({
    responses: { '302': { description: 'A redirection.' } },
    summary: 'Absolutely 302 Redirects n times.',
    tags: ['Redirects'],
  }),
  validator(
    'param',
    v.object({
      n: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
