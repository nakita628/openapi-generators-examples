import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
import { GenericErrorResponseResponse, ListMessagingUrlDomainsResponse } from '../components'

export const messagingUrlDomainsHandler = new Hono().get(
  '/messaging_url_domains',
  describeRoute({
    operationId: 'listMessagingUrlDomains',
    responses: { '200': ListMessagingUrlDomainsResponse, default: GenericErrorResponseResponse },
    summary: 'List messaging URL domains',
    tags: ['Messaging URL Domains'],
  }),
  validator(
    'query',
    type({
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
