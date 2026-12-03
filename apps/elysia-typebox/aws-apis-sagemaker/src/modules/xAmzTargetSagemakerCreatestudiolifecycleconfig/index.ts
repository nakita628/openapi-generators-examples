import { Elysia } from 'elysia'
import {
  CreateStudioLifecycleConfigRequestSchema,
  CreateStudioLifecycleConfigResponseSchema,
  ResourceInUseSchema,
  StudioLifecycleConfigAppTypeSchema,
  StudioLifecycleConfigArnSchema,
  StudioLifecycleConfigContentSchema,
  StudioLifecycleConfigNameSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreatestudiolifecycleconfigModel } from './model'

export const xAmzTargetSagemakerCreatestudiolifecycleconfig = new Elysia()
  .model({
    CreateStudioLifecycleConfigRequest: CreateStudioLifecycleConfigRequestSchema,
    CreateStudioLifecycleConfigResponse: CreateStudioLifecycleConfigResponseSchema,
    ResourceInUse: ResourceInUseSchema,
    StudioLifecycleConfigAppType: StudioLifecycleConfigAppTypeSchema,
    StudioLifecycleConfigArn: StudioLifecycleConfigArnSchema,
    StudioLifecycleConfigContent: StudioLifecycleConfigContentSchema,
    StudioLifecycleConfigName: StudioLifecycleConfigNameSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreateStudioLifecycleConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreatestudiolifecycleconfigModel.CreateStudioLifecycleConfigHeaders,
    body: 'CreateStudioLifecycleConfigRequest',
    response: { 200: 'CreateStudioLifecycleConfigResponse', 480: 'ResourceInUse' },
    detail: {
      tags: [],
      description: 'Creates a new Studio Lifecycle Configuration.',
      operationId: 'CreateStudioLifecycleConfig',
    },
  })
