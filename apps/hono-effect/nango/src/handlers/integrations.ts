import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  IntegrationNangoManagedCredentialsInputSchema,
  IntegrationCredentialsInputSchema,
} from '../components'

export const integrationsHandler = new Hono()
  .get('/integrations', (c) => { throw new Error('Not implemented') })
  .post(
    '/integrations',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unique_key: Schema.String.annotate({
            description:
              'A unique integration ID, which you will use in the other API calls to reference this integration.',
          }),
          provider: Schema.String.annotate({ description: 'The provider unique name.' }),
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The integration display name.' }),
          ),
          forward_webhooks: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to forward webhooks received for this integration. Defaults to true.',
            }),
          ),
          credentials: Schema.optionalKey(
            Schema.Union([
              IntegrationCredentialsInputSchema,
              IntegrationNangoManagedCredentialsInputSchema,
            ]).annotate({
              description:
                'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
            }),
          ),
          integration_config: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
            }),
          ),
          custom: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Rejected for providers that declare one; use `integration_config` instead.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations/quickstart',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unique_key: Schema.String.annotate({
            description:
              'A unique integration ID, which you will use in the other API calls to reference this integration.',
          }),
          provider: Schema.String.annotate({ description: 'The provider unique name.' }),
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The integration display name.' }),
          ),
          forward_webhooks: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to forward webhooks for this integration.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uniqueKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.Literals(['webhook', 'credentials']))),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:uniqueKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uniqueKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/integrations/:uniqueKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uniqueKey: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unique_key: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'A unique integration ID, which you will use in the other API calls to reference this integration.',
            }),
          ),
          display_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The integration display name.' }),
          ),
          forward_webhooks: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to forward webhooks received for this integration.',
            }),
          ),
          credentials: Schema.optionalKey(
            IntegrationCredentialsInputSchema.annotate({
              description:
                'Developer app credentials for the integration. Only the fields you pass are updated; the ones you leave out keep their current value.\n',
            }),
          ),
          integration_config: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
            }),
          ),
          custom: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description:
                'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Merged with existing values. Rejected for providers that declare one; use `integration_config` instead.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey/functions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ uniqueKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals(['sync', 'on-event', 'tool'])),
          search: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey/functions/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uniqueKey: Schema.String, name: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.optionalKey(Schema.Literals(['sync', 'on-event', 'tool'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:uniqueKey/functions/:name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uniqueKey: Schema.String, name: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.Literals(['action', 'sync', 'tool', 'function']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey/functions/:name/code',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ uniqueKey: Schema.String, name: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.optionalKey(Schema.Literals(['sync', 'on-event', 'tool'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
