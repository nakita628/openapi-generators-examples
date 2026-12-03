import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const indexPhpHandler = new Hono().post(
  '/index.php/apps/federatedfilesharing/createFederatedShare',
  describeRoute({
    operationId: 'mount_public_link-create-federated-share',
    summary: 'send federated share to a user of a public link',
    tags: ['mount_public_link'],
    security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
    responses: {
      '200': {
        description: 'Remote URL returned',
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(Schema.Struct({ remoteUrl: Schema.String })),
            ),
          },
        },
      },
      '400': {
        description: 'Creating share is not possible',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ message: Schema.String }))),
          },
        },
      },
    },
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        shareWith: Schema.String.annotate({ description: 'Username to share with' }),
        token: Schema.String.annotate({ description: 'Token of the share' }),
        password: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
          description: 'Password of the share',
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
