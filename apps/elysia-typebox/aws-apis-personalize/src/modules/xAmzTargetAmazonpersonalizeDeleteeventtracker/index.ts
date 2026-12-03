import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  DeleteEventTrackerRequestSchema,
  InvalidInputExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeDeleteeventtrackerModel } from './model'

export const xAmzTargetAmazonpersonalizeDeleteeventtracker = new Elysia()
  .model({
    Arn: ArnSchema,
    DeleteEventTrackerRequest: DeleteEventTrackerRequestSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.DeleteEventTracker', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonpersonalizeDeleteeventtrackerModel.DeleteEventTrackerHeaders,
    body: 'DeleteEventTrackerRequest',
    response: {
      200: t.Void(),
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the event tracker. Does not delete the event-interactions dataset from the associated dataset group. For more information on event trackers, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateEventTracker.html">CreateEventTracker</a>.',
      operationId: 'DeleteEventTracker',
    },
  })
