import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GetModelPackageGroupPolicyOutputSchema,
  GetModelPackageGroupPolicyInputSchema,
} from '../components'

export const xAmzTargetSageMakerGetModelPackageGroupPolicyHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy',
  describeRoute({
    operationId: 'GetModelPackageGroupPolicy',
    description:
      'Gets a resource policy that manages access for a model group. For information about resource policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_identity-vs-resource.html">Identity-based policies and resource-based policies</a> in the <i>Amazon Web Services Identity and Access Management User Guide.</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetModelPackageGroupPolicyOutputSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('SageMaker.GetModelPackageGroupPolicy'),
    }),
  ),
  validator('json', GetModelPackageGroupPolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
