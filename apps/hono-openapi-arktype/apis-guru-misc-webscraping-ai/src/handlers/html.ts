import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  _400Response,
  _402Response,
  _403Response,
  _429Response,
  _500Response,
  _502Response,
  _504Response,
} from '../components'

export const htmlHandler = new Hono().get(
  '/html',
  describeRoute({
    description: 'Returns just HTML on success, JSON on error',
    operationId: 'getHTML',
    responses: {
      '200': {
        content: {
          'text/html': {
            example:
              '<html><head>\n    <title>Example Domain</title>\n</head>\n\n<body>\n<div>\n    <h1>Example Domain</h1>\n</body></html>',
            schema: resolver(type('string')),
          },
        },
        description: 'Success',
      },
      '400': _400Response,
      '402': _402Response,
      '403': _403Response,
      '429': _429Response,
      '500': _500Response,
      '502': _502Response,
      '504': _504Response,
    },
    summary: 'Page HTML by URL',
    tags: ['HTML'],
  }),
  validator(
    'query',
    type({
      url: 'string',
      'headers?': type({ '[string]': 'string' }),
      'timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 30000'),
      'js?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'js_timeout?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 20000'),
      'proxy?': "'datacenter' | 'residential'",
      'country?': "'us' | 'gb' | 'de' | 'it' | 'fr' | 'ca' | 'es' | 'ru' | 'jp' | 'kr'",
      'device?': "'desktop' | 'mobile' | 'tablet'",
      'error_on_404?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'error_on_redirect?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
