import { Elysia } from 'elysia'
import {
  DescribeStudioLifecycleConfigRequestSchema,
  DescribeStudioLifecycleConfigResponseSchema,
  ResourceNotFoundSchema,
  StudioLifecycleConfigAppTypeSchema,
  StudioLifecycleConfigArnSchema,
  StudioLifecycleConfigContentSchema,
  StudioLifecycleConfigNameSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribestudiolifecycleconfigModel } from './model'

export const xAmzTargetSagemakerDescribestudiolifecycleconfig = new Elysia()
  .model({
    DescribeStudioLifecycleConfigRequest: DescribeStudioLifecycleConfigRequestSchema,
    DescribeStudioLifecycleConfigResponse: DescribeStudioLifecycleConfigResponseSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    StudioLifecycleConfigAppType: StudioLifecycleConfigAppTypeSchema,
    StudioLifecycleConfigArn: StudioLifecycleConfigArnSchema,
    StudioLifecycleConfigContent: StudioLifecycleConfigContentSchema,
    StudioLifecycleConfigName: StudioLifecycleConfigNameSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeStudioLifecycleConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetSagemakerDescribestudiolifecycleconfigModel.DescribeStudioLifecycleConfigHeaders,
    body: 'DescribeStudioLifecycleConfigRequest',
    response: { 200: 'DescribeStudioLifecycleConfigResponse', 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description: 'Describes the Studio Lifecycle Configuration.',
      operationId: 'DescribeStudioLifecycleConfig',
    },
  })
