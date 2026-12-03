import { Elysia } from 'elysia'
import {
  BooleanTypeSchema,
  InvalidArnExceptionSchema,
  InvalidMarkerExceptionSchema,
  KMSInternalExceptionSchema,
  KeyIdTypeSchema,
  LimitTypeSchema,
  ListResourceTagsRequestSchema,
  ListResourceTagsResponseSchema,
  MarkerTypeSchema,
  NotFoundExceptionSchema,
  TagSchema,
  TagKeyTypeSchema,
  TagListSchema,
  TagValueTypeSchema,
} from '../../components/schemas'
import { XAmzTargetTrentserviceListresourcetagsModel } from './model'

export const xAmzTargetTrentserviceListresourcetags = new Elysia()
  .model({
    BooleanType: BooleanTypeSchema,
    InvalidArnException: InvalidArnExceptionSchema,
    InvalidMarkerException: InvalidMarkerExceptionSchema,
    KMSInternalException: KMSInternalExceptionSchema,
    KeyIdType: KeyIdTypeSchema,
    LimitType: LimitTypeSchema,
    ListResourceTagsRequest: ListResourceTagsRequestSchema,
    ListResourceTagsResponse: ListResourceTagsResponseSchema,
    MarkerType: MarkerTypeSchema,
    NotFoundException: NotFoundExceptionSchema,
    Tag: TagSchema,
    TagKeyType: TagKeyTypeSchema,
    TagList: TagListSchema,
    TagValueType: TagValueTypeSchema,
  })
  .post('/#X-Amz-Target=TrentService.ListResourceTags', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetTrentserviceListresourcetagsModel.ListResourceTagsQuery,
    headers: XAmzTargetTrentserviceListresourcetagsModel.ListResourceTagsHeaders,
    body: 'ListResourceTagsRequest',
    response: {
      200: 'ListResourceTagsResponse',
      480: 'KMSInternalException',
      481: 'NotFoundException',
      482: 'InvalidArnException',
      483: 'InvalidMarkerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns all tags on the specified KMS key.</p> <p>For general information about tags, including the format and syntax, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services resources</a> in the <i>Amazon Web Services General Reference</i>. For information about using tags in KMS, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/tagging-keys.html">Tagging keys</a>.</p> <p> <b>Cross-account use</b>: No. You cannot perform this operation on a KMS key in a different Amazon Web Services account.</p> <p> <b>Required permissions</b>: <a href="https://docs.aws.amazon.com/kms/latest/developerguide/kms-api-permissions-reference.html">kms:ListResourceTags</a> (key policy)</p> <p> <b>Related operations:</b> </p> <ul> <li> <p> <a>CreateKey</a> </p> </li> <li> <p> <a>ReplicateKey</a> </p> </li> <li> <p> <a>TagResource</a> </p> </li> <li> <p> <a>UntagResource</a> </p> </li> </ul>',
      operationId: 'ListResourceTags',
    },
  })
