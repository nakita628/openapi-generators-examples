import { Elysia } from 'elysia'
import {
  AmazonResourceNameSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagResourceInputSchema,
  TagResourceOutputSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201TagresourceModel } from './model'

export const xAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201Tagresource =
  new Elysia()
    .model({
      AmazonResourceName: AmazonResourceNameSchema,
      LimitExceededException: LimitExceededExceptionSchema,
      ResourceNotFoundException: ResourceNotFoundExceptionSchema,
      Tag: TagSchema,
      TagKey: TagKeySchema,
      TagList: TagListSchema,
      TagResourceInput: TagResourceInputSchema,
      TagResourceOutput: TagResourceOutputSchema,
      TagValue: TagValueSchema,
    })
    .post(
      '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.TagResource',
      ({ headers, body }) => { throw new Error('Not implemented') },
      {
        headers:
          XAmzTargetComAmazonawsCodestarConnectionsCodestarConnections20191201TagresourceModel.TagResourceHeaders,
        body: 'TagResourceInput',
        response: {
          200: 'TagResourceOutput',
          480: 'ResourceNotFoundException',
          481: 'LimitExceededException',
        },
        detail: {
          tags: [],
          description:
            'Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource.',
          operationId: 'TagResource',
        },
      },
    )
