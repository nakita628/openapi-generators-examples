import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const authenticatorsHandler = new Hono().get(
  '/authenticators',
  describeRoute({
    description:
      'Response contains three members: installed, configured, and enabled.\n\ninstalled: The authenticator is implemented in Conjur and is available for configuration\nconfigured: The authenticator has a webservice in the DB that was loaded by policy\nenabled: The authenticator is enabled (in the DB or in the ENV) and is ready for authentication\n',
    operationId: 'getAuthenticators',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  configured: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'The authenticators configured on the Conjur server',
                      jsonSchemaExamples: [['authn']],
                    }),
                  ),
                  enabled: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'The authenticators enabled on the Conjur server',
                      jsonSchemaExamples: [['authn']],
                    }),
                  ),
                  installed: Schema.optionalKey(
                    Schema.Array(Schema.String).annotate({
                      description: 'The authenticators installed on the Conjur server',
                      jsonSchemaExamples: [['authn']],
                    }),
                  ),
                }),
              ),
            ),
          },
        },
        description: 'Details about authenticators for this Conjur server',
      },
    },
    summary: 'Details about which authenticators are on the Conjur Server',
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
