import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const templatesHandler = new Hono().post(
  '/templates/:template-token/compile',
  sValidator('param', type({ 'template-token': 'string' })),
  sValidator(
    'query',
    type({
      'doc-url-expires-in?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'latex-compiler?': "'pdflatex' | 'lualatex'",
      'latex-runs ?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 3'),
      'main-file-name?': 'string',
      'doc-file-name?': 'string',
    }),
  ),
  sValidator('header', type({ 'content-type': 'string' })),
  sValidator('json', type({})),
  (c) => { throw new Error('Not implemented') },
)
