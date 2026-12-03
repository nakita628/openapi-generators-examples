import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const updateAuditStreamConfigurationHandler = new Hono().post(
  '/updateAuditStreamConfiguration',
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
        AuditStreamArn: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^arn:aws:kinesis:.+:[0-9]{12}:stream\/AmazonWorkLink-.*$/),
          ).annotate({
            description:
              'The ARN of the Amazon Kinesis data stream that receives the audit events.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
