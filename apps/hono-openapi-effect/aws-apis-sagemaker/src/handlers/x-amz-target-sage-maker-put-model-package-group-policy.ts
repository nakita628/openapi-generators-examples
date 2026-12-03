import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  PutModelPackageGroupPolicyOutputSchema,
  PutModelPackageGroupPolicyInputSchema,
} from '../components'

export const xAmzTargetSageMakerPutModelPackageGroupPolicyHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy',
  describeRoute({
    operationId: 'PutModelPackageGroupPolicy',
    description:
      'Adds a resouce policy to control access to a model group. For information about resoure policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_identity-vs-resource.html">Identity-based policies and resource-based policies</a> in the <i>Amazon Web Services Identity and Access Management User Guide.</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(PutModelPackageGroupPolicyOutputSchema)),
          },
        },
      },
    },
  }),
  validator(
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
        'x-amz-target': Schema.Literal('SageMaker.PutModelPackageGroupPolicy'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(PutModelPackageGroupPolicyInputSchema)),
  (c) => { throw new Error('Not implemented') },
)
