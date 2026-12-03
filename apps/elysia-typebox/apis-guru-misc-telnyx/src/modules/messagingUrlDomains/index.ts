import { Elysia } from 'elysia'
import {
  ErrorSchema,
  ErrorsSchema,
  MessagingUrlDomainSchema,
  PaginationMetaSchema,
} from '../../components/schemas'
import { MessagingUrlDomainsModel } from './model'

export const messagingUrlDomains = new Elysia()
  .model({
    Error: ErrorSchema,
    Errors: ErrorsSchema,
    MessagingUrlDomain: MessagingUrlDomainSchema,
    PaginationMeta: PaginationMetaSchema,
  })
  .get('/messaging_url_domains', ({ query }) => { throw new Error('Not implemented') }, {
    query: MessagingUrlDomainsModel.listMessagingUrlDomainsQuery,
    response: {
      200: MessagingUrlDomainsModel.listMessagingUrlDomainsResponse200,
      default: 'Errors',
    },
    detail: {
      tags: ['Messaging URL Domains'],
      summary: 'List messaging URL domains',
      operationId: 'listMessagingUrlDomains',
    },
  })
