import { Elysia, t } from 'elysia'
import {
  ClientTokenSchema,
  ExecutionIdSchema,
  FailureDetailsSchema,
  FailureTypeSchema,
  InvalidClientTokenExceptionSchema,
  InvalidJobStateExceptionSchema,
  JobNotFoundExceptionSchema,
  MessageSchema,
  PutThirdPartyJobFailureResultInputSchema,
  ThirdPartyJobIdSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709PutthirdpartyjobfailureresultModel } from './model'

export const xAmzTargetCodepipeline20150709Putthirdpartyjobfailureresult = new Elysia()
  .model({
    ClientToken: ClientTokenSchema,
    ExecutionId: ExecutionIdSchema,
    FailureDetails: FailureDetailsSchema,
    FailureType: FailureTypeSchema,
    InvalidClientTokenException: InvalidClientTokenExceptionSchema,
    InvalidJobStateException: InvalidJobStateExceptionSchema,
    JobNotFoundException: JobNotFoundExceptionSchema,
    Message: MessageSchema,
    PutThirdPartyJobFailureResultInput: PutThirdPartyJobFailureResultInputSchema,
    ThirdPartyJobId: ThirdPartyJobIdSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobFailureResult',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodepipeline20150709PutthirdpartyjobfailureresultModel.PutThirdPartyJobFailureResultHeaders,
      body: 'PutThirdPartyJobFailureResultInput',
      response: {
        200: t.Void(),
        480: 'ValidationException',
        481: 'JobNotFoundException',
        482: 'InvalidJobStateException',
        483: 'InvalidClientTokenException',
      },
      detail: {
        tags: [],
        description:
          'Represents the failure of a third party job as returned to the pipeline by a job worker. Used for partner actions only.',
        operationId: 'PutThirdPartyJobFailureResult',
      },
    },
  )
