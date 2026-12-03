import { Elysia } from 'elysia'
import {
  DescribeMaintenanceWindowsForTargetRequestSchema,
  DescribeMaintenanceWindowsForTargetResultSchema,
  InternalServerErrorSchema,
  MaintenanceWindowIdSchema,
  MaintenanceWindowIdentityForTargetSchema,
  MaintenanceWindowNameSchema,
  MaintenanceWindowResourceTypeSchema,
  MaintenanceWindowSearchMaxResultsSchema,
  MaintenanceWindowsForTargetListSchema,
  NextTokenSchema,
  TargetSchema,
  TargetKeySchema,
  TargetValueSchema,
  TargetValuesSchema,
  TargetsSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDescribemaintenancewindowsfortargetModel } from './model'

export const xAmzTargetAmazonssmDescribemaintenancewindowsfortarget = new Elysia()
  .model({
    DescribeMaintenanceWindowsForTargetRequest: DescribeMaintenanceWindowsForTargetRequestSchema,
    DescribeMaintenanceWindowsForTargetResult: DescribeMaintenanceWindowsForTargetResultSchema,
    InternalServerError: InternalServerErrorSchema,
    MaintenanceWindowId: MaintenanceWindowIdSchema,
    MaintenanceWindowIdentityForTarget: MaintenanceWindowIdentityForTargetSchema,
    MaintenanceWindowName: MaintenanceWindowNameSchema,
    MaintenanceWindowResourceType: MaintenanceWindowResourceTypeSchema,
    MaintenanceWindowSearchMaxResults: MaintenanceWindowSearchMaxResultsSchema,
    MaintenanceWindowsForTargetList: MaintenanceWindowsForTargetListSchema,
    NextToken: NextTokenSchema,
    Target: TargetSchema,
    TargetKey: TargetKeySchema,
    TargetValue: TargetValueSchema,
    TargetValues: TargetValuesSchema,
    Targets: TargetsSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonSSM.DescribeMaintenanceWindowsForTarget',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazonssmDescribemaintenancewindowsfortargetModel.DescribeMaintenanceWindowsForTargetQuery,
      headers:
        XAmzTargetAmazonssmDescribemaintenancewindowsfortargetModel.DescribeMaintenanceWindowsForTargetHeaders,
      body: 'DescribeMaintenanceWindowsForTargetRequest',
      response: { 200: 'DescribeMaintenanceWindowsForTargetResult', 480: 'InternalServerError' },
      detail: {
        tags: [],
        description:
          'Retrieves information about the maintenance window targets or tasks that a managed node is associated with.',
        operationId: 'DescribeMaintenanceWindowsForTarget',
      },
    },
  )
