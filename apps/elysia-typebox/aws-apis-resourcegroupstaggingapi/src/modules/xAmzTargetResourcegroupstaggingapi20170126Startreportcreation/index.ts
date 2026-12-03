import { Elysia } from 'elysia'
import {
  ConcurrentModificationExceptionSchema,
  ConstraintViolationExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidParameterExceptionSchema,
  S3BucketSchema,
  StartReportCreationInputSchema,
  StartReportCreationOutputSchema,
  ThrottledExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetResourcegroupstaggingapi20170126StartreportcreationModel } from './model'

export const xAmzTargetResourcegroupstaggingapi20170126Startreportcreation = new Elysia()
  .model({
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConstraintViolationException: ConstraintViolationExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    S3Bucket: S3BucketSchema,
    StartReportCreationInput: StartReportCreationInputSchema,
    StartReportCreationOutput: StartReportCreationOutputSchema,
    ThrottledException: ThrottledExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=ResourceGroupsTaggingAPI_20170126.StartReportCreation',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetResourcegroupstaggingapi20170126StartreportcreationModel.StartReportCreationHeaders,
      body: 'StartReportCreationInput',
      response: {
        200: 'StartReportCreationOutput',
        480: 'ConcurrentModificationException',
        481: 'ConstraintViolationException',
        482: 'InternalServiceException',
        483: 'InvalidParameterException',
        484: 'ThrottledException',
      },
      detail: {
        tags: [],
        description:
          "<p>Generates a report that lists all tagged resources in the accounts across your organization and tells whether each resource is compliant with the effective tag policy. Compliance data is refreshed daily. The report is generated asynchronously.</p> <p>The generated report is saved to the following location:</p> <p> <code>s3://example-bucket/AwsTagPolicies/o-exampleorgid/YYYY-MM-ddTHH:mm:ssZ/report.csv</code> </p> <p>You can call this operation only from the organization's management account and from the us-east-1 Region.</p>",
        operationId: 'StartReportCreation',
      },
    },
  )
