import { Elysia } from 'elysia'
import {
  DocumentClassifierArnSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  StopTrainingDocumentClassifierRequestSchema,
  StopTrainingDocumentClassifierResponseSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetComprehend20171127StoptrainingdocumentclassifierModel } from './model'

export const xAmzTargetComprehend20171127Stoptrainingdocumentclassifier = new Elysia()
  .model({
    DocumentClassifierArn: DocumentClassifierArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopTrainingDocumentClassifierRequest: StopTrainingDocumentClassifierRequestSchema,
    StopTrainingDocumentClassifierResponse: StopTrainingDocumentClassifierResponseSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=Comprehend_20171127.StopTrainingDocumentClassifier',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComprehend20171127StoptrainingdocumentclassifierModel.StopTrainingDocumentClassifierHeaders,
      body: 'StopTrainingDocumentClassifierRequest',
      response: {
        200: 'StopTrainingDocumentClassifierResponse',
        480: 'InvalidRequestException',
        481: 'TooManyRequestsException',
        482: 'ResourceNotFoundException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          '<p>Stops a document classifier training job while in progress.</p> <p>If the training job state is <code>TRAINING</code>, the job is marked for termination and put into the <code>STOP_REQUESTED</code> state. If the training job completes before it can be stopped, it is put into the <code>TRAINED</code>; otherwise the training job is stopped and put into the <code>STOPPED</code> state and the service sends back an HTTP 200 response with an empty HTTP body. </p>',
        operationId: 'StopTrainingDocumentClassifier',
      },
    },
  )
