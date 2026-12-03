import { Elysia } from 'elysia'
import {
  CloudHsmInternalExceptionSchema,
  CloudHsmServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  ListTagsForResourceRequestSchema,
  ListTagsForResourceResponseSchema,
  StringSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetCloudhsmfrontendserviceListtagsforresourceModel } from './model'

export const xAmzTargetCloudhsmfrontendserviceListtagsforresource = new Elysia()
  .model({
    CloudHsmInternalException: CloudHsmInternalExceptionSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListTagsForResourceRequest: ListTagsForResourceRequestSchema,
    ListTagsForResourceResponse: ListTagsForResourceResponseSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=CloudHsmFrontendService.ListTagsForResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCloudhsmfrontendserviceListtagsforresourceModel.ListTagsForResourceHeaders,
    body: 'ListTagsForResourceRequest',
    response: {
      200: 'ListTagsForResourceResponse',
      480: 'CloudHsmServiceException',
      481: 'CloudHsmInternalException',
      482: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Returns a list of all tags for the specified AWS CloudHSM resource.</p>',
      operationId: 'ListTagsForResource',
    },
  })
