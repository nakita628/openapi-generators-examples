import { Elysia } from 'elysia'
import {
  ArnSchema,
  DeploySystemInstanceRequestSchema,
  DeploySystemInstanceResponseSchema,
  DeploymentTargetSchema,
  GreengrassDeploymentIdSchema,
  GreengrassGroupIdSchema,
  GreengrassGroupVersionIdSchema,
  GroupNameSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SystemInstanceDeploymentStatusSchema,
  SystemInstanceSummarySchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UrnSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceDeploysysteminstanceModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceDeploysysteminstance = new Elysia()
  .model({
    Arn: ArnSchema,
    DeploySystemInstanceRequest: DeploySystemInstanceRequestSchema,
    DeploySystemInstanceResponse: DeploySystemInstanceResponseSchema,
    DeploymentTarget: DeploymentTargetSchema,
    GreengrassDeploymentId: GreengrassDeploymentIdSchema,
    GreengrassGroupId: GreengrassGroupIdSchema,
    GreengrassGroupVersionId: GreengrassGroupVersionIdSchema,
    GroupName: GroupNameSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SystemInstanceDeploymentStatus: SystemInstanceDeploymentStatusSchema,
    SystemInstanceSummary: SystemInstanceSummarySchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    Urn: UrnSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.DeploySystemInstance',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetIotthingsgraphfrontendserviceDeploysysteminstanceModel.DeploySystemInstanceHeaders,
      body: 'DeploySystemInstanceRequest',
      response: {
        200: 'DeploySystemInstanceResponse',
        480: 'ResourceNotFoundException',
        481: 'InvalidRequestException',
        482: 'ThrottlingException',
        483: 'InternalFailureException',
        484: 'ResourceInUseException',
      },
      detail: {
        tags: [],
        description:
          '<p> <b>Greengrass and Cloud Deployments</b> </p> <p>Deploys the system instance to the target specified in <code>CreateSystemInstance</code>. </p> <p> <b>Greengrass Deployments</b> </p> <p>If the system or any workflows and entities have been updated before this action is called, then the deployment will create a new Amazon Simple Storage Service resource file and then deploy it.</p> <p>Since this action creates a Greengrass deployment on the caller\'s behalf, the calling identity must have write permissions to the specified Greengrass group. Otherwise, the call will fail with an authorization error.</p> <p>For information about the artifacts that get added to your Greengrass core device when you use this API, see <a href="https://docs.aws.amazon.com/thingsgraph/latest/ug/iot-tg-greengrass.html">AWS IoT Things Graph and AWS IoT Greengrass</a>.</p>',
        operationId: 'DeploySystemInstance',
      },
    },
  )
