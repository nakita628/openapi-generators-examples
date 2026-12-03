import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { TagsSchema } from '../components'

export const connectionHandler = new Hono()
  .get(
    '/connection',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionId: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
          endUserId: Schema.optionalKey(Schema.String),
          endUserOrganizationId: Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(TagsSchema),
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
          page: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connection',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connection_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The connection ID used to create the connection.',
            }),
          ),
          provider_config_key: Schema.String.annotate({
            description: 'The integration ID that you created on Nango.',
          }),
          access_token: Schema.optionalKey(
            Schema.String.annotate({ description: '(OAuth 2, required) Existing access token.' }),
          ),
          refresh_token: Schema.optionalKey(
            Schema.String.annotate({
              description: '(OAuth 2, optional) Pass the refresh token if you have it.',
            }),
          ),
          expires_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ).annotate({ description: '(OAuth 2, optional) Safer and preferred.' }),
          ),
          expires_in: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: '(OAuth 2, optional) In seconds.',
            }),
          ),
          no_expiration: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                "(OAuth2, optional) If the provider gives access tokens that don't expire, pass in `true` to avoid an import validation error.",
            }),
          ),
          oauth_client_id_override: Schema.optionalKey(
            Schema.String.annotate({
              description: "(OAuth2, optional) Override the integration's OAuth client id",
            }),
          ),
          oauth_client_secret_override: Schema.optionalKey(
            Schema.String.annotate({
              description: "(OAuth2, optional) Override the integration's OAuth client secret",
            }),
          ),
          oauth_token: Schema.optionalKey(
            Schema.String.annotate({
              description: '(OAuth 1, required) The client token to be attached to the connection.',
            }),
          ),
          oauth_token_secret: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '(OAuth 1, required) The client token secret to be attached to the connection.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                '(OAuth, required for some APIs) Metadata to be attached to the connection.',
            }),
          ),
          connection_config: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                '(OAuth, required for some APIs) Additional configuration to be attached to the connection.',
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: '(Basic, required) username to be attached to the connection.',
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: '(Basic, required) password to be attached to the connection.',
            }),
          ),
          api_key: Schema.optionalKey(
            Schema.String.annotate({
              description: '(API Key, required) API key to be attached to the connection.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/connection/:connectionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          provider_config_key: Schema.String,
          force_refresh: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          refresh_token: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/connection/:connectionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ provider_config_key: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connection/metadata',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connection_id: Schema.Union([
            Schema.String.annotate({
              description: 'The connection ID used to set the metadata on.',
              jsonSchemaExamples: ['connection-123'],
            }),
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['connection-123'] }),
            ).annotate({
              description:
                'The connection IDs used to set the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            }),
          ]),
          provider_config_key: Schema.String.annotate({
            description: 'The integration ID used to create the connection (aka Unique Key).',
          }),
          metadata: Schema.Struct({}),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/connection/metadata',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connection_id: Schema.Union([
            Schema.String.annotate({
              description:
                'The connection ID used to update the metadata on. Accepts an array of connection ids as well',
              jsonSchemaExamples: ['connection-123'],
            }),
            Schema.Array(
              Schema.String.annotate({ jsonSchemaExamples: ['connection-123'] }),
            ).annotate({
              description:
                'The connection IDs used to update the metadata on. If one connection id is invalid in the array the entire operation is aborted with no changes made.',
            }),
          ]),
          provider_config_key: Schema.String.annotate({
            description: 'The integration ID used to create the connection (aka Unique Key).',
          }),
          metadata: Schema.Struct({}),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/connection/:connectionId/metadata',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'provider-config-key': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/connection/:connectionId/metadata',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ connectionId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'provider-config-key': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
