import { Elysia, t } from 'elysia'
import {
  ClientTokenSchema,
  ContinuationTokenSchema,
  CurrentRevisionSchema,
  ExecutionDetailsSchema,
  ExecutionIdSchema,
  ExecutionSummarySchema,
  InvalidClientTokenExceptionSchema,
  InvalidJobStateExceptionSchema,
  JobNotFoundExceptionSchema,
  PercentageSchema,
  PutThirdPartyJobSuccessResultInputSchema,
  RevisionSchema,
  RevisionChangeIdentifierSchema,
  RevisionSummarySchema,
  ThirdPartyJobIdSchema,
  TimeSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709PutthirdpartyjobsuccessresultModel } from './model'

export const xAmzTargetCodepipeline20150709Putthirdpartyjobsuccessresult = new Elysia()
  .model({
    ClientToken: ClientTokenSchema,
    ContinuationToken: ContinuationTokenSchema,
    CurrentRevision: CurrentRevisionSchema,
    ExecutionDetails: ExecutionDetailsSchema,
    ExecutionId: ExecutionIdSchema,
    ExecutionSummary: ExecutionSummarySchema,
    InvalidClientTokenException: InvalidClientTokenExceptionSchema,
    InvalidJobStateException: InvalidJobStateExceptionSchema,
    JobNotFoundException: JobNotFoundExceptionSchema,
    Percentage: PercentageSchema,
    PutThirdPartyJobSuccessResultInput: PutThirdPartyJobSuccessResultInputSchema,
    Revision: RevisionSchema,
    RevisionChangeIdentifier: RevisionChangeIdentifierSchema,
    RevisionSummary: RevisionSummarySchema,
    ThirdPartyJobId: ThirdPartyJobIdSchema,
    Time: TimeSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=CodePipeline_20150709.PutThirdPartyJobSuccessResult',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetCodepipeline20150709PutthirdpartyjobsuccessresultModel.PutThirdPartyJobSuccessResultHeaders,
      body: 'PutThirdPartyJobSuccessResultInput',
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
          'Represents the success of a third party job as returned to the pipeline by a job worker. Used for partner actions only.',
        operationId: 'PutThirdPartyJobSuccessResult',
      },
    },
  )
