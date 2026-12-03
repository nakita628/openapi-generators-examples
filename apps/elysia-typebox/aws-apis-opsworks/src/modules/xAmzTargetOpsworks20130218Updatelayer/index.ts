import { Elysia, t } from 'elysia'
import {
  BooleanSchema,
  CloudWatchLogsConfigurationSchema,
  CloudWatchLogsEncodingSchema,
  CloudWatchLogsInitialPositionSchema,
  CloudWatchLogsLogStreamSchema,
  CloudWatchLogsLogStreamsSchema,
  CloudWatchLogsTimeZoneSchema,
  IntegerSchema,
  LayerAttributesSchema,
  LifecycleEventConfigurationSchema,
  RecipesSchema,
  ResourceNotFoundExceptionSchema,
  ShutdownEventConfigurationSchema,
  StringSchema,
  StringsSchema,
  UpdateLayerRequestSchema,
  ValidationExceptionSchema,
  VolumeConfigurationSchema,
  VolumeConfigurationsSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218UpdatelayerModel } from './model'

export const xAmzTargetOpsworks20130218Updatelayer = new Elysia()
  .model({
    Boolean: BooleanSchema,
    CloudWatchLogsConfiguration: CloudWatchLogsConfigurationSchema,
    CloudWatchLogsEncoding: CloudWatchLogsEncodingSchema,
    CloudWatchLogsInitialPosition: CloudWatchLogsInitialPositionSchema,
    CloudWatchLogsLogStream: CloudWatchLogsLogStreamSchema,
    CloudWatchLogsLogStreams: CloudWatchLogsLogStreamsSchema,
    CloudWatchLogsTimeZone: CloudWatchLogsTimeZoneSchema,
    Integer: IntegerSchema,
    LayerAttributes: LayerAttributesSchema,
    LifecycleEventConfiguration: LifecycleEventConfigurationSchema,
    Recipes: RecipesSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ShutdownEventConfiguration: ShutdownEventConfigurationSchema,
    String: StringSchema,
    Strings: StringsSchema,
    UpdateLayerRequest: UpdateLayerRequestSchema,
    ValidationException: ValidationExceptionSchema,
    VolumeConfiguration: VolumeConfigurationSchema,
    VolumeConfigurations: VolumeConfigurationsSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.UpdateLayer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218UpdatelayerModel.UpdateLayerHeaders,
    body: 'UpdateLayerRequest',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Updates a specified layer.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'UpdateLayer',
    },
  })
