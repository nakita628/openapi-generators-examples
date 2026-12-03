import { defineHandler } from 'hono/factory'
import * as z from 'zod'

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
  param: z.object({ 'template-token': z.string().meta({ examples: ['7a582350acb835ed'] }) }),
  query: z.object({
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
  header: z.object({
    'content-type': z
      .string()
      .default('application/json')
      .meta({ examples: ['application/json'] }),
  }),
  json: z.object({}),
  response: z.object({}),
})
