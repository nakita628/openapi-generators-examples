import { Elysia } from 'elysia'
import {
  DescribeProjectInputSchema,
  DescribeProjectOutputSchema,
  EntityDescriptionSchema,
  IamIdentitySchema,
  ProjectArnSchema,
  ProjectEntityNameSchema,
  ProjectIdSchema,
  ProjectStatusSchema,
  ProvisionedProductStatusMessageSchema,
  ProvisioningParameterSchema,
  ProvisioningParameterKeySchema,
  ProvisioningParameterValueSchema,
  ProvisioningParametersSchema,
  ServiceCatalogEntityIdSchema,
  ServiceCatalogProvisionedProductDetailsSchema,
  ServiceCatalogProvisioningDetailsSchema,
  StringSchema,
  TimestampSchema,
  UserContextSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerDescribeprojectModel } from './model'

export const xAmzTargetSagemakerDescribeproject = new Elysia()
  .model({
    DescribeProjectInput: DescribeProjectInputSchema,
    DescribeProjectOutput: DescribeProjectOutputSchema,
    EntityDescription: EntityDescriptionSchema,
    IamIdentity: IamIdentitySchema,
    ProjectArn: ProjectArnSchema,
    ProjectEntityName: ProjectEntityNameSchema,
    ProjectId: ProjectIdSchema,
    ProjectStatus: ProjectStatusSchema,
    ProvisionedProductStatusMessage: ProvisionedProductStatusMessageSchema,
    ProvisioningParameter: ProvisioningParameterSchema,
    ProvisioningParameterKey: ProvisioningParameterKeySchema,
    ProvisioningParameterValue: ProvisioningParameterValueSchema,
    ProvisioningParameters: ProvisioningParametersSchema,
    ServiceCatalogEntityId: ServiceCatalogEntityIdSchema,
    ServiceCatalogProvisionedProductDetails: ServiceCatalogProvisionedProductDetailsSchema,
    ServiceCatalogProvisioningDetails: ServiceCatalogProvisioningDetailsSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    UserContext: UserContextSchema,
  })
  .post('/#X-Amz-Target=SageMaker.DescribeProject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerDescribeprojectModel.DescribeProjectHeaders,
    body: 'DescribeProjectInput',
    response: { 200: 'DescribeProjectOutput' },
    detail: {
      tags: [],
      description: 'Describes the details of a project.',
      operationId: 'DescribeProject',
    },
  })
