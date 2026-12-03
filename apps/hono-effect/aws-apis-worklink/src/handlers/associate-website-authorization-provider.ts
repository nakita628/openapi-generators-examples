import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const associateWebsiteAuthorizationProviderHandler = new Hono().post(
  '/associateWebsiteAuthorizationProvider',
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
        AuthorizationProviderType: Schema.Literal('SAML').annotate({
          description: 'The authorization provider type.',
        }),
        DomainName: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 253, {
              expected: 'a string of at most 253 characters',
            }),
          ).annotate({
            description:
              'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
