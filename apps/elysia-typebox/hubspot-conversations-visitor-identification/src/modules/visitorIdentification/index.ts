import { Elysia, t } from 'elysia'
import {
  IdentificationTokenGenerationRequestSchema,
  IdentificationTokenResponseSchema,
} from '../../components/schemas'
import { VisitorIdentificationModel } from './model'

export const visitorIdentification = new Elysia()
  .model({
    IdentificationTokenGenerationRequest: IdentificationTokenGenerationRequestSchema,
    IdentificationTokenResponse: IdentificationTokenResponseSchema,
  })
  .post('/visitor-identification/2026-09/tokens/create', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'IdentificationTokenGenerationRequest',
    response: { 200: 'IdentificationTokenResponse', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Generate visitor token',
      description:
        'Generate an identification token for a website visitor who has been authenticated using your own system. An identification token returned from this API can be used to pass information about your already-authenticated visitor to the chat widget, so that it treats the visitor as a known contact. This allows support agents to recognize and assist the visitor more effectively.',
      operationId: 'post-/visitor-identification/2026-09/tokens/create_generateToken',
      security: [{ oauth2: ['conversations.visitor_identification.tokens.create'] }],
    },
  })
