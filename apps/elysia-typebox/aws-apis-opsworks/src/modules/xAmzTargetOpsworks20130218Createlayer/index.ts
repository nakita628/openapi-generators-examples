import { Elysia } from 'elysia'
import {
  BooleanSchema,
  CloudWatchLogsConfigurationSchema,
  CloudWatchLogsEncodingSchema,
  CloudWatchLogsInitialPositionSchema,
  CloudWatchLogsLogStreamSchema,
  CloudWatchLogsLogStreamsSchema,
  CloudWatchLogsTimeZoneSchema,
  CreateLayerRequestSchema,
  CreateLayerResultSchema,
  IntegerSchema,
  LayerAttributesSchema,
  LayerTypeSchema,
  LifecycleEventConfigurationSchema,
  RecipesSchema,
  ResourceNotFoundExceptionSchema,
  ShutdownEventConfigurationSchema,
  StringSchema,
  StringsSchema,
  ValidationExceptionSchema,
  VolumeConfigurationSchema,
  VolumeConfigurationsSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218CreatelayerModel } from './model'

export const xAmzTargetOpsworks20130218Createlayer = new Elysia()
  .model({
    Boolean: BooleanSchema,
    CloudWatchLogsConfiguration: CloudWatchLogsConfigurationSchema,
    CloudWatchLogsEncoding: CloudWatchLogsEncodingSchema,
    CloudWatchLogsInitialPosition: CloudWatchLogsInitialPositionSchema,
    CloudWatchLogsLogStream: CloudWatchLogsLogStreamSchema,
    CloudWatchLogsLogStreams: CloudWatchLogsLogStreamsSchema,
    CloudWatchLogsTimeZone: CloudWatchLogsTimeZoneSchema,
    CreateLayerRequest: CreateLayerRequestSchema,
    CreateLayerResult: CreateLayerResultSchema,
    Integer: IntegerSchema,
    LayerAttributes: LayerAttributesSchema,
    LayerType: LayerTypeSchema,
    LifecycleEventConfiguration: LifecycleEventConfigurationSchema,
    Recipes: RecipesSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ShutdownEventConfiguration: ShutdownEventConfigurationSchema,
    String: StringSchema,
    Strings: StringsSchema,
    ValidationException: ValidationExceptionSchema,
    VolumeConfiguration: VolumeConfigurationSchema,
    VolumeConfigurations: VolumeConfigurationsSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.CreateLayer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218CreatelayerModel.CreateLayerHeaders,
    body: 'CreateLayerRequest',
    response: {
      200: 'CreateLayerResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a layer. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-basics-create.html">How to Create a Layer</a>.</p> <note> <p>You should use <b>CreateLayer</b> for noncustom layer types such as PHP App Server only if the stack does not have an existing layer of that type. A stack can have at most one instance of each noncustom layer; if you attempt to create a second instance, <b>CreateLayer</b> fails. A stack can have an arbitrary number of custom layers, so you can call <b>CreateLayer</b> as many times as you like for that layer type.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'CreateLayer',
    },
  })
