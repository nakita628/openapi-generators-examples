import { Elysia } from 'elysia'
import {
  BooleanTypeSchema,
  DependencyTimeoutExceptionSchema,
  InvalidArnExceptionSchema,
  KMSInternalExceptionSchema,
  KMSInvalidStateExceptionSchema,
  KeyIdTypeSchema,
  LimitTypeSchema,
  ListKeyPoliciesRequestSchema,
  ListKeyPoliciesResponseSchema,
  MarkerTypeSchema,
  NotFoundExceptionSchema,
  PolicyNameListSchema,
  PolicyNameTypeSchema,
} from '../../components/schemas'
import { XAmzTargetTrentserviceListkeypoliciesModel } from './model'

export const xAmzTargetTrentserviceListkeypolicies = new Elysia()
  .model({
    BooleanType: BooleanTypeSchema,
    DependencyTimeoutException: DependencyTimeoutExceptionSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    KMSInternalException: KMSInternalExceptionSchema,
    KMSInvalidStateException: KMSInvalidStateExceptionSchema,
    KeyIdType: KeyIdTypeSchema,
    LimitType: LimitTypeSchema,
    ListKeyPoliciesRequest: ListKeyPoliciesRequestSchema,
    ListKeyPoliciesResponse: ListKeyPoliciesResponseSchema,
    MarkerType: MarkerTypeSchema,
    NotFoundException: NotFoundExceptionSchema,
    PolicyNameList: PolicyNameListSchema,
    PolicyNameType: PolicyNameTypeSchema,
  })
  .post('/#X-Amz-Target=TrentService.ListKeyPolicies', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetTrentserviceListkeypoliciesModel.ListKeyPoliciesQuery,
    headers: XAmzTargetTrentserviceListkeypoliciesModel.ListKeyPoliciesHeaders,
    body: 'ListKeyPoliciesRequest',
    response: {
      200: 'ListKeyPoliciesResponse',
      480: 'NotFoundException',
      481: 'InvalidArnException',
      482: 'DependencyTimeoutException',
      483: 'KMSInternalException',
      484: 'KMSInvalidStateException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets the names of the key policies that are attached to a KMS key. This operation is designed to get policy names that you can use in a <a>GetKeyPolicy</a> operation. However, the only valid policy name is <code>default</code>. </p> <p> <b>Cross-account use</b>: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account.</p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:ListKeyPolicies</a> (key policy)</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>GetKeyPolicy</a> </p> </li> <li> <p> <a>PutKeyPolicy</a> </p> </li> </ul>',
      operationId: 'ListKeyPolicies',
    },
  })
