import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const updateFleetMetadataHandler = new Hono().post(
  '/UpdateFleetMetadata',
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
        DisplayName: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({
            description:
              'The fleet name to display. The existing DisplayName is unset if null is passed.',
          }),
        ),
        OptimizeForEndUserLocation: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'The option to optimize for better performance by routing traffic through the closest AWS Region to users, which may be outside of your home Region.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
