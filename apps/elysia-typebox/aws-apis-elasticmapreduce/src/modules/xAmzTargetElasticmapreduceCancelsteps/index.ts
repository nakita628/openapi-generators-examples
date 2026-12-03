import { Elysia } from 'elysia'
import {
  CancelStepsInfoSchema,
  CancelStepsInfoListSchema,
  CancelStepsInputSchema,
  CancelStepsOutputSchema,
  CancelStepsRequestStatusSchema,
  InternalServerErrorSchema,
  InvalidRequestExceptionSchema,
  StepCancellationOptionSchema,
  StepIdSchema,
  StepIdsListSchema,
  StringSchema,
  XmlStringMaxLen256Schema,
} from '../../components/schemas'
import { XAmzTargetElasticmapreduceCancelstepsModel } from './model'

export const xAmzTargetElasticmapreduceCancelsteps = new Elysia()
  .model({
    CancelStepsInfo: CancelStepsInfoSchema,
    CancelStepsInfoList: CancelStepsInfoListSchema,
    CancelStepsInput: CancelStepsInputSchema,
    CancelStepsOutput: CancelStepsOutputSchema,
    CancelStepsRequestStatus: CancelStepsRequestStatusSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    StepCancellationOption: StepCancellationOptionSchema,
    StepId: StepIdSchema,
    StepIdsList: StepIdsListSchema,
    String: StringSchema,
    XmlStringMaxLen256: XmlStringMaxLen256Schema,
  })
  .post('/#X-Amz-Target=ElasticMapReduce.CancelSteps', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetElasticmapreduceCancelstepsModel.CancelStepsHeaders,
    body: 'CancelStepsInput',
    response: {
      200: 'CancelStepsOutput',
      480: 'InternalServerError',
      481: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        'Cancels a pending step or steps in a running cluster. Available only in Amazon EMR versions 4.8.0 and later, excluding version 5.0.0. A maximum of 256 steps are allowed in each CancelSteps request. CancelSteps is idempotent but asynchronous; it does not guarantee that a step will be canceled, even if the request is successfully submitted. When you use Amazon EMR versions 5.28.0 and later, you can cancel steps that are in a <code>PENDING</code> or <code>RUNNING</code> state. In earlier versions of Amazon EMR, you can only cancel steps that are in a <code>PENDING</code> state. ',
      operationId: 'CancelSteps',
    },
  })
