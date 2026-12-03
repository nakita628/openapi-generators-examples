import { Elysia } from 'elysia'
import {
  AppArnSchema,
  AppInstanceTypeSchema,
  AppNameSchema,
  AppStatusSchema,
  AppTypeSchema,
  CreationTimeSchema,
  DescribeAppRequestSchema,
  DescribeAppResponseSchema,
  DomainIdSchema,
  FailureReasonSchema,
  ImageArnSchema,
  ImageVersionArnSchema,
  ResourceNotFoundSchema,
  ResourceSpecSchema,
  SpaceNameSchema,
  StudioLifecycleConfigArnSchema,
  TimestampSchema,
  UserProfileNameSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribeappModel } from './model'

export const xAmzTargetSagemakerDescribeapp = new Elysia()
  .model({
    AppArn: AppArnSchema,
    AppInstanceType: AppInstanceTypeSchema,
    AppName: AppNameSchema,
    AppStatus: AppStatusSchema,
    AppType: AppTypeSchema,
    CreationTime: CreationTimeSchema,
    DescribeAppRequest: DescribeAppRequestSchema,
    DescribeAppResponse: DescribeAppResponseSchema,
    DomainId: DomainIdSchema,
    FailureReason: FailureReasonSchema,
    ImageArn: ImageArnSchema,
    ImageVersionArn: ImageVersionArnSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    ResourceSpec: ResourceSpecSchema,
    SpaceName: SpaceNameSchema,
    StudioLifecycleConfigArn: StudioLifecycleConfigArnSchema,
    Timestamp: TimestampSchema,
    UserProfileName: UserProfileNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeApp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribeappModel.DescribeAppHeaders,
    body: 'DescribeAppRequest',
    response: { 200: 'DescribeAppResponse', 480: 'ResourceNotFound' },
    detail: { tags: [], description: 'Describes the app.', operationId: 'DescribeApp' },
  })
