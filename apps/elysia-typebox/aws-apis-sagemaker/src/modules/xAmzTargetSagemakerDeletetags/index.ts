import { Elysia } from 'elysia'
import {
  DeleteTagsInputSchema,
  DeleteTagsOutputSchema,
  ResourceArnSchema,
  TagKeySchema,
  TagKeyListSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDeletetagsModel } from './model'

export const xAmzTargetSagemakerDeletetags = new Elysia()
  .model({
    DeleteTagsInput: DeleteTagsInputSchema,
    DeleteTagsOutput: DeleteTagsOutputSchema,
    ResourceArn: ResourceArnSchema,
    TagKey: TagKeySchema,
    TagKeyList: TagKeyListSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DeleteTags', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDeletetagsModel.DeleteTagsHeaders,
    body: 'DeleteTagsInput',
    response: { 200: 'DeleteTagsOutput' },
    detail: {
      tags: [],
      description:
        "<p>Deletes the specified tags from an SageMaker resource.</p> <p>To list a resource's tags, use the <code>ListTags</code> API. </p> <note> <p>When you call this API to delete tags from a hyperparameter tuning job, the deleted tags are not removed from training jobs that the hyperparameter tuning job launched before you called this API.</p> </note> <note> <p>When you call this API to delete tags from a SageMaker Studio Domain or User Profile, the deleted tags are not removed from Apps that the SageMaker Studio Domain or User Profile launched before you called this API.</p> </note>",
      operationId: 'DeleteTags',
    },
  })
