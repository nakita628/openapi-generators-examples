import { Elysia } from 'elysia'
import {
  AppImageConfigArnSchema,
  AppImageConfigNameSchema,
  DefaultGidSchema,
  DefaultUidSchema,
  DescribeAppImageConfigRequestSchema,
  DescribeAppImageConfigResponseSchema,
  FileSystemConfigSchema,
  KernelDisplayNameSchema,
  KernelGatewayImageConfigSchema,
  KernelNameSchema,
  KernelSpecSchema,
  KernelSpecsSchema,
  MountPathSchema,
  ResourceNotFoundSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribeappimageconfigModel } from './model'

export const xAmzTargetSagemakerDescribeappimageconfig = new Elysia()
  .model({
    AppImageConfigArn: AppImageConfigArnSchema,
    AppImageConfigName: AppImageConfigNameSchema,
    DefaultGid: DefaultGidSchema,
    DefaultUid: DefaultUidSchema,
    DescribeAppImageConfigRequest: DescribeAppImageConfigRequestSchema,
    DescribeAppImageConfigResponse: DescribeAppImageConfigResponseSchema,
    FileSystemConfig: FileSystemConfigSchema,
    KernelDisplayName: KernelDisplayNameSchema,
    KernelGatewayImageConfig: KernelGatewayImageConfigSchema,
    KernelName: KernelNameSchema,
    KernelSpec: KernelSpecSchema,
    KernelSpecs: KernelSpecsSchema,
    MountPath: MountPathSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeAppImageConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribeappimageconfigModel.DescribeAppImageConfigHeaders,
    body: 'DescribeAppImageConfigRequest',
    response: { 200: 'DescribeAppImageConfigResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Describes an AppImageConfig.',
      operationId: 'DescribeAppImageConfig',
    },
  })
