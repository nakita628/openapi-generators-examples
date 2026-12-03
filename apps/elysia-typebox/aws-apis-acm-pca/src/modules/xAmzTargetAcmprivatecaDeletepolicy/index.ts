import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  DeletePolicyRequestSchema,
  InvalidArnExceptionSchema,
  InvalidStateExceptionSchema,
  LockoutPreventedExceptionSchema,
  RequestFailedExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAcmprivatecaDeletepolicyModel } from './model'

export const xAmzTargetAcmprivatecaDeletepolicy = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeletePolicyRequest: DeletePolicyRequestSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    LockoutPreventedException: LockoutPreventedExceptionSchema,
    RequestFailedException: RequestFailedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=ACMPrivateCA.DeletePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAcmprivatecaDeletepolicyModel.DeletePolicyHeaders,
    body: 'DeletePolicyRequest',
    response: {
      200: t.Void(),
      480: 'ConcurrentModificationException',
      481: 'InvalidArnException',
      482: 'InvalidStateException',
      483: 'LockoutPreventedException',
      484: 'RequestFailedException',
      485: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the resource-based policy attached to a private CA. Deletion will remove any access that the policy has granted. If there is no policy attached to the private CA, this action will return successful.</p> <p>If you delete a policy that was applied through Amazon Web Services Resource Access Manager (RAM), the CA will be removed from all shares in which it was included. </p> <p>The Certificate Manager Service Linked Role that the policy supports is not affected when you delete the policy. </p> <p>The current policy can be shown with <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_GetPolicy.html">GetPolicy</a> and updated with <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_PutPolicy.html">PutPolicy</a>.</p> <p class="title"> <b>About Policies</b> </p> <ul> <li> <p>A policy grants access on a private CA to an Amazon Web Services customer account, to Amazon Web Services Organizations, or to an Amazon Web Services Organizations unit. Policies are under the control of a CA administrator. For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/pca-rbp.html">Using a Resource Based Policy with Amazon Web Services Private CA</a>.</p> </li> <li> <p>A policy permits a user of Certificate Manager (ACM) to issue ACM certificates signed by a CA in another account.</p> </li> <li> <p>For ACM to manage automatic renewal of these certificates, the ACM user must configure a Service Linked Role (SLR). The SLR allows the ACM service to assume the identity of the user, subject to confirmation against the Amazon Web Services Private CA policy. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-slr.html">Using a Service Linked Role with ACM</a>.</p> </li> <li> <p>Updates made in Amazon Web Services Resource Manager (RAM) are reflected in policies. For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/pca-ram.html">Attach a Policy for Cross-Account Access</a>.</p> </li> </ul>',
      operationId: 'DeletePolicy',
    },
  })
