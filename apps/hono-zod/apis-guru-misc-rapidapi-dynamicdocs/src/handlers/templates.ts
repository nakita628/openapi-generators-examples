import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const templatesHandler = new Hono().post(
  '/templates/:template-token/compile',
  sValidator(
    'param',
    z.object({ 'template-token': z.string().meta({ examples: ['7a582350acb835ed'] }) }),
  ),
  sValidator(
    'query',
    z.object({
      'doc-url-expires-in': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [3600] })
        .exactOptional(),
      'latex-compiler': z.enum(['pdflatex', 'lualatex']).exactOptional(),
      'latex-runs ': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(3),
        )
        .exactOptional(),
      'main-file-name': z
        .string()
        .meta({ examples: ['inputFile.tex'] })
        .exactOptional(),
      'doc-file-name': z
        .string()
        .meta({ examples: ['brilliantDocument'] })
        .exactOptional(),
    }),
  ),
  sValidator(
    'header',
    z.object({
      'content-type': z
        .string()
        .default('application/json')
        .meta({ examples: ['application/json'] }),
    }),
  ),
  sValidator('json', z.object({})),
  (c) => { throw new Error('Not implemented') },
)
