import { Elysia } from 'elysia'
import {
  AddApplicationVpcConfigurationRequestSchema,
  AddApplicationVpcConfigurationResponseSchema,
  ApplicationNameSchema,
  ApplicationVersionIdSchema,
  ConcurrentModificationExceptionSchema,
  ConditionalTokenSchema,
  IdSchema,
  InvalidApplicationConfigurationExceptionSchema,
  InvalidArgumentExceptionSchema,
  ResourceARNSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SecurityGroupIdSchema,
  SecurityGroupIdsSchema,
  SubnetIdSchema,
  SubnetIdsSchema,
  VpcConfigurationSchema,
  VpcConfigurationDescriptionSchema,
  VpcIdSchema,
} from '../../components/schemas'
import { XAmzTargetKinesisanalytics20180523AddapplicationvpcconfigurationModel } from './model'

export const xAmzTargetKinesisanalytics20180523Addapplicationvpcconfiguration = new Elysia()
  .model({
    AddApplicationVpcConfigurationRequest: AddApplicationVpcConfigurationRequestSchema,
    AddApplicationVpcConfigurationResponse: AddApplicationVpcConfigurationResponseSchema,
    ApplicationName: ApplicationNameSchema,
    ApplicationVersionId: ApplicationVersionIdSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConditionalToken: ConditionalTokenSchema,
    Id: IdSchema,
    InvalidApplicationConfigurationException: InvalidApplicationConfigurationExceptionSchema,
    InvalidArgumentException: InvalidArgumentExceptionSchema,
    ResourceARN: ResourceARNSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SecurityGroupId: SecurityGroupIdSchema,
    SecurityGroupIds: SecurityGroupIdsSchema,
    SubnetId: SubnetIdSchema,
    SubnetIds: SubnetIdsSchema,
    VpcConfiguration: VpcConfigurationSchema,
    VpcConfigurationDescription: VpcConfigurationDescriptionSchema,
    VpcId: VpcIdSchema,
  })
  .post(
    '/#X-Amz-Target=KinesisAnalytics_20180523.AddApplicationVpcConfiguration',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetKinesisanalytics20180523AddapplicationvpcconfigurationModel.AddApplicationVpcConfigurationHeaders,
      body: 'AddApplicationVpcConfigurationRequest',
      response: {
        200: 'AddApplicationVpcConfigurationResponse',
        480: 'ResourceNotFoundException',
        481: 'ResourceInUseException',
        482: 'InvalidArgumentException',
        483: 'ConcurrentModificationException',
        484: 'InvalidApplicationConfigurationException',
      },
      detail: {
        tags: [],
        description:
          '<p>Adds a Virtual Private Cloud (VPC) configuration to the application. Applications can use VPCs to store and access resources securely.</p> <p>Note the following about VPC configurations for Kinesis Data Analytics applications:</p> <ul> <li> <p>VPC configurations are not supported for SQL applications.</p> </li> <li> <p>When a VPC is added to a Kinesis Data Analytics application, the application can no longer be accessed from the Internet directly. To enable Internet access to the application, add an Internet gateway to your VPC.</p> </li> </ul>',
        operationId: 'AddApplicationVpcConfiguration',
      },
    },
  )
