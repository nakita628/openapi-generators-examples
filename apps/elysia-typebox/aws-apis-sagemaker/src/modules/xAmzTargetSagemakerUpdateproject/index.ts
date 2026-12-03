import { Elysia } from 'elysia'
import {
  EntityDescriptionSchema,
  ProjectArnSchema,
  ProjectEntityNameSchema,
  ProvisioningParameterSchema,
  ProvisioningParameterKeySchema,
  ProvisioningParameterValueSchema,
  ProvisioningParametersSchema,
  ServiceCatalogEntityIdSchema,
  ServiceCatalogProvisioningUpdateDetailsSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  UpdateProjectInputSchema,
  UpdateProjectOutputSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdateprojectModel } from './model'

export const xAmzTargetSagemakerUpdateproject = new Elysia()
  .model({
    EntityDescription: EntityDescriptionSchema,
    ProjectArn: ProjectArnSchema,
    ProjectEntityName: ProjectEntityNameSchema,
    ProvisioningParameter: ProvisioningParameterSchema,
    ProvisioningParameterKey: ProvisioningParameterKeySchema,
    ProvisioningParameterValue: ProvisioningParameterValueSchema,
    ProvisioningParameters: ProvisioningParametersSchema,
    ServiceCatalogEntityId: ServiceCatalogEntityIdSchema,
    ServiceCatalogProvisioningUpdateDetails: ServiceCatalogProvisioningUpdateDetailsSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    UpdateProjectInput: UpdateProjectInputSchema,
    UpdateProjectOutput: UpdateProjectOutputSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdateProject', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdateprojectModel.UpdateProjectHeaders,
    body: 'UpdateProjectInput',
    response: { 200: 'UpdateProjectOutput' },
    detail: {
      tags: [],
      description:
        '<p>Updates a machine learning (ML) project that is created from a template that sets up an ML pipeline from training to deploying an approved model.</p> <note> <p>You must not update a project that is in use. If you update the <code>ServiceCatalogProvisioningUpdateDetails</code> of a project that is active or being created, or updated, you may lose resources already created by the project.</p> </note>',
      operationId: 'UpdateProject',
    },
  })
