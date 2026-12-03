import { Elysia } from 'elysia'
import {
  AdditionalCodeRepositoryNamesOrUrlsSchema,
  CodeRepositoryNameOrUrlSchema,
  DisassociateAdditionalCodeRepositoriesSchema,
  DisassociateDefaultCodeRepositorySchema,
  DisassociateNotebookInstanceAcceleratorTypesSchema,
  DisassociateNotebookInstanceLifecycleConfigSchema,
  InstanceMetadataServiceConfigurationSchema,
  InstanceTypeSchema,
  MinimumInstanceMetadataServiceVersionSchema,
  NotebookInstanceAcceleratorTypeSchema,
  NotebookInstanceAcceleratorTypesSchema,
  NotebookInstanceLifecycleConfigNameSchema,
  NotebookInstanceNameSchema,
  NotebookInstanceVolumeSizeInGBSchema,
  ResourceLimitExceededSchema,
  RoleArnSchema,
  RootAccessSchema,
  UpdateNotebookInstanceInputSchema,
  UpdateNotebookInstanceOutputSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerUpdatenotebookinstanceModel } from './model'

export const xAmzTargetSagemakerUpdatenotebookinstance = new Elysia()
  .model({
    AdditionalCodeRepositoryNamesOrUrls: AdditionalCodeRepositoryNamesOrUrlsSchema,
    CodeRepositoryNameOrUrl: CodeRepositoryNameOrUrlSchema,
    DisassociateAdditionalCodeRepositories: DisassociateAdditionalCodeRepositoriesSchema,
    DisassociateDefaultCodeRepository: DisassociateDefaultCodeRepositorySchema,
    DisassociateNotebookInstanceAcceleratorTypes:
      DisassociateNotebookInstanceAcceleratorTypesSchema,
    DisassociateNotebookInstanceLifecycleConfig: DisassociateNotebookInstanceLifecycleConfigSchema,
    InstanceMetadataServiceConfiguration: InstanceMetadataServiceConfigurationSchema,
    InstanceType: InstanceTypeSchema,
    MinimumInstanceMetadataServiceVersion: MinimumInstanceMetadataServiceVersionSchema,
    NotebookInstanceAcceleratorType: NotebookInstanceAcceleratorTypeSchema,
    NotebookInstanceAcceleratorTypes: NotebookInstanceAcceleratorTypesSchema,
    NotebookInstanceLifecycleConfigName: NotebookInstanceLifecycleConfigNameSchema,
    NotebookInstanceName: NotebookInstanceNameSchema,
    NotebookInstanceVolumeSizeInGB: NotebookInstanceVolumeSizeInGBSchema,
    ResourceLimitExceeded: ResourceLimitExceededSchema,
    RoleArn: RoleArnSchema,
    RootAccess: RootAccessSchema,
    UpdateNotebookInstanceInput: UpdateNotebookInstanceInputSchema,
    UpdateNotebookInstanceOutput: UpdateNotebookInstanceOutputSchema,
  })
  .post('/#X-Amz-Target=SageMaker.UpdateNotebookInstance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerUpdatenotebookinstanceModel.UpdateNotebookInstanceHeaders,
    body: 'UpdateNotebookInstanceInput',
    response: { 200: 'UpdateNotebookInstanceOutput', 480: 'ResourceLimitExceeded' },
    detail: {
      tags: [],
      description:
        'Updates a notebook instance. NotebookInstance updates include upgrading or downgrading the ML compute instance used for your notebook instance to accommodate changes in your workload requirements.',
      operationId: 'UpdateNotebookInstance',
    },
  })
