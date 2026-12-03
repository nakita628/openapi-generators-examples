import { Elysia } from 'elysia'
import {
  SupportAskRequestSchema,
  SupportAskResponseSchema,
  SupportProxyErrorResponseSchema,
} from '../../components/schemas'
import { SupportModel } from './model'

export const support = new Elysia()
  .model({
    SupportAskRequest: SupportAskRequestSchema,
    SupportAskResponse: SupportAskResponseSchema,
    SupportProxyErrorResponse: SupportProxyErrorResponseSchema,
  })
  .post('/support/ask', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SupportAskRequest',
    response: {
      200: 'SupportAskResponse',
      400: 'SupportProxyErrorResponse',
      401: 'SupportProxyErrorResponse',
      503: 'SupportProxyErrorResponse',
      504: 'SupportProxyErrorResponse',
    },
    detail: {
      tags: ['Support'],
      summary: 'Ask the Firecrawl support agent',
      description:
        'Diagnose Firecrawl job, account, and API usage issues with an AI support agent.',
      operationId: 'askSupportAgent',
      security: [{ bearerAuth: [] }],
    },
  })
