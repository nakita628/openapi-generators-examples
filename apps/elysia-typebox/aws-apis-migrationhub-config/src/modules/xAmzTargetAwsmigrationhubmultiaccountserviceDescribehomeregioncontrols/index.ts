import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ControlIdSchema,
  DescribeHomeRegionControlsMaxResultsSchema,
  DescribeHomeRegionControlsRequestSchema,
  DescribeHomeRegionControlsResultSchema,
  HomeRegionSchema,
  HomeRegionControlSchema,
  HomeRegionControlsSchema,
  InternalServerErrorSchema,
  InvalidInputExceptionSchema,
  RequestedTimeSchema,
  ServiceUnavailableExceptionSchema,
  TargetSchema,
  TargetIdSchema,
  TargetTypeSchema,
  ThrottlingExceptionSchema,
  TokenSchema,
} from '../../components/schemas'
import { XAmzTargetAwsmigrationhubmultiaccountserviceDescribehomeregioncontrolsModel } from './model'

export const xAmzTargetAwsmigrationhubmultiaccountserviceDescribehomeregioncontrols = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ControlId: ControlIdSchema,
    DescribeHomeRegionControlsMaxResults: DescribeHomeRegionControlsMaxResultsSchema,
    DescribeHomeRegionControlsRequest: DescribeHomeRegionControlsRequestSchema,
    DescribeHomeRegionControlsResult: DescribeHomeRegionControlsResultSchema,
    HomeRegion: HomeRegionSchema,
    HomeRegionControl: HomeRegionControlSchema,
    HomeRegionControls: HomeRegionControlsSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    RequestedTime: RequestedTimeSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    Target: TargetSchema,
    TargetId: TargetIdSchema,
    TargetType: TargetTypeSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Token: TokenSchema,
  })
  .post(
    '/#X-Amz-Target=AWSMigrationHubMultiAccountService.DescribeHomeRegionControls',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsmigrationhubmultiaccountserviceDescribehomeregioncontrolsModel.DescribeHomeRegionControlsQuery,
      headers:
        XAmzTargetAwsmigrationhubmultiaccountserviceDescribehomeregioncontrolsModel.DescribeHomeRegionControlsHeaders,
      body: 'DescribeHomeRegionControlsRequest',
      response: {
        200: 'DescribeHomeRegionControlsResult',
        480: 'InternalServerError',
        481: 'ServiceUnavailableException',
        482: 'AccessDeniedException',
        483: 'ThrottlingException',
        484: 'InvalidInputException',
      },
      detail: {
        tags: [],
        description:
          'This API permits filtering on the <code>ControlId</code> and <code>HomeRegion</code> fields.',
        operationId: 'DescribeHomeRegionControls',
      },
    },
  )
