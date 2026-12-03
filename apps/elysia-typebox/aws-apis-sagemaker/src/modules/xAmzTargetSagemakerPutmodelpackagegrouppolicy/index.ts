import { Elysia } from 'elysia'
import {
  EntityNameSchema,
  ModelPackageGroupArnSchema,
  PolicyStringSchema,
  PutModelPackageGroupPolicyInputSchema,
  PutModelPackageGroupPolicyOutputSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerPutmodelpackagegrouppolicyModel } from './model'

export const xAmzTargetSagemakerPutmodelpackagegrouppolicy = new Elysia()
  .model({
    EntityName: EntityNameSchema,
    ModelPackageGroupArn: ModelPackageGroupArnSchema,
    PolicyString: PolicyStringSchema,
    PutModelPackageGroupPolicyInput: PutModelPackageGroupPolicyInputSchema,
    PutModelPackageGroupPolicyOutput: PutModelPackageGroupPolicyOutputSchema,
  })
  .post('/#X-Amz-Target=SageMaker.PutModelPackageGroupPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerPutmodelpackagegrouppolicyModel.PutModelPackageGroupPolicyHeaders,
    body: 'PutModelPackageGroupPolicyInput',
    response: { 200: 'PutModelPackageGroupPolicyOutput' },
    detail: {
      tags: [],
      description:
        'Adds a resouce policy to control access to a model group. For information about resoure policies, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_identity-vs-resource.html">Identity-based policies and resource-based policies</a> in the <i>Amazon Web Services Identity and Access Management User Guide.</i>.',
      operationId: 'PutModelPackageGroupPolicy',
    },
  })
