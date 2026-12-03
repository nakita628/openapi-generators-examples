import { Elysia } from 'elysia'
import {
  AgentVersionSchema,
  AgentVersionsSchema,
  DeviceFleetArnSchema,
  DeviceFleetDescriptionSchema,
  DeviceStatsSchema,
  EdgeModelStatSchema,
  EdgeModelStatsSchema,
  EdgeOutputConfigSchema,
  EdgePresetDeploymentTypeSchema,
  EdgeVersionSchema,
  EntityNameSchema,
  GetDeviceFleetReportRequestSchema,
  GetDeviceFleetReportResponseSchema,
  KmsKeyIdSchema,
  LongSchema,
  S3UriSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerGetdevicefleetreportModel } from './model'

export const xAmzTargetSagemakerGetdevicefleetreport = new Elysia()
  .model({
    AgentVersion: AgentVersionSchema,
    AgentVersions: AgentVersionsSchema,
    DeviceFleetArn: DeviceFleetArnSchema,
    DeviceFleetDescription: DeviceFleetDescriptionSchema,
    DeviceStats: DeviceStatsSchema,
    EdgeModelStat: EdgeModelStatSchema,
    EdgeModelStats: EdgeModelStatsSchema,
    EdgeOutputConfig: EdgeOutputConfigSchema,
    EdgePresetDeploymentType: EdgePresetDeploymentTypeSchema,
    EdgeVersion: EdgeVersionSchema,
    EntityName: EntityNameSchema,
    GetDeviceFleetReportRequest: GetDeviceFleetReportRequestSchema,
    GetDeviceFleetReportResponse: GetDeviceFleetReportResponseSchema,
    KmsKeyId: KmsKeyIdSchema,
    Long: LongSchema,
    S3Uri: S3UriSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.GetDeviceFleetReport', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerGetdevicefleetreportModel.GetDeviceFleetReportHeaders,
    body: 'GetDeviceFleetReportRequest',
    response: { 200: 'GetDeviceFleetReportResponse' },
    detail: { tags: [], description: 'Describes a fleet.', operationId: 'GetDeviceFleetReport' },
  })
