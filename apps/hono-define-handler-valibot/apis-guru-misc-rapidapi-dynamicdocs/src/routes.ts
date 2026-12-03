import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AdvSecurityTokenSecurityScheme = {
  description:
    'The Adv-Security-Token header parameter is generated via the Dashboard on advicement.io website.',
  in: 'header',
  name: 'ADVICEment API Key',
  type: 'apiKey',
}
export const XRapidAPIKeySecurityScheme = {
  description:
    'The X-RapidAPI-Key header parameter can be found in the security section of your account on rapidapi.com',
  in: 'header',
  name: 'RapidAPI.com API Key',
  type: 'apiKey',
}

export const postTemplatesTemplateTokenCompileHandler = defineHandler({
  param: v.object({
    'template-token': v.pipe(v.string(), v.metadata({ examples: ['7a582350acb835ed'] })),
  }),
  query: v.partial(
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
  header: v.object({
    'content-type': v.pipe(
      v.optional(v.string(), 'application/json'),
      v.metadata({ examples: ['application/json'] }),
    ),
  }),
  json: v.partial(v.object({})),
  response: v.partial(v.object({})),
})
