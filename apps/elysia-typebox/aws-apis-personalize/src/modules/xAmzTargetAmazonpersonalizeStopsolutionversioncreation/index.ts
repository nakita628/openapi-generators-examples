import { Elysia, t } from 'elysia'
import {
  ArnSchema,
  InvalidInputExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StopSolutionVersionCreationRequestSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeStopsolutionversioncreationModel } from './model'

export const xAmzTargetAmazonpersonalizeStopsolutionversioncreation = new Elysia()
  .model({
    Arn: ArnSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopSolutionVersionCreationRequest: StopSolutionVersionCreationRequestSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.StopSolutionVersionCreation', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonpersonalizeStopsolutionversioncreationModel.StopSolutionVersionCreationHeaders,
    body: 'StopSolutionVersionCreationRequest',
    response: {
      200: t.Void(),
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        '<p>Stops creating a solution version that is in a state of CREATE_PENDING or CREATE IN_PROGRESS. </p> <p>Depending on the current state of the solution version, the solution version state changes as follows:</p> <ul> <li> <p>CREATE_PENDING &gt; CREATE_STOPPED</p> <p>or</p> </li> <li> <p>CREATE_IN_PROGRESS &gt; CREATE_STOPPING &gt; CREATE_STOPPED</p> </li> </ul> <p>You are billed for all of the training completed up until you stop the solution version creation. You cannot resume creating a solution version once it has been stopped.</p>',
      operationId: 'StopSolutionVersionCreation',
    },
  })
