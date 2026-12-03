import { Elysia } from 'elysia'
import {
  ConstraintViolationExceptionSchema,
  DescribeReportCreationInputSchema,
  DescribeReportCreationOutputSchema,
  ErrorMessageSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  S3LocationSchema,
  StatusSchema,
  ThrottledExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetResourcegroupstaggingapi20170126DescribereportcreationModel } from './model'

export const xAmzTargetResourcegroupstaggingapi20170126Describereportcreation = new Elysia()
  .model({
    ConstraintViolationException: ConstraintViolationExceptionSchema,
    DescribeReportCreationInput: DescribeReportCreationInputSchema,
    DescribeReportCreationOutput: DescribeReportCreationOutputSchema,
    ErrorMessage: ErrorMessageSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    S3Location: S3LocationSchema,
    Status: StatusSchema,
    ThrottledException: ThrottledExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.DescribeReportCreation',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetResourcegroupstaggingapi20170126DescribereportcreationModel.DescribeReportCreationHeaders,
      body: 'DescribeReportCreationInput',
      response: {
        200: 'DescribeReportCreationOutput',
        480: 'ConstraintViolationException',
        481: 'InternalServiceException',
        482: 'InvalidParameterException',
        483: 'ThrottledException',
      },
      detail: {
        tags: [],
        description:
          "<p>Describes the status of the <code>StartReportCreation</code> operation. </p> <p>You can call this operation only from the organization's management account and from the us-east-1 Region.</p>",
        operationId: 'DescribeReportCreation',
      },
    },
  )
