import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  TagKeySchema,
  TagKeyListSchema,
  UntagResourceInputSchema,
  UntagResourceOutputSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201UntagresourceModel } from './model'

export const xAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201Untagresource =
  new Elysia()
    .model({
      AmazonResourceName: AmazonResourceNameSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      TagKey: TagKeySchema,
      TagKeyList: TagKeyListSchema,
      UntagResourceInput: UntagResourceInputSchema,
      UntagResourceOutput: UntagResourceOutputSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.UntagResource',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201UntagresourceModel.UntagResourceHeaders,
        body: 'UntagResourceInput',
        response: { 200: 'UntagResourceOutput', 480: 'ResourceNotFoundException' },
        detail: {
          tags: [],
          description: 'Removes tags from an AWS resource.',
          operationId: 'UntagResource',
        },
      },
    )
