import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const templatesHandler = new Hono().post(
  '/templates/:template-token/compile',
  sValidator(
    'param',
    v.object({
      'template-token': v.pipe(v.string(), v.metadata({ examples: ['7a582350acb835ed'] })),
    }),
  ),
  sValidator(
    'query',
    v.partial(
      v.object({
        'doc-url-expires-in': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [3600] }),
        ),
        'latex-compiler': v.picklist(['pdflatex', 'lualatex']),
        'latex-runs ': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 3 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(3),
        ),
        'main-file-name': v.pipe(v.string(), v.metadata({ examples: ['inputFile.tex'] })),
        'doc-file-name': v.pipe(v.string(), v.metadata({ examples: ['brilliantDocument'] })),
      }),
    ),
  ),
  sValidator(
    'header',
    v.object({
      'content-type': v.pipe(
        v.optional(v.string(), 'application/json'),
        v.metadata({ examples: ['application/json'] }),
      ),
    }),
  ),
  sValidator('json', v.partial(v.object({}))),
  (c) => { throw new Error('Not implemented') },
)
