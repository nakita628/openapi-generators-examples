import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ContainerSchema,
  ContainerMapSchema,
  ContainerServiceDeploymentSchema,
  ContainerServiceDeploymentListSchema,
  ContainerServiceDeploymentStateSchema,
  ContainerServiceEndpointSchema,
  ContainerServiceHealthCheckConfigSchema,
  ContainerServiceNameSchema,
  ContainerServiceProtocolSchema,
  EnvironmentSchema,
  GetContainerServiceDeploymentsRequestSchema,
  GetContainerServiceDeploymentsResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NotFoundExceptionSchema,
  PortMapSchema,
  ServiceExceptionSchema,
  StringListSchema,
  UnauthenticatedExceptionSchema,
  IntegerSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128GetcontainerservicedeploymentsModel } from './model'

export const xAmzTargetLightsail20161128Getcontainerservicedeployments = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Container: ContainerSchema,
    ContainerMap: ContainerMapSchema,
    ContainerServiceDeployment: ContainerServiceDeploymentSchema,
    ContainerServiceDeploymentList: ContainerServiceDeploymentListSchema,
    ContainerServiceDeploymentState: ContainerServiceDeploymentStateSchema,
    ContainerServiceEndpoint: ContainerServiceEndpointSchema,
    ContainerServiceHealthCheckConfig: ContainerServiceHealthCheckConfigSchema,
    ContainerServiceName: ContainerServiceNameSchema,
    ContainerServiceProtocol: ContainerServiceProtocolSchema,
    Environment: EnvironmentSchema,
    GetContainerServiceDeploymentsRequest: GetContainerServiceDeploymentsRequestSchema,
    GetContainerServiceDeploymentsResult: GetContainerServiceDeploymentsResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NotFoundException: NotFoundExceptionSchema,
    PortMap: PortMapSchema,
    ServiceException: ServiceExceptionSchema,
    StringList: StringListSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    Integer: IntegerSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=Lightsail_20161128.GetContainerServiceDeployments',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetLightsail20161128GetcontainerservicedeploymentsModel.GetContainerServiceDeploymentsHeaders,
      body: 'GetContainerServiceDeploymentsRequest',
      response: {
        200: 'GetContainerServiceDeploymentsResult',
        480: 'ServiceException',
        481: 'InvalidInputException',
        482: 'NotFoundException',
        483: 'AccessDeniedException',
        484: 'UnauthenticatedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns the deployments for your Amazon Lightsail container service</p> <p>A deployment specifies the settings, such as the ports and launch command, of containers that are deployed to your container service.</p> <p>The deployments are ordered by version in ascending order. The newest version is listed at the top of the response.</p> <note> <p>A set number of deployments are kept before the oldest one is replaced with the newest one. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/lightsail.html">Amazon Lightsail endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>.</p> </note>',
        operationId: 'GetContainerServiceDeployments',
      },
    },
  )
