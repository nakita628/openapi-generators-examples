import { Elysia, t } from 'elysia'
import {
  ActionCategorySchema,
  ActionProviderSchema,
  ConcurrentModificationExceptionSchema,
  DeleteCustomActionTypeInputSchema,
  ValidationExceptionSchema,
  VersionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709DeletecustomactiontypeModel } from './model'

export const xAmzTargetCodepipeline20150709Deletecustomactiontype = new Elysia()
  .model({
    ActionCategory: ActionCategorySchema,
    ActionProvider: ActionProviderSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteCustomActionTypeInput: DeleteCustomActionTypeInputSchema,
    ValidationException: ValidationExceptionSchema,
    Version: VersionSchema,
  })
  .post('/#X-Amz-Target=CodePipeline_20150709.DeleteCustomActionType', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetCodepipeline20150709DeletecustomactiontypeModel.DeleteCustomActionTypeHeaders,
    body: 'DeleteCustomActionTypeInput',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ConcurrentModificationException' },
    detail: {
      tags: [],
      description:
        '<p>Marks a custom action as deleted. <code>PollForJobs</code> for the custom action fails after the action is marked for deletion. Used for custom actions only.</p> <important> <p>To re-create a custom action after it has been deleted you must use a string in the version field that has never been used before. This string can be an incremented version number, for example. To restore a deleted custom action, use a JSON file that is identical to the deleted action, including the original string in the version field.</p> </important>',
      operationId: 'DeleteCustomActionType',
    },
  })
