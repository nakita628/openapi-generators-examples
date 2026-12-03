import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'SageMaker.PutModelPackageGroupPolicy'",
    }),
  ),
  validator('json', PutModelPackageGroupPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
