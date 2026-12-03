import { Elysia } from 'elysia'
import {
  ArnSchema,
  DataDestinationSchema,
  DescribePredictorBacktestExportJobRequestSchema,
  DescribePredictorBacktestExportJobResponseSchema,
  FormatSchema,
  InvalidInputExceptionSchema,
  KMSKeyArnSchema,
  MessageSchema,
  NameSchema,
  ResourceNotFoundExceptionSchema,
  S3ConfigSchema,
  S3PathSchema,
  StatusSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonforecastDescribepredictorbacktestexportjobModel } from './model'

export const xAmzTargetAmazonforecastDescribepredictorbacktestexportjob = new Elysia()
  .model({
    Arn: ArnSchema,
    DataDestination: DataDestinationSchema,
    DescribePredictorBacktestExportJobRequest: DescribePredictorBacktestExportJobRequestSchema,
    DescribePredictorBacktestExportJobResponse: DescribePredictorBacktestExportJobResponseSchema,
    Format: FormatSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    KMSKeyArn: KMSKeyArnSchema,
    Message: MessageSchema,
    Name: NameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    S3Config: S3ConfigSchema,
    S3Path: S3PathSchema,
    Status: StatusSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonForecast.DescribePredictorBacktestExportJob',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonforecastDescribepredictorbacktestexportjobModel.DescribePredictorBacktestExportJobHeaders,
      body: 'DescribePredictorBacktestExportJobRequest',
      response: {
        200: 'DescribePredictorBacktestExportJobResponse',
        480: 'InvalidInputException',
        481: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          '<p>Describes a predictor backtest export job created using the <a>CreatePredictorBacktestExportJob</a> operation.</p> <p>In addition to listing the properties provided by the user in the <code>CreatePredictorBacktestExportJob</code> request, this operation lists the following properties:</p> <ul> <li> <p> <code>CreationTime</code> </p> </li> <li> <p> <code>LastModificationTime</code> </p> </li> <li> <p> <code>Status</code> </p> </li> <li> <p> <code>Message</code> (if an error occurred)</p> </li> </ul>',
        operationId: 'DescribePredictorBacktestExportJob',
      },
    },
  )
