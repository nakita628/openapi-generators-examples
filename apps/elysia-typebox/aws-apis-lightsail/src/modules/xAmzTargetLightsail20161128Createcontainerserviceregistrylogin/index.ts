import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ContainerServiceRegistryLoginSchema,
  CreateContainerServiceRegistryLoginRequestSchema,
  CreateContainerServiceRegistryLoginResultSchema,
  InvalidInputExceptionSchema,
  IsoDateSchema,
  NotFoundExceptionSchema,
  ServiceExceptionSchema,
  UnauthenticatedExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetLightsail20161128CreatecontainerserviceregistryloginModel } from './model'

export const xAmzTargetLightsail20161128Createcontainerserviceregistrylogin = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ContainerServiceRegistryLogin: ContainerServiceRegistryLoginSchema,
    CreateContainerServiceRegistryLoginRequest: CreateContainerServiceRegistryLoginRequestSchema,
    CreateContainerServiceRegistryLoginResult: CreateContainerServiceRegistryLoginResultSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    IsoDate: IsoDateSchema,
    NotFoundException: NotFoundExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    UnauthenticatedException: UnauthenticatedExceptionSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=Lightsail_20161128.CreateContainerServiceRegistryLogin',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetLightsail20161128CreatecontainerserviceregistryloginModel.CreateContainerServiceRegistryLoginHeaders,
      body: 'CreateContainerServiceRegistryLoginRequest',
      response: {
        200: 'CreateContainerServiceRegistryLoginResult',
        480: 'ServiceException',
        481: 'InvalidInputException',
        482: 'NotFoundException',
        483: 'AccessDeniedException',
        484: 'UnauthenticatedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Creates a temporary set of log in credentials that you can use to log in to the Docker process on your local machine. After you\'re logged in, you can use the native Docker commands to push your local container images to the container image registry of your Amazon Lightsail account so that you can use them with your Lightsail container service. The log in credentials expire 12 hours after they are created, at which point you will need to create a new set of log in credentials.</p> <note> <p>You can only push container images to the container service registry of your Lightsail account. You cannot pull container images or perform any other container image management actions on the container service registry.</p> </note> <p>After you push your container images to the container image registry of your Lightsail account, use the <code>RegisterContainerImage</code> action to register the pushed images to a specific Lightsail container service.</p> <note> <p>This action is not required if you install and use the Lightsail Control (lightsailctl) plugin to push container images to your Lightsail container service. For more information, see <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-pushing-container-images">Pushing and managing container images on your Amazon Lightsail container services</a> in the <i>Amazon Lightsail Developer Guide</i>.</p> </note>',
        operationId: 'CreateContainerServiceRegistryLogin',
      },
    },
  )
