import { Elysia } from 'elysia'
import {
  DescribeMaintenanceWindowTargetsRequestSchema,
  DescribeMaintenanceWindowTargetsResultSchema,
  DoesNotExistExceptionSchema,
  InternalServerErrorSchema,
  MaintenanceWindowDescriptionSchema,
  MaintenanceWindowFilterSchema,
  MaintenanceWindowFilterKeySchema,
  MaintenanceWindowFilterListSchema,
  MaintenanceWindowFilterValueSchema,
  MaintenanceWindowFilterValuesSchema,
  MaintenanceWindowIdSchema,
  MaintenanceWindowMaxResultsSchema,
  MaintenanceWindowNameSchema,
  MaintenanceWindowResourceTypeSchema,
  MaintenanceWindowTargetSchema,
  MaintenanceWindowTargetIdSchema,
  MaintenanceWindowTargetListSchema,
  NextTokenSchema,
  OwnerInformationSchema,
  TargetSchema,
  TargetKeySchema,
  TargetValueSchema,
  TargetValuesSchema,
  TargetsSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDescribemaintenancewindowtargetsModel } from './model'

export const xAmzTargetAmazonssmDescribemaintenancewindowtargets = new Elysia()
  .model({
    DescribeMaintenanceWindowTargetsRequest: DescribeMaintenanceWindowTargetsRequestSchema,
    DescribeMaintenanceWindowTargetsResult: DescribeMaintenanceWindowTargetsResultSchema,
    DoesNotExistException: DoesNotExistExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    MaintenanceWindowDescription: MaintenanceWindowDescriptionSchema,
    MaintenanceWindowFilter: MaintenanceWindowFilterSchema,
    MaintenanceWindowFilterKey: MaintenanceWindowFilterKeySchema,
    MaintenanceWindowFilterList: MaintenanceWindowFilterListSchema,
    MaintenanceWindowFilterValue: MaintenanceWindowFilterValueSchema,
    MaintenanceWindowFilterValues: MaintenanceWindowFilterValuesSchema,
    MaintenanceWindowId: MaintenanceWindowIdSchema,
    MaintenanceWindowMaxResults: MaintenanceWindowMaxResultsSchema,
    MaintenanceWindowName: MaintenanceWindowNameSchema,
    MaintenanceWindowResourceType: MaintenanceWindowResourceTypeSchema,
    MaintenanceWindowTarget: MaintenanceWindowTargetSchema,
    MaintenanceWindowTargetId: MaintenanceWindowTargetIdSchema,
    MaintenanceWindowTargetList: MaintenanceWindowTargetListSchema,
    NextToken: NextTokenSchema,
    OwnerInformation: OwnerInformationSchema,
    Target: TargetSchema,
    TargetKey: TargetKeySchema,
    TargetValue: TargetValueSchema,
    TargetValues: TargetValuesSchema,
    Targets: TargetsSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowTargets',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazonssmDescribemaintenancewindowtargetsModel.DescribeMaintenanceWindowTargetsQuery,
      headers:
        XAmzTargetAmazonssmDescribemaintenancewindowtargetsModel.DescribeMaintenanceWindowTargetsHeaders,
      body: 'DescribeMaintenanceWindowTargetsRequest',
      response: {
        200: 'DescribeMaintenanceWindowTargetsResult',
        480: 'DoesNotExistException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description: 'Lists the targets registered with the maintenance window.',
        operationId: 'DescribeMaintenanceWindowTargets',
      },
    },
  )
