import { Elysia } from 'elysia'
import {
  EntityNameSchema,
  GetModelPackageGroupPolicyInputSchema,
  GetModelPackageGroupPolicyOutputSchema,
  PolicyStringSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerGetmodelpackagegrouppolicyModel } from './model'

export const xAmzTargetSagemakerGetmodelpackagegrouppolicy = new Elysia()
  .model({
    EntityName: EntityNameSchema,
    GetModelPackageGroupPolicyInput: GetModelPackageGroupPolicyInputSchema,
    GetModelPackageGroupPolicyOutput: GetModelPackageGroupPolicyOutputSchema,
    PolicyString: PolicyStringSchema,
  })
  .post('/#X-Amz-Target=SageMaker.GetModelPackageGroupPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerGetmodelpackagegrouppolicyModel.GetModelPackageGroupPolicyHeaders,
    body: 'GetModelPackageGroupPolicyInput',
    response: { 200: 'GetModelPackageGroupPolicyOutput' },
    detail: {
      tags: [],
      description:
        'Gets a resource policy that manages access for a model group. For information about resource policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_identity-vs-resource.html">Identity-based policies and resource-based policies</a> in the <i>Amazon Web Services Identity and Access Management User Guide.</i>.',
      operationId: 'GetModelPackageGroupPolicy',
    },
  })
