import { Elysia } from 'elysia'
import {
  BooleanSchema,
  DeviceArnSchema,
  DeviceDeploymentStatusSchema,
  DeviceDeploymentSummariesSchema,
  DeviceDeploymentSummarySchema,
  DeviceDescriptionSchema,
  DeviceNameSchema,
  EdgeDeploymentPlanArnSchema,
  EntityNameSchema,
  ListMaxResultsSchema,
  ListStageDevicesRequestSchema,
  ListStageDevicesResponseSchema,
  NextTokenSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListstagedevicesModel } from './model'

export const xAmzTargetSagemakerListstagedevices = new Elysia()
  .model({
    Boolean: BooleanSchema,
    DeviceArn: DeviceArnSchema,
    DeviceDeploymentStatus: DeviceDeploymentStatusSchema,
    DeviceDeploymentSummaries: DeviceDeploymentSummariesSchema,
    DeviceDeploymentSummary: DeviceDeploymentSummarySchema,
    DeviceDescription: DeviceDescriptionSchema,
    DeviceName: DeviceNameSchema,
    EdgeDeploymentPlanArn: EdgeDeploymentPlanArnSchema,
    EntityName: EntityNameSchema,
    ListMaxResults: ListMaxResultsSchema,
    ListStageDevicesRequest: ListStageDevicesRequestSchema,
    ListStageDevicesResponse: ListStageDevicesResponseSchema,
    NextToken: NextTokenSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListStageDevices', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListstagedevicesModel.ListStageDevicesQuery,
    headers: XAmzTargetSagemakerListstagedevicesModel.ListStageDevicesHeaders,
    body: 'ListStageDevicesRequest',
    response: { 200: 'ListStageDevicesResponse' },
    detail: {
      tags: [],
      description:
        'Lists devices allocated to the stage, containing detailed device information and deployment status.',
      operationId: 'ListStageDevices',
    },
  })
