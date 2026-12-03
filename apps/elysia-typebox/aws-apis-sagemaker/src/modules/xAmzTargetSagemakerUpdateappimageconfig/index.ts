import { Elysia } from 'elysia'
import {
  AppImageConfigArnSchema,
  AppImageConfigNameSchema,
  DefaultGidSchema,
  DefaultUidSchema,
  FileSystemConfigSchema,
  KernelDisplayNameSchema,
  KernelGatewayImageConfigSchema,
  KernelNameSchema,
  KernelSpecSchema,
  KernelSpecsSchema,
  MountPathSchema,
  ResourceNotFoundSchema,
  UpdateAppImageConfigRequestSchema,
  UpdateAppImageConfigResponseSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdateappimageconfigModel } from './model'

export const xAmzTargetSagemakerUpdateappimageconfig = new Elysia()
  .model({
    AppImageConfigArn: AppImageConfigArnSchema,
    AppImageConfigName: AppImageConfigNameSchema,
    DefaultGid: DefaultGidSchema,
    DefaultUid: DefaultUidSchema,
    FileSystemConfig: FileSystemConfigSchema,
    KernelDisplayName: KernelDisplayNameSchema,
    KernelGatewayImageConfig: KernelGatewayImageConfigSchema,
    KernelName: KernelNameSchema,
    KernelSpec: KernelSpecSchema,
    KernelSpecs: KernelSpecsSchema,
    MountPath: MountPathSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    UpdateAppImageConfigRequest: UpdateAppImageConfigRequestSchema,
    UpdateAppImageConfigResponse: UpdateAppImageConfigResponseSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdateAppImageConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdateappimageconfigModel.UpdateAppImageConfigHeaders,
    body: 'UpdateAppImageConfigRequest',
    response: { 200: 'UpdateAppImageConfigResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Updates the properties of an AppImageConfig.',
      operationId: 'UpdateAppImageConfig',
    },
  })
