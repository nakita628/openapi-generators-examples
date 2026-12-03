import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  PaginationSchema,
  WebhookSubscriptionSchema,
  WebhookSubscriptionUpdateSchema,
  OAuthClientSchema,
  CreateOAuthClientRequestSchema,
  UpdateOAuthClientRequestSchema,
  WebhookBadRequestResponse,
  WebhookUnauthorizedResponse,
  WebhookForbiddenResponse,
  WebhookNotFoundResponse,
} from '../components'

export const webhookSubscriptionsHandler = new Hono()
  .get(
    '/webhook_subscriptions',
    describeRoute({
      tags: ['Webhooks'],
      operationId: 'listWebhookSubscriptions',
      summary: 'List webhook subscriptions',
      description:
        'List existing webhook subscriptions.\n\nThe `filter_type` and `filter_id` query parameters may be used to only show subscriptions\nfor a particular _service_ or _team_.\n\nFor more information on webhook subscriptions and how they are used to configure v3 webhooks\nsee the [Webhooks v3 Developer Documentation](https://developer.pagerduty.com/docs/webhooks/v3-overview/).\n\nScoped OAuth requires: `webhook_subscriptions.read`\n',
      responses: {
        '200': {
          description: 'A set of webhook subscriptions matching the request.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      webhook_subscriptions: Schema.Array(WebhookSubscriptionSchema),
                    })
                    const M1 = PaginationSchema
                    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
                              )
                                ? Object.assign({}, ...values)
                                : values[0]
                              return isAll(merged)
                                ? Effect.succeed(merged)
                                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                            }),
                          ),
                        ),
                        encode: SchemaGetter.passthrough({ strict: false }),
                      }),
                    )
                  })(),
                ),
              ),
              examples: { response: { $ref: '#/components/examples/ListSubscriptionExample' } },
            },
          },
        },
        '400': WebhookBadRequestResponse,
        '401': WebhookUnauthorizedResponse,
        '403': WebhookForbiddenResponse,
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          total: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          filter_type: Schema.optionalKey(Schema.Literals(['account', 'service', 'team'])),
          filter_id: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_subscriptions',
    describeRoute({
      tags: ['Webhooks'],
      operationId: 'createWebhookSubscription',
      summary: 'Create a webhook subscription',
      description:
        'Creates a new webhook subscription.\n\nFor more information on webhook subscriptions and how they are used to configure v3 webhooks\nsee the [Webhooks v3 Developer Documentation](https://developer.pagerduty.com/docs/webhooks/v3-overview/).\n\nScoped OAuth requires: `webhook_subscriptions.write`\n',
      responses: {
        '200': {
          description: 'The webhook subscription that was created.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ webhook_subscription: WebhookSubscriptionSchema }),
                ),
              ),
              examples: { response: { $ref: '#/components/examples/GetSubscriptionExample' } },
            },
          },
        },
        '400': WebhookBadRequestResponse,
        '401': WebhookUnauthorizedResponse,
        '403': WebhookForbiddenResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ webhook_subscription: WebhookSubscriptionSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook_subscriptions/:id',
    describeRoute({
      tags: ['Webhooks'],
      operationId: 'getWebhookSubscription',
      summary: 'Get a webhook subscription',
      description:
        'Gets details about an existing webhook subscription.\n\nScoped OAuth requires: `webhook_subscriptions.read`\n',
      responses: {
        '200': {
          description: 'The webhook subscription that was requested.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ webhook_subscription: WebhookSubscriptionSchema }),
                ),
              ),
              examples: { response: { $ref: '#/components/examples/GetSubscriptionExample' } },
            },
          },
        },
        '400': WebhookBadRequestResponse,
        '401': WebhookUnauthorizedResponse,
        '403': WebhookForbiddenResponse,
        '404': WebhookNotFoundResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhook_subscriptions/:id',
    describeRoute({
      tags: ['Webhooks'],
      operationId: 'updateWebhookSubscription',
      summary: 'Update a webhook subscription',
      description:
        'Updates an existing webhook subscription.\n\nOnly the fields being updated need to be included on the request.  This operation does not\nsupport updating the `delivery_method` of the webhook subscription.\n\nScoped OAuth requires: `webhook_subscriptions.write`\n',
      responses: {
        '200': {
          description: 'The updated webhook subscription.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ webhook_subscription: WebhookSubscriptionSchema }),
                ),
              ),
              examples: { response: { $ref: '#/components/examples/GetSubscriptionExample' } },
            },
          },
        },
        '400': WebhookBadRequestResponse,
        '401': WebhookUnauthorizedResponse,
        '403': WebhookForbiddenResponse,
        '404': WebhookNotFoundResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(WebhookSubscriptionUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhook_subscriptions/:id',
    describeRoute({
      tags: ['Webhooks'],
      operationId: 'deleteWebhookSubscription',
      summary: 'Delete a webhook subscription',
      description:
        'Deletes a webhook subscription.\n\nScoped OAuth requires: `webhook_subscriptions.write`\n',
      responses: {
        '204': { description: 'The webhook subscription was deleted successfully.' },
        '400': WebhookBadRequestResponse,
        '401': WebhookUnauthorizedResponse,
        '403': WebhookForbiddenResponse,
        '404': WebhookNotFoundResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_subscriptions/:id/enable',
    describeRoute({
      tags: ['Webhooks'],
      operationId: 'enableWebhookSubscription',
      summary: 'Enable a webhook subscription',
      description:
        "Enable a webhook subscription that is temporarily disabled. (This API does not require a request body.)\n\nWebhook subscriptions can become temporarily disabled when the subscription's delivery method is repeatedly rejected by the server.\n\nScoped OAuth requires: `webhook_subscriptions.write`\n",
      responses: {
        '200': {
          description: 'The webhook subscription that was successfully enabled.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ webhook_subscription: WebhookSubscriptionSchema }),
                ),
              ),
              examples: { response: { $ref: '#/components/examples/GetSubscriptionExample' } },
            },
          },
        },
        '401': WebhookUnauthorizedResponse,
        '403': WebhookForbiddenResponse,
        '404': WebhookNotFoundResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_subscriptions/:id/ping',
    describeRoute({
      tags: ['Webhooks'],
      operationId: 'testWebhookSubscription',
      summary: 'Test a webhook subscription',
      description:
        'Test a webhook subscription.\n\nFires a test event against the webhook subscription.  If properly configured,\nthis will deliver the `pagey.ping` webhook event to the destination.\n\nScoped OAuth requires: `webhook_subscriptions.write`\n',
      responses: {
        '202': { description: 'Accepted' },
        '401': WebhookUnauthorizedResponse,
        '403': WebhookForbiddenResponse,
        '404': WebhookNotFoundResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook_subscriptions/oauth_clients',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'List OAuth clients',
      description:
        'List all OAuth clients for webhook subscriptions. Maximum of 10 clients per account.\n\nRequires admin or owner role permissions.\n',
      operationId: 'listOauthClients',
      responses: {
        '200': {
          description: 'A list of OAuth clients',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    oauth_clients: Schema.optionalKey(Schema.Array(OAuthClientSchema)),
                  }),
                ),
              ),
              examples: { default: { $ref: '#/components/examples/ListOAuthClientsExample' } },
            },
          },
        },
        '401': WebhookUnauthorizedResponse,
        '403': WebhookForbiddenResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_subscriptions/oauth_clients',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Create an OAuth client',
      description:
        'Create a new OAuth client for webhook subscriptions. The client credentials will be validated by attempting to obtain an access token before creation.\n\nRequires admin or owner role permissions.\n\nMaximum of 10 OAuth clients per account.\n',
      operationId: 'createOauthClient',
      responses: {
        '201': {
          description: 'OAuth client created successfully',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ oauth_client: Schema.optionalKey(OAuthClientSchema) }),
                ),
              ),
              examples: { default: { $ref: '#/components/examples/GetOAuthClientExample' } },
            },
          },
        },
        '400': WebhookBadRequestResponse,
        '401': WebhookUnauthorizedResponse,
        '403': WebhookForbiddenResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(CreateOAuthClientRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook_subscriptions/oauth_clients/:id',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Get an OAuth client',
      description:
        'Get details of a specific OAuth client by ID.\n\nRequires admin or owner role permissions.\n',
      operationId: 'getOauthClient',
      responses: {
        '200': {
          description: 'OAuth client details',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ oauth_client: Schema.optionalKey(OAuthClientSchema) }),
                ),
              ),
              examples: { default: { $ref: '#/components/examples/GetOAuthClientExample' } },
            },
          },
        },
        '401': WebhookUnauthorizedResponse,
        '403': WebhookForbiddenResponse,
        '404': WebhookNotFoundResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhook_subscriptions/oauth_clients/:id',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Update an OAuth client',
      description:
        'Update an existing OAuth client. Any change will trigger token validation with the OAuth server.\n\nRequires admin or owner role permissions.\n',
      operationId: 'updateOauthClient',
      responses: {
        '200': {
          description: 'OAuth client updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ oauth_client: Schema.optionalKey(OAuthClientSchema) }),
                ),
              ),
              examples: { default: { $ref: '#/components/examples/GetOAuthClientExample' } },
            },
          },
        },
        '400': WebhookBadRequestResponse,
        '401': WebhookUnauthorizedResponse,
        '403': WebhookForbiddenResponse,
        '404': WebhookNotFoundResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateOAuthClientRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhook_subscriptions/oauth_clients/:id',
    describeRoute({
      tags: ['Webhooks'],
      summary: 'Delete an OAuth client',
      description:
        'Delete an OAuth client. This will also remove the OAuth client association from any webhook subscriptions using it.\n\nRequires admin or owner role permissions.\n',
      operationId: 'deleteOauthClient',
      responses: {
        '204': { description: 'OAuth client deleted successfully' },
        '401': WebhookUnauthorizedResponse,
        '403': WebhookForbiddenResponse,
        '404': WebhookNotFoundResponse,
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed('application/vnd.pagerduty+json;version=2'),
            ),
          ),
          'content-type': Schema.Literal('application/json').pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
