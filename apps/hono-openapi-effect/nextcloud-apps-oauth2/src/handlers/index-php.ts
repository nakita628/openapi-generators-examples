import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const indexPhpHandler = new Hono()
  .get(
    '/index.php/apps/oauth2/authorize',
    describeRoute({
      operationId: 'login_redirector-authorize',
      summary: 'Authorize the user',
      tags: ['login_redirector'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Client not found',
          content: { 'text/html': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
        '303': {
          description: 'Redirect to the login URL',
          headers: { Location: { schema: { type: 'string' } } },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.String,
          state: Schema.String,
          response_type: Schema.String,
          redirect_uri: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/apps/oauth2/api/v1/token',
    describeRoute({
      operationId: 'oauth_api-get-token',
      summary: 'Get a token',
      tags: ['oauth_api'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Token returned',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    access_token: Schema.String,
                    token_type: Schema.String,
                    expires_in: Schema.Union([
                      Schema.BigInt,
                      Schema.Number.check(Schema.isInt()),
                      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
                    ])
                      .pipe(
                        Schema.decodeTo(
                          Schema.BigInt,
                          SchemaTransformation.transform({
                            decode: (input) => BigInt(input),
                            encode: (output) => output,
                          }),
                        ),
                      )
                      .check(
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      ),
                    refresh_token: Schema.String,
                    user_id: Schema.String,
                    'x.nc-gss.secondary_url': Schema.optionalKey(Schema.NullOr(Schema.String)),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Getting token is not possible',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({ error: Schema.String }))),
            },
          },
        },
        '500': {
          description: '',
          content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          grant_type: Schema.Literals(['authorization_code', 'refresh_token']).annotate({
            description: 'Token type that should be granted',
          }),
          code: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Code of the flow' }),
          ),
          refresh_token: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Refresh token' }),
          ),
          client_id: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Client ID' }),
          ),
          client_secret: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'Client secret' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
