import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  SupportAskRequestSchema,
  SupportAskResponseSchema,
  SupportProxyErrorResponseSchema,
} from '../components'

export const supportHandler = new Hono().post(
  '/support/ask',
  describeRoute({
    summary: 'Ask the Firecrawl support agent',
    description: 'Diagnose Firecrawl job, account, and API usage issues with an AI support agent.',
    operationId: 'askSupportAgent',
    tags: ['Support'],
    security: [{ bearerAuth: [] }],
    responses: {
      '200': {
        description: 'Support agent answer',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SupportAskResponseSchema)),
          },
        },
      },
      '400': {
        description: 'Invalid request',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SupportProxyErrorResponseSchema)),
          },
        },
      },
      '401': {
        description: 'Missing or invalid bearer token',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SupportProxyErrorResponseSchema)),
          },
        },
      },
      '503': {
        description: 'Support agent unavailable',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SupportProxyErrorResponseSchema)),
          },
        },
      },
      '504': {
        description: 'Support agent timeout',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SupportProxyErrorResponseSchema)),
          },
        },
      },
    },
  }),
  validator('json', Schema.toStandardSchemaV1(SupportAskRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
