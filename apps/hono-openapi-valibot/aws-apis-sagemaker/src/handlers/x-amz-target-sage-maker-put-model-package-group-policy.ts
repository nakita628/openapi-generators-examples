import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          'application/json': { schema: resolver(PutModelPackageGroupPolicyOutputSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('SageMaker.PutModelPackageGroupPolicy'),
    }),
  ),
  validator('json', PutModelPackageGroupPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
