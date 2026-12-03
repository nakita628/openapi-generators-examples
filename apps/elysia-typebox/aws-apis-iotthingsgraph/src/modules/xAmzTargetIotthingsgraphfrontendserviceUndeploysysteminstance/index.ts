import { Elysia } from 'elysia'
import {
  ArnSchema,
  DeploymentTargetSchema,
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
  UndeploySystemInstanceRequestSchema,
  UndeploySystemInstanceResponseSchema,
  UrnSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceUndeploysysteminstanceModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceUndeploysysteminstance = new Elysia()
  .model({
    Arn: ArnSchema,
    DeploymentTarget: DeploymentTargetSchema,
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
    UndeploySystemInstanceRequest: UndeploySystemInstanceRequestSchema,
    UndeploySystemInstanceResponse: UndeploySystemInstanceResponseSchema,
    Urn: UrnSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.UndeploySystemInstance',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetIotthingsgraphfrontendserviceUndeploysysteminstanceModel.UndeploySystemInstanceHeaders,
      body: 'UndeploySystemInstanceRequest',
      response: {
        200: 'UndeploySystemInstanceResponse',
        480: 'InvalidRequestException',
        481: 'ThrottlingException',
        482: 'InternalFailureException',
        483: 'ResourceNotFoundException',
        484: 'ResourceInUseException',
      },
      detail: {
        tags: [],
        description: 'Removes a system instance from its target (Cloud or Greengrass).',
        operationId: 'UndeploySystemInstance',
      },
    },
  )
