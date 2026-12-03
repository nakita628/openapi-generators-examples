import { Elysia, t } from 'elysia'
import {
  AWSPolicySchema,
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  InvalidArnExceptionSchema,
  InvalidPolicyExceptionSchema,
  InvalidStateExceptionSchema,
  LockoutPreventedExceptionSchema,
  PutPolicyRequestSchema,
  RequestFailedExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAcmprivatecaPutpolicyModel } from './model'

export const xAmzTargetAcmprivatecaPutpolicy = new Elysia()
  .model({
    AWSPolicy: AWSPolicySchema,
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    InvalidPolicyException: InvalidPolicyExceptionSchema,
    InvalidStateException: InvalidStateExceptionSchema,
    LockoutPreventedException: LockoutPreventedExceptionSchema,
    PutPolicyRequest: PutPolicyRequestSchema,
    RequestFailedException: RequestFailedExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=ACMPrivateCA.PutPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAcmprivatecaPutpolicyModel.PutPolicyHeaders,
    body: 'PutPolicyRequest',
    response: {
      200: t.Void(),
      480: 'ConcurrentModificationException',
      481: 'InvalidArnException',
      482: 'InvalidStateException',
      483: 'InvalidPolicyException',
      484: 'LockoutPreventedException',
      485: 'RequestFailedException',
      486: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Attaches a resource-based policy to a private CA. </p> <p>A policy can also be applied by sharing a private CA through Amazon Web Services Resource Access Manager (RAM). For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/pca-ram.html">Attach a Policy for Cross-Account Access</a>.</p> <p>The policy can be displayed with <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_GetPolicy.html">GetPolicy</a> and removed with <a href="https://docs.aws.amazon.com/privateca/latest/APIReference/API_DeletePolicy.html">DeletePolicy</a>.</p> <p class="title"> <b>About Policies</b> </p> <ul> <li> <p>A policy grants access on a private CA to an Amazon Web Services customer account, to Amazon Web Services Organizations, or to an Amazon Web Services Organizations unit. Policies are under the control of a CA administrator. For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/pca-rbp.html">Using a Resource Based Policy with Amazon Web Services Private CA</a>.</p> </li> <li> <p>A policy permits a user of Certificate Manager (ACM) to issue ACM certificates signed by a CA in another account.</p> </li> <li> <p>For ACM to manage automatic renewal of these certificates, the ACM user must configure a Service Linked Role (SLR). The SLR allows the ACM service to assume the identity of the user, subject to confirmation against the Amazon Web Services Private CA policy. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-slr.html">Using a Service Linked Role with ACM</a>.</p> </li> <li> <p>Updates made in Amazon Web Services Resource Manager (RAM) are reflected in policies. For more information, see <a href="https://docs.aws.amazon.com/privateca/latest/userguide/pca-ram.html">Attach a Policy for Cross-Account Access</a>.</p> </li> </ul>',
      operationId: 'PutPolicy',
    },
  })
