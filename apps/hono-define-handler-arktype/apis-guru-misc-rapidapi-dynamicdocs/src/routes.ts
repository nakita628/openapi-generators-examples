import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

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
  param: { '~standard': type({ 'template-token': 'string' })['~standard'] },
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  header: { '~standard': type({ 'content-type': 'string' })['~standard'] },
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': type({})['~standard'] },
})
