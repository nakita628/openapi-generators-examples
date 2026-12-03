import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { RateLimitedResponse } from '../components'

export const authConfigHandler = new Hono().post(
  '/auth.config',
  describeRoute({
    tags: ['Auth'],
    summary: 'Retrieve auth config',
    description: 'Retrieve authentication options',
    security: [],
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  data: Schema.optionalKey(
                    Schema.Struct({
                      name: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Acme Inc'] }),
                      ),
                      hostname: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['acme-inc.getoutline.com'] }),
                      ),
                      services: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            id: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['slack'] }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['Slack'] }),
                            ),
                            authUrl: Schema.optionalKey(
                              Schema.String.annotate({
                                jsonSchemaExamples: ['https://acme-inc.getoutline.com/auth/slack'],
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                }),
              ),
            ),
          },
        },
      },
      '429': RateLimitedResponse,
    },
    operationId: 'authConfig',
  }),
  (c) => { throw new Error('Not implemented') },
)
