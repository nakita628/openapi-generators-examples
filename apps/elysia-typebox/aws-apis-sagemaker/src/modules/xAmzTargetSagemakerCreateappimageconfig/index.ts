import { Elysia } from 'elysia'
import {
  AppImageConfigArnSchema,
  AppImageConfigNameSchema,
  CreateAppImageConfigRequestSchema,
  CreateAppImageConfigResponseSchema,
  DefaultGidSchema,
  DefaultUidSchema,
  FileSystemConfigSchema,
  KernelDisplayNameSchema,
  KernelGatewayImageConfigSchema,
  KernelNameSchema,
  KernelSpecSchema,
  KernelSpecsSchema,
  MountPathSchema,
  ResourceInUseSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreateappimageconfigModel } from './model'

export const xAmzTargetSagemakerCreateappimageconfig = new Elysia()
  .model({
    AppImageConfigArn: AppImageConfigArnSchema,
    AppImageConfigName: AppImageConfigNameSchema,
    CreateAppImageConfigRequest: CreateAppImageConfigRequestSchema,
    CreateAppImageConfigResponse: CreateAppImageConfigResponseSchema,
    DefaultGid: DefaultGidSchema,
    DefaultUid: DefaultUidSchema,
    FileSystemConfig: FileSystemConfigSchema,
    KernelDisplayName: KernelDisplayNameSchema,
    KernelGatewayImageConfig: KernelGatewayImageConfigSchema,
    KernelName: KernelNameSchema,
    KernelSpec: KernelSpecSchema,
    KernelSpecs: KernelSpecsSchema,
    MountPath: MountPathSchema,
    ResourceInUse: ResourceInUseSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreateAppImageConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreateappimageconfigModel.CreateAppImageConfigHeaders,
    body: 'CreateAppImageConfigRequest',
    response: { 200: 'CreateAppImageConfigResponse', 480: 'ResourceInUse' },
    detail: {
      tags: [],
      description:
        'Creates a configuration for running a SageMaker image as a KernelGateway app. The configuration specifies the Amazon Elastic File System (EFS) storage volume on the image, and a list of the kernels in the image.',
      operationId: 'CreateAppImageConfig',
    },
  })
