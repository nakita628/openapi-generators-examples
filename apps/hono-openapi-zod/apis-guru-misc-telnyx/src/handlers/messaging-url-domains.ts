import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
