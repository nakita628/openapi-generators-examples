import { Elysia } from 'elysia'
import {
  ArnSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  UntagResourceRequestSchema,
  UntagResourceResponseSchema,
} from '../../components/schemas'
import { XAmzTargetPhotonadminproxyserviceUntagresourceModel } from './model'

export const xAmzTargetPhotonadminproxyserviceUntagresource = new Elysia()
  .model({
    Arn: ArnSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
    UntagResourceRequest: UntagResourceRequestSchema,
    UntagResourceResponse: UntagResourceResponseSchema,
  })
  .post('/#X-Amz-Target=PhotonAdminProxyService.UntagResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetPhotonadminproxyserviceUntagresourceModel.UntagResourceHeaders,
    body: 'UntagResourceRequest',
    response: { 200: 'UntagResourceResponse', 480: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Disassociates one or more specified tags from the specified AppStream 2.0 resource.</p> <p>To list the current tags for your resources, use <a>ListTagsForResource</a>.</p> <p>For more information about tags, see <a href="https://docs.aws.amazon.com/appstream2/latest/developerguide/tagging-basic.html">Tagging Your Resources</a> in the <i>Amazon AppStream 2.0 Administration Guide</i>.</p>',
      operationId: 'UntagResource',
    },
  })
