import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DescribeDetectorRequestSchema,
  DescribeDetectorResultSchema,
  DetectorVersionMaxResultsSchema,
  DetectorVersionStatusSchema,
  DetectorVersionSummarySchema,
  DetectorVersionSummaryListSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  DescriptionSchema,
  FraudDetectorArnSchema,
  IdentifierSchema,
  StringSchema,
  TimeSchema,
  WholeNumberVersionStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeDescribedetectorModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeDescribedetector = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DescribeDetectorRequest: DescribeDetectorRequestSchema,
    DescribeDetectorResult: DescribeDetectorResultSchema,
    DetectorVersionMaxResults: DetectorVersionMaxResultsSchema,
    DetectorVersionStatus: DetectorVersionStatusSchema,
    DetectorVersionSummary: DetectorVersionSummarySchema,
    DetectorVersionSummaryList: DetectorVersionSummaryListSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Description: DescriptionSchema,
    FraudDetectorArn: FraudDetectorArnSchema,
    Identifier: IdentifierSchema,
    String: StringSchema,
    Time: TimeSchema,
    WholeNumberVersionString: WholeNumberVersionStringSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.DescribeDetector', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeDescribedetectorModel.DescribeDetectorHeaders,
    body: 'DescribeDetectorRequest',
    response: {
      200: 'DescribeDetectorResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Gets all versions for a specified detector.',
      operationId: 'DescribeDetector',
    },
  })
