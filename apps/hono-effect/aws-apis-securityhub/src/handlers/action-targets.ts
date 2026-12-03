import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { NonEmptyStringSchema } from '../components'

export const actionTargetsHandler = new Hono()
  .post(
    '/actionTargets',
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
          Name: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
            description: 'The name of the custom action target. Can contain up to 20 characters.',
          }),
          Description: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
            description: 'The description for the custom action target.',
          }),
          Id: Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
            description:
              'The ID for the custom action target. Can contain up to 20 alphanumeric characters.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actionTargets/:ActionTargetArn',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ActionTargetArn: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/actionTargets/:ActionTargetArn',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ ActionTargetArn: Schema.String.check(Schema.isPattern(/.*\S.*/)) }),
      ),
    ),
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
          Name: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
              description: 'The updated name of the custom action target.',
            }),
          ),
          Description: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/.*\S.*/)).annotate({
              description: 'The updated description for the custom action target.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actionTargets/get',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          MaxResults: Schema.optionalKey(Schema.String),
          NextToken: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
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
          ActionTargetArns: Schema.optionalKey(
            Schema.Array(NonEmptyStringSchema).annotate({
              description:
                'A list of custom action target ARNs for the custom action targets to retrieve.',
            }),
          ),
          NextToken: Schema.optionalKey(
            Schema.String.annotate({
              description:
                '<p>The token that is required for pagination. On your first call to the <code>DescribeActionTargets</code> operation, set the value of this parameter to <code>NULL</code>.</p> <p>For subsequent calls to the operation, to continue listing data, set the value of this parameter to the value returned from the previous response.</p>',
            }),
          ),
          MaxResults: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({ description: 'The maximum number of results to return.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
