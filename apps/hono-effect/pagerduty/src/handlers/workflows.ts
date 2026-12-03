import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const workflowsHandler = new Hono()
  .get(
    '/workflows/integrations',
    sValidator(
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
          cursor: Schema.optionalKey(Schema.String),
          include_deprecated: Schema.String.check(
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
        }),
      ),
    ),
    sValidator(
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
    '/workflows/integrations/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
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
    '/workflows/integrations/connections',
    sValidator(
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
          cursor: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PagerDuty'] })),
        }),
      ),
    ),
    sValidator(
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
    '/workflows/integrations/:integration_id/connections',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ integration_id: Schema.String })),
    ),
    sValidator(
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
          cursor: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['PagerDuty'] })),
        }),
      ),
    ),
    sValidator(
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
    '/workflows/integrations/:integration_id/connections',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ integration_id: Schema.String })),
    ),
    sValidator(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the connection', readOnly: true }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'The type of the connection', readOnly: true }),
          ),
          integration_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The integration ID that this connection is associated with',
              readOnly: true,
            }),
          ),
          name: Schema.String.annotate({ description: 'The name given to the connection' }),
          service_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL of the service that this connection is associated with',
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the external system that this connection is used to connect to',
            }),
          ),
          external_id_label: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The label of the external system that this connection is used to connect to',
            }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'The scopes that this connection has access to',
              }),
            ),
          ),
          is_default: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not this connection is the default connection for this integration',
            }),
          ),
          health: Schema.optionalKey(
            Schema.Struct({
              is_healthy: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not the connection is healthy',
                  readOnly: true,
                }),
              ),
              health_message: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A message describing the health of the connection',
                  readOnly: true,
                }),
              ),
              last_checked_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description: 'The timestamp of the last health check',
                  readOnly: true,
                }),
              ),
            }).annotate({ readOnly: true }),
          ),
          configuration: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
            }),
          ),
          secrets: Schema.Struct({}).annotate({
            description:
              "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
          }),
          teams: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                team_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The ID of the team' }),
                ),
                type: Schema.optionalKey(Schema.Literal('team_reference')),
              }),
            ).annotate({
              description: 'The teams whose managers are allowed to use or edit this connection',
            }),
          ),
          apps: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                app_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The ID of the app' }),
                ),
                type: Schema.optionalKey(Schema.Literal('pd_app_reference')),
              }),
            ).annotate({ description: 'The app IDs for this connection' }),
          ),
        }).annotate({ description: 'Create a new connection for a Workflow Integration' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workflows/integrations/:integration_id/connections/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ integration_id: Schema.String, id: Schema.String }),
      ),
    ),
    sValidator(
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
  .delete(
    '/workflows/integrations/:integration_id/connections/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ integration_id: Schema.String, id: Schema.String }),
      ),
    ),
    sValidator(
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
  .patch(
    '/workflows/integrations/:integration_id/connections/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ integration_id: Schema.String, id: Schema.String }),
      ),
    ),
    sValidator(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The ID of the connection', readOnly: true }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({ description: 'The type of the connection', readOnly: true }),
          ),
          integration_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The integration ID that this connection is associated with',
              readOnly: true,
            }),
          ),
          name: Schema.String.annotate({ description: 'The name given to the connection' }),
          service_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The URL of the service that this connection is associated with',
            }),
          ),
          external_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The ID of the external system that this connection is used to connect to',
            }),
          ),
          external_id_label: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The label of the external system that this connection is used to connect to',
            }),
          ),
          scopes: Schema.optionalKey(
            Schema.Array(
              Schema.String.annotate({
                description: 'The scopes that this connection has access to',
              }),
            ),
          ),
          is_default: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether or not this connection is the default connection for this integration',
            }),
          ),
          health: Schema.optionalKey(
            Schema.Struct({
              is_healthy: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description: 'Whether or not the connection is healthy',
                  readOnly: true,
                }),
              ),
              health_message: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'A message describing the health of the connection',
                  readOnly: true,
                }),
              ),
              last_checked_at: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description: 'The timestamp of the last health check',
                  readOnly: true,
                }),
              ),
            }).annotate({ readOnly: true }),
          ),
          configuration: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                "The configuration for this connection.\nThe configuration schema is defined in the Workflow Integration's `configuration_schema` property.\nIt is dynamic based on the specific Workflow Integration.\n",
            }),
          ),
          secrets: Schema.Struct({}).annotate({
            description:
              "The secrets for this connection.\nThe secrets schema is defined in the Workflow Integration's `secrets_schema` property.\nIt is dynamic based on the specific Workflow Integration.\nThis field is write-only and will always be `null` on a response so that secrets are not leaked.\n",
          }),
          teams: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                team_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The ID of the team' }),
                ),
                type: Schema.optionalKey(Schema.Literal('team_reference')),
              }),
            ).annotate({
              description: 'The teams whose managers are allowed to use or edit this connection',
            }),
          ),
          apps: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                app_id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The ID of the app' }),
                ),
                type: Schema.optionalKey(Schema.Literal('pd_app_reference')),
              }),
            ).annotate({ description: 'The app IDs for this connection' }),
          ),
        }).annotate({ description: 'Update a connection for a Workflow Integration' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
