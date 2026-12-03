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

export const selectedHandler = new Hono().get(
  '/selected',
  describeRoute({
    description: 'Returns just HTML on success, JSON on error',
    operationId: 'getSelected',
    responses: {
      '200': {
        content: {
          'text/html': {
            example: '<a href="https://www.iana.org/domains/example">More information...</a>',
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
    summary: 'HTML of a selected page area by URL and CSS selector',
    tags: ['Selected HTML'],
  }),
  validator(
    'query',
    type({
      'selector?': 'string',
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
