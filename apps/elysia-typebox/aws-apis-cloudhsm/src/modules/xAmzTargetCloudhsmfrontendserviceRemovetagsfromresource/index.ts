import { Elysia } from 'elysia'
import {
  CloudHsmInternalExceptionSchema,
  CloudHsmServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  RemoveTagsFromResourceRequestSchema,
  RemoveTagsFromResourceResponseSchema,
  StringSchema,
  TagKeySchema,
  TagKeyListSchema,
} from '../../components/schemas'
import { XAmzTargetCloudhsmfrontendserviceRemovetagsfromresourceModel } from './model'

export const xAmzTargetCloudhsmfrontendserviceRemovetagsfromresource = new Elysia()
  .model({
    CloudHsmInternalException: CloudHsmInternalExceptionSchema,
    CloudHsmServiceException: CloudHsmServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    RemoveTagsFromResourceRequest: RemoveTagsFromResourceRequestSchema,
    RemoveTagsFromResourceResponse: RemoveTagsFromResourceResponseSchema,
    String: StringSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
  })
  .post(
    '/#X-Amz-Target=CloudHsmFrontendService.RemoveTagsFromResource',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCloudhsmfrontendserviceRemovetagsfromresourceModel.RemoveTagsFromResourceHeaders,
      body: 'RemoveTagsFromResourceRequest',
      response: {
        200: 'RemoveTagsFromResourceResponse',
        480: 'CloudHsmServiceException',
        481: 'CloudHsmInternalException',
        482: 'InvalidRequestException',
      },
      detail: {
        tags: [],
        description:
          '<p>This is documentation for <b>AWS CloudHSM Classic</b>. For more information, see <a href="http://aws.amazon.com/cloudhsm/faqs-classic/">AWS CloudHSM Classic FAQs</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/classic/userguide/">AWS CloudHSM Classic User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/classic/APIReference/">AWS CloudHSM Classic API Reference</a>.</p> <p> <b>For information about the current version of AWS CloudHSM</b>, see <a href="http://aws.amazon.com/cloudhsm/">AWS CloudHSM</a>, the <a href="https://docs.aws.amazon.com/cloudhsm/latest/userguide/">AWS CloudHSM User Guide</a>, and the <a href="https://docs.aws.amazon.com/cloudhsm/latest/APIReference/">AWS CloudHSM API Reference</a>.</p> <p>Removes one or more tags from the specified AWS CloudHSM resource.</p> <p>To remove a tag, specify only the tag key to remove (not the value). To overwrite the value for an existing tag, use <a>AddTagsToResource</a>.</p>',
        operationId: 'RemoveTagsFromResource',
      },
    },
  )
