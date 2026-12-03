import { Elysia } from 'elysia'
import {
  ArnTypeSchema,
  BooleanTypeSchema,
  DependencyTimeoutExceptionSchema,
  InvalidMarkerExceptionSchema,
  KMSInternalExceptionSchema,
  KeyIdTypeSchema,
  KeyListSchema,
  KeyListEntrySchema,
  LimitTypeSchema,
  ListKeysRequestSchema,
  ListKeysResponseSchema,
  MarkerTypeSchema,
} from '../../components/schemas'
import { XAmzTargetTrentserviceListkeysModel } from './model'

export const xAmzTargetTrentserviceListkeys = new Elysia()
  .model({
    ArnType: ArnTypeSchema,
    BooleanType: BooleanTypeSchema,
    DependencyTimeoutException: DependencyTimeoutExceptionSchema,
    InvalidMarkerException: InvalidMarkerExceptionSchema,
    KMSInternalException: KMSInternalExceptionSchema,
    KeyIdType: KeyIdTypeSchema,
    KeyList: KeyListSchema,
    KeyListEntry: KeyListEntrySchema,
    LimitType: LimitTypeSchema,
    ListKeysRequest: ListKeysRequestSchema,
    ListKeysResponse: ListKeysResponseSchema,
    MarkerType: MarkerTypeSchema,
  })
  .post('/#X-Amz-Target=TrentService.ListKeys', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetTrentserviceListkeysModel.ListKeysQuery,
    headers: XAmzTargetTrentserviceListkeysModel.ListKeysHeaders,
    body: 'ListKeysRequest',
    response: {
      200: 'ListKeysResponse',
      480: 'DependencyTimeoutException',
      481: 'KMSInternalException',
      482: 'InvalidMarkerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets a list of all KMS keys in the caller\'s Amazon Web Services account and Region.</p> <p> <b>Cross-account use</b>: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account.</p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:ListKeys</a> (IAM policy)</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>CreateKey</a> </p> </li> <li> <p> <a>DescribeKey</a> </p> </li> <li> <p> <a>ListAliases</a> </p> </li> <li> <p> <a>ListResourceTags</a> </p> </li> </ul>',
      operationId: 'ListKeys',
    },
  })
