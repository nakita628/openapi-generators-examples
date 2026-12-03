import { Elysia } from 'elysia'
import {
  EntityRecognizerArnSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StopTrainingEntityRecognizerRequestSchema,
  StopTrainingEntityRecognizerResponseSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127StoptrainingentityrecognizerModel } from './model'

export const xAmzTargetComprehend20171127Stoptrainingentityrecognizer = new Elysia()
  .model({
    EntityRecognizerArn: EntityRecognizerArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopTrainingEntityRecognizerRequest: StopTrainingEntityRecognizerRequestSchema,
    StopTrainingEntityRecognizerResponse: StopTrainingEntityRecognizerResponseSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=Comprehend_20171127.StopTrainingEntityRecognizer',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComprehend20171127StoptrainingentityrecognizerModel.StopTrainingEntityRecognizerHeaders,
      body: 'StopTrainingEntityRecognizerRequest',
      response: {
        200: 'StopTrainingEntityRecognizerResponse',
        480: 'InvalidRequestException',
        481: 'TooManyRequestsException',
        482: 'ResourceNotFoundException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          '<p>Stops an entity recognizer training job while in progress.</p> <p>If the training job state is <code>TRAINING</code>, the job is marked for termination and put into the <code>STOP_REQUESTED</code> state. If the training job completes before it can be stopped, it is put into the <code>TRAINED</code>; otherwise the training job is stopped and putted into the <code>STOPPED</code> state and the service sends back an HTTP 200 response with an empty HTTP body.</p>',
        operationId: 'StopTrainingEntityRecognizer',
      },
    },
  )
