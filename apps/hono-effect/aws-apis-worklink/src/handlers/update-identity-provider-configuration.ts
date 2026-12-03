import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const updateIdentityProviderConfigurationHandler = new Hono().post(
  '/updateIdentityProviderConfiguration',
  sValidator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        FleetArn: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 20, {
            expected: 'a string of at least 20 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 2048, {
            expected: 'a string of at most 2048 characters',
          }),
        ).annotate({ description: 'The ARN of the fleet.' }),
        IdentityProviderType: Schema.Literal('SAML').annotate({
          description: 'The type of identity provider.',
        }),
        IdentityProviderSamlMetadata: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 204800, {
              expected: 'a string of at most 204800 characters',
            }),
          ).annotate({
            description:
              'The SAML metadata document provided by the customer’s identity provider. The existing IdentityProviderSamlMetadata is unset if null is passed.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
