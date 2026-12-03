import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  IntegrationNangoManagedCredentialsInputSchema,
  IntegrationCredentialsInputSchema,
} from '../components'

export const integrationsHandler = new Hono()
  .get('/integrations', (c) => { throw new Error('Not implemented') })
  .post(
    '/integrations',
    tbValidator(
      'json',
      Type.Object({
        unique_key: Type.String({
          description:
            'A unique integration ID, which you will use in the other API calls to reference this integration.',
        }),
        provider: Type.String({ description: 'The provider unique name.' }),
        display_name: Type.Optional(Type.String({ description: 'The integration display name.' })),
        forward_webhooks: Type.Optional(
          Type.Boolean({
            description:
              'Whether to forward webhooks received for this integration. Defaults to true.',
          }),
        ),
        credentials: Type.Optional(
          Type.Union(
            [IntegrationCredentialsInputSchema, IntegrationNangoManagedCredentialsInputSchema],
            {
              description:
                'Developer app credentials for the integration. Omit them to create the integration without credentials and provide them later, either with an update request or per connection at connection time. Set `type` to `NANGO_MANAGED` to use a Nango-managed developer app instead.\n',
            },
          ),
        ),
        integration_config: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description:
              'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Keys and required fields depend on the provider; values are validated against the provider schema.\n',
          }),
        ),
        custom: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description:
              'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Rejected for providers that declare one; use `integration_config` instead.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations/quickstart',
    tbValidator(
      'json',
      Type.Object({
        unique_key: Type.String({
          description:
            'A unique integration ID, which you will use in the other API calls to reference this integration.',
        }),
        provider: Type.String({ description: 'The provider unique name.' }),
        display_name: Type.Optional(Type.String({ description: 'The integration display name.' })),
        forward_webhooks: Type.Optional(
          Type.Boolean({ description: 'Whether to forward webhooks for this integration.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey',
    tbValidator('param', Type.Object({ uniqueKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(
          Type.Array(Type.Union([Type.Literal('webhook'), Type.Literal('credentials')])),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:uniqueKey',
    tbValidator('param', Type.Object({ uniqueKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/integrations/:uniqueKey',
    tbValidator('param', Type.Object({ uniqueKey: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        unique_key: Type.Optional(
          Type.String({
            description:
              'A unique integration ID, which you will use in the other API calls to reference this integration.',
          }),
        ),
        display_name: Type.Optional(Type.String({ description: 'The integration display name.' })),
        forward_webhooks: Type.Optional(
          Type.Boolean({
            description: 'Whether to forward webhooks received for this integration.',
          }),
        ),
        credentials: Type.Optional(IntegrationCredentialsInputSchema),
        integration_config: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description:
              'Provider-specific configuration for providers that declare an `integration_config` schema (e.g. `private-api-generic`, `aws-sigv4`). Only the fields you pass are updated.\n',
          }),
        ),
        custom: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description:
              'Free-form key-value settings stored on the integration, for providers without an `integration_config` schema. Merged with existing values. Rejected for providers that declare one; use `integration_config` instead.\n',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey/functions',
    tbValidator('param', Type.Object({ uniqueKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([Type.Literal('sync'), Type.Literal('on-event'), Type.Literal('tool')]),
        ),
        search: Type.Optional(Type.String({ minLength: 1, maxLength: 255 })),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey/functions/:name',
    tbValidator('param', Type.Object({ uniqueKey: Type.String(), name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([Type.Literal('sync'), Type.Literal('on-event'), Type.Literal('tool')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:uniqueKey/functions/:name',
    tbValidator('param', Type.Object({ uniqueKey: Type.String(), name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Union([
          Type.Literal('action'),
          Type.Literal('sync'),
          Type.Literal('tool'),
          Type.Literal('function'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:uniqueKey/functions/:name/code',
    tbValidator('param', Type.Object({ uniqueKey: Type.String(), name: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([Type.Literal('sync'), Type.Literal('on-event'), Type.Literal('tool')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
