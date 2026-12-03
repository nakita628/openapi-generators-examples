import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'page[number]': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          '1',
        ),
        v.metadata({ default: 1 }),
      ),
      'page[size]': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
          '20',
        ),
        v.metadata({ default: 20 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
