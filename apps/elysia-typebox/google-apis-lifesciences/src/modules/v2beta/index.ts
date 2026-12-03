import { Elysia } from 'elysia'
import {
  AcceleratorSchema,
  ActionSchema,
  DiskSchema,
  ExistingDiskSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  LocationSchema,
  MountSchema,
  NFSMountSchema,
  NetworkSchema,
  OperationSchema,
  PersistentDiskSchema,
  PipelineSchema,
  ResourcesSchema,
  RunPipelineRequestSchema,
  SecretSchema,
  ServiceAccountSchema,
  StatusSchema,
  VirtualMachineSchema,
  VolumeSchema,
} from '../../components/schemas'
import { V2betaModel } from './model'

export const v2beta = new Elysia()
  .model({
    Accelerator: AcceleratorSchema,
    Action: ActionSchema,
    Disk: DiskSchema,
    ExistingDisk: ExistingDiskSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    Location: LocationSchema,
    Mount: MountSchema,
    NFSMount: NFSMountSchema,
    Network: NetworkSchema,
    Operation: OperationSchema,
    PersistentDisk: PersistentDiskSchema,
    Pipeline: PipelineSchema,
    Resources: ResourcesSchema,
    RunPipelineRequest: RunPipelineRequestSchema,
    Secret: SecretSchema,
    ServiceAccount: ServiceAccountSchema,
    Status: StatusSchema,
    VirtualMachine: VirtualMachineSchema,
    Volume: VolumeSchema,
  })
  .get('/v2beta/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2betaModel.lifesciencesProjectsLocationsOperationsGetParams,
    query: V2betaModel.lifesciencesProjectsLocationsOperationsGetQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Gets the latest state of a long-running operation. Clients can use this method to poll the operation result at intervals as recommended by the API service. Authorization requires the following [Google IAM](https://cloud.google.com/iam) permission: * `lifesciences.operations.get`',
      operationId: 'lifesciences.projects.locations.operations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2beta/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2betaModel.lifesciencesProjectsLocationsListParams,
    query: V2betaModel.lifesciencesProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'lifesciences.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v2beta/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2betaModel.lifesciencesProjectsLocationsOperationsListParams,
    query: V2betaModel.lifesciencesProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists operations that match the specified filter in the request. Authorization requires the following [Google IAM](https://cloud.google.com/iam) permission: * `lifesciences.operations.list`',
      operationId: 'lifesciences.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v2beta/:parent/pipelines:run', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V2betaModel.lifesciencesProjectsLocationsPipelinesRunParams,
    query: V2betaModel.lifesciencesProjectsLocationsPipelinesRunQuery,
    body: 'RunPipelineRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        "Runs a pipeline. The returned Operation's metadata field will contain a google.cloud.lifesciences.v2beta.Metadata object describing the status of the pipeline execution. The response field will contain a google.cloud.lifesciences.v2beta.RunPipelineResponse object if the pipeline completes successfully. **Note:** Before you can use this method, the *Life Sciences Service Agent* must have access to your project. This is done automatically when the Cloud Life Sciences API is first enabled, but if you delete this permission you must disable and re-enable the API to grant the Life Sciences Service Agent the required permissions. Authorization requires the following [Google IAM](https://cloud.google.com/iam/) permission: * `lifesciences.workflows.run`",
      operationId: 'lifesciences.projects.locations.pipelines.run',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
