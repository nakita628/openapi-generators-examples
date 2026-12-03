import { Elysia } from 'elysia'
import {
  ConformancePackArnSchema,
  ConformancePackIdSchema,
  ConformancePackNameSchema,
  ConformancePackNamesListSchema,
  ConformancePackStateSchema,
  ConformancePackStatusDetailSchema,
  ConformancePackStatusDetailsListSchema,
  ConformancePackStatusReasonSchema,
  DateSchema,
  DescribeConformancePackStatusRequestSchema,
  DescribeConformancePackStatusResponseSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterValueExceptionSchema,
  NextTokenSchema,
  PageSizeLimitSchema,
  StackArnSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDescribeconformancepackstatusModel } from './model'

export const xAmzTargetStarlingdoveserviceDescribeconformancepackstatus = new Elysia()
  .model({
    ConformancePackArn: ConformancePackArnSchema,
    ConformancePackId: ConformancePackIdSchema,
    ConformancePackName: ConformancePackNameSchema,
    ConformancePackNamesList: ConformancePackNamesListSchema,
    ConformancePackState: ConformancePackStateSchema,
    ConformancePackStatusDetail: ConformancePackStatusDetailSchema,
    ConformancePackStatusDetailsList: ConformancePackStatusDetailsListSchema,
    ConformancePackStatusReason: ConformancePackStatusReasonSchema,
    Date: DateSchema,
    DescribeConformancePackStatusRequest: DescribeConformancePackStatusRequestSchema,
    DescribeConformancePackStatusResponse: DescribeConformancePackStatusResponseSchema,
    InvalidLimitException: InvalidLimitExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    NextToken: NextTokenSchema,
    PageSizeLimit: PageSizeLimitSchema,
    StackArn: StackArnSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DescribeConformancePackStatus',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceDescribeconformancepackstatusModel.DescribeConformancePackStatusQuery,
      headers:
        XAmzTargetStarlingdoveserviceDescribeconformancepackstatusModel.DescribeConformancePackStatusHeaders,
      body: 'DescribeConformancePackStatusRequest',
      response: {
        200: 'DescribeConformancePackStatusResponse',
        480: 'InvalidLimitException',
        481: 'InvalidNextTokenException',
        482: 'InvalidParameterValueException',
      },
      detail: {
        tags: [],
        description:
          '<p>Provides one or more conformance packs deployment status.</p> <note> <p>If there are no conformance packs then you will see an empty result.</p> </note>',
        operationId: 'DescribeConformancePackStatus',
      },
    },
  )
