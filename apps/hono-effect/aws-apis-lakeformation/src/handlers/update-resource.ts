import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const updateResourceHandler = new Hono().post(
  '/UpdateResource',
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
        RoleArn: Schema.String.check(Schema.isPattern(/arn:aws:iam::[0-9]*:role\/.*/)).annotate({
          description: 'The new role to use for the given resource registered in Lake Formation.',
        }),
        ResourceArn: Schema.String.annotate({ description: 'The resource ARN.' }),
        WithFederation: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Whether or not the resource is a federated resource.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
