import { Elysia } from 'elysia'
import {
  AppImageConfigArnSchema,
  AppImageConfigDetailsSchema,
  AppImageConfigListSchema,
  AppImageConfigNameSchema,
  AppImageConfigSortKeySchema,
  DefaultGidSchema,
  DefaultUidSchema,
  FileSystemConfigSchema,
  KernelDisplayNameSchema,
  KernelGatewayImageConfigSchema,
  KernelNameSchema,
  KernelSpecSchema,
  KernelSpecsSchema,
  ListAppImageConfigsRequestSchema,
  ListAppImageConfigsResponseSchema,
  MaxResultsSchema,
  MountPathSchema,
  NextTokenSchema,
  SortOrderSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerListappimageconfigsModel } from './model'

export const xAmzTargetSagemakerListappimageconfigs = new Elysia()
  .model({
    AppImageConfigArn: AppImageConfigArnSchema,
    AppImageConfigDetails: AppImageConfigDetailsSchema,
    AppImageConfigList: AppImageConfigListSchema,
    AppImageConfigName: AppImageConfigNameSchema,
    AppImageConfigSortKey: AppImageConfigSortKeySchema,
    DefaultGid: DefaultGidSchema,
    DefaultUid: DefaultUidSchema,
    FileSystemConfig: FileSystemConfigSchema,
    KernelDisplayName: KernelDisplayNameSchema,
    KernelGatewayImageConfig: KernelGatewayImageConfigSchema,
    KernelName: KernelNameSchema,
    KernelSpec: KernelSpecSchema,
    KernelSpecs: KernelSpecsSchema,
    ListAppImageConfigsRequest: ListAppImageConfigsRequestSchema,
    ListAppImageConfigsResponse: ListAppImageConfigsResponseSchema,
    MaxResults: MaxResultsSchema,
    MountPath: MountPathSchema,
    NextToken: NextTokenSchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.ListAppImageConfigs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetSagemakerListappimageconfigsModel.ListAppImageConfigsQuery,
    headers: XAmzTargetSagemakerListappimageconfigsModel.ListAppImageConfigsHeaders,
    body: 'ListAppImageConfigsRequest',
    response: { 200: 'ListAppImageConfigsResponse' },
    detail: {
      tags: [],
      description:
        'Lists the AppImageConfigs in your account and their properties. The list can be filtered by creation time or modified time, and whether the AppImageConfig name contains a specified string.',
      operationId: 'ListAppImageConfigs',
    },
  })
