import { Elysia } from 'elysia'
import {
  CreateProjectInputSchema,
  CreateProjectOutputSchema,
  EntityDescriptionSchema,
  ProjectArnSchema,
  ProjectEntityNameSchema,
  ProjectIdSchema,
  ProvisioningParameterSchema,
  ProvisioningParameterKeySchema,
  ProvisioningParameterValueSchema,
  ProvisioningParametersSchema,
  ResourceLimitExceededSchema,
  ServiceCatalogEntityIdSchema,
  ServiceCatalogProvisioningDetailsSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerCreateprojectModel } from './model'

export const xAmzTargetSagemakerCreateproject = new Elysia()
  .model({
    CreateProjectInput: CreateProjectInputSchema,
    CreateProjectOutput: CreateProjectOutputSchema,
    EntityDescription: EntityDescriptionSchema,
    ProjectArn: ProjectArnSchema,
    ProjectEntityName: ProjectEntityNameSchema,
    ProjectId: ProjectIdSchema,
    ProvisioningParameter: ProvisioningParameterSchema,
    ProvisioningParameterKey: ProvisioningParameterKeySchema,
    ProvisioningParameterValue: ProvisioningParameterValueSchema,
    ProvisioningParameters: ProvisioningParametersSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    ServiceCatalogEntityId: ServiceCatalogEntityIdSchema,
    ServiceCatalogProvisioningDetails: ServiceCatalogProvisioningDetailsSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=SageMaker.CreateProject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerCreateprojectModel.CreateProjectHeaders,
    body: 'CreateProjectInput',
    response: { 200: 'CreateProjectOutput', 480: 'ResourceLimitExceeded' },
    detail: {
      tags: [],
      description:
        'Creates a machine learning (ML) project that can contain one or more templates that set up an ML pipeline from training to deploying an approved model.',
      operationId: 'CreateProject',
    },
  })
