import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  IdentificationTokenGenerationRequestSchema,
  IdentificationTokenResponseSchema,
  ErrorResponse,
} from '../components'

export const visitorIdentificationHandler = new Hono().post(
  '/visitor-identification/2026-09/tokens/create',
  describeRoute({
    tags: ['Basic'],
    summary: 'Generate visitor token',
    description:
      'Generate an identification token for a website visitor who has been authenticated using your own system. An identification token returned from this API can be used to pass information about your already-authenticated visitor to the chat widget, so that it treats the visitor as a known contact. This allows support agents to recognize and assist the visitor more effectively.',
    operationId: 'post-/visitor-identification/2026-09/tokens/create_generateToken',
    responses: {
      '200': {
        description: 'successful operation',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(IdentificationTokenResponseSchema)),
            example: null,
          },
        },
      },
      default: ErrorResponse,
    },
    security: [{ oauth2: ['conversations.visitor_identification.tokens.create'] }],
  }),
  validator('json', Schema.toStandardSchemaV1(IdentificationTokenGenerationRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
