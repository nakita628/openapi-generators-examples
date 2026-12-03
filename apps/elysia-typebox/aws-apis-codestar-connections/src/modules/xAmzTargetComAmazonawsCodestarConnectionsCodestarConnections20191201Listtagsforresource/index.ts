import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  ListTagsForResourceInputSchema,
  ListTagsForResourceOutputSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201ListtagsforresourceModel } from './model'

export const xAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201Listtagsforresource =
  new Elysia()
    .model({
      AmazonResourceName: AmazonResourceNameSchema,
      ListTagsForResourceInput: ListTagsForResourceInputSchema,
      ListTagsForResourceOutput: ListTagsForResourceOutputSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      Tag: TagSchema,
      TagKey: TagKeySchema,
      TagList: TagListSchema,
      TagValue: TagValueSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201ListtagsforresourceModel.ListTagsForResourceHeaders,
        body: 'ListTagsForResourceInput',
        response: { 200: 'ListTagsForResourceOutput', 480: 'ResourceNotFoundException' },
        detail: {
          tags: [],
          description:
            'Gets the set of key-value pairs (metadata) that are used to manage the resource.',
          operationId: 'ListTagsForResource',
        },
      },
    )
