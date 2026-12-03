import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CreateSessionRequestSchema, CreateSessionResponseSchema } from '../components'

export const sessionsHandler = new Hono().post(
  '/sessions',
  describeRoute({
    tags: ['General'],
    summary: 'Create a communication session',
    description:
      'Establishes a secure communications session between the POS Mobile SDK and the Adyen payments platform, through mutual authentication. \nThe request sends a setup token that identifies the SDK and the device. The response returns a session token that the SDK can use to authenticate responses received from the Adyen payments platform.\n>This request applies to **mobile in-person** transactions. You cannot use this request to create online payments sessions. \n\n',
    operationId: 'post-sessions',
    responses: {
      '201': {
        description:
          'Created - the request has been fulfilled and has resulted in one or more new resources being created.',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateSessionResponseSchema)),
            examples: { generic: { $ref: '#/components/examples/post-sessions-generic-201' } },
          },
        },
      },
    },
    deprecated: true,
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
  }),
  validator('json', Schema.toStandardSchemaV1(CreateSessionRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
