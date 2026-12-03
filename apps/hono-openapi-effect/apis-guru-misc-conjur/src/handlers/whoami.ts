import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { UnauthorizedErrorResponse } from '../components'

export const whoamiHandler = new Hono().get(
  '/whoami',
  describeRoute({
    description:
      'WhoAmI provides information about the client making an API request.\nIt can be used to help troubleshoot configuration by verifying authentication\nand the client IP address for audit and network access restrictions.\nFor more information, see Host Attributes.\n',
    operationId: 'whoAmI',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  account: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The account attribute of the client provided access token.',
                      jsonSchemaExamples: ['dev'],
                    }),
                  ),
                  client_ip: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The request client IP address as determined by Conjur. This same IP address appears in application logs and audit logs.',
                      jsonSchemaExamples: ['127.0.0.1'],
                    }),
                  ),
                  token_issued_at: Schema.optionalKey(
                    Schema.String.annotate({
                      description:
                        'The issued timestamp, that is, when the provided access token was created (iat field in the JWT)',
                      jsonSchemaExamples: ['2017-08-04T22:27:20+00:00'],
                    }),
                  ),
                  user_agent: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The incoming request HTTP user agent header.',
                      jsonSchemaExamples: [
                        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/87.0.4280.88 Safari/537.36',
                      ],
                    }),
                  ),
                  username: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'The username attribute of the provided access token.',
                      jsonSchemaExamples: ['admin'],
                    }),
                  ),
                }).annotate({ description: 'Information about the client making a request' }),
              ),
            ),
          },
        },
        description: 'Details about the client making the request',
      },
      '401': UnauthorizedErrorResponse,
    },
    security: [{ conjurAuth: [] }],
    summary: 'Provides information about the client making an API request.',
    tags: ['status'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-request-id': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
