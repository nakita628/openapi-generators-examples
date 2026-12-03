import { Elysia } from 'elysia'
import {
  AppArnSchema,
  AppInstanceTypeSchema,
  AppNameSchema,
  AppTypeSchema,
  CreateAppRequestSchema,
  CreateAppResponseSchema,
  DomainIdSchema,
  ImageArnSchema,
  ImageVersionArnSchema,
  ResourceInUseSchema,
  ResourceLimitExceededSchema,
  ResourceSpecSchema,
  SpaceNameSchema,
  StudioLifecycleConfigArnSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  UserProfileNameSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreateappModel } from './model'

export const xAmzTargetSagemakerCreateapp = new Elysia()
  .model({
    AppArn: AppArnSchema,
    AppInstanceType: AppInstanceTypeSchema,
    AppName: AppNameSchema,
    AppType: AppTypeSchema,
    CreateAppRequest: CreateAppRequestSchema,
    CreateAppResponse: CreateAppResponseSchema,
    DomainId: DomainIdSchema,
    ImageArn: ImageArnSchema,
    ImageVersionArn: ImageVersionArnSchema,
    ResourceInUse: ResourceInUseSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    ResourceSpec: ResourceSpecSchema,
    SpaceName: SpaceNameSchema,
    StudioLifecycleConfigArn: StudioLifecycleConfigArnSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    UserProfileName: UserProfileNameSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreateApp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreateappModel.CreateAppHeaders,
    body: 'CreateAppRequest',
    response: { 200: 'CreateAppResponse', 480: 'ResourceLimitExceeded', 481: 'ResourceInUse' },
    detail: {
      tags: [],
      description:
        'Creates a running app for the specified UserProfile. This operation is automatically invoked by Amazon SageMaker Studio upon access to the associated Domain, and when new kernel configurations are selected by the user. A user may have multiple Apps active simultaneously.',
      operationId: 'CreateApp',
    },
  })
