import { Elysia } from 'elysia'
import {
  AcceleratorSchema,
  ActionSchema,
  DiskSchema,
  ExistingDiskSchema,
  ListOperationsResponseSchema,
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
import { V2alpha1Model } from './model'

export const v2alpha1 = new Elysia()
  .model({
    Accelerator: AcceleratorSchema,
    Action: ActionSchema,
    Disk: DiskSchema,
    ExistingDisk: ExistingDiskSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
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
  .post('/v2alpha1/pipelines:run', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: V2alpha1Model.genomicsPipelinesRunQuery,
    body: 'RunPipelineRequest',
    response: { 200: 'Operation' },
    detail: {
      tags: ['pipelines'],
      description:
        "Runs a pipeline. The returned Operation's metadata field will contain a google.genomics.v2alpha1.Metadata object describing the status of the pipeline execution. The [response] field will contain a google.genomics.v2alpha1.RunPipelineResponse object if the pipeline completes successfully. **Note:** Before you can use this method, the Genomics Service Agent must have access to your project. This is done automatically when the Cloud Genomics API is first enabled, but if you delete this permission, or if you enabled the Cloud Genomics API before the v2alpha1 API launch, you must disable and re-enable the API to grant the Genomics Service Agent the required permissions. Authorization requires the following [Google IAM](https://cloud.google.com/iam/) permission: * `genomics.operations.create` [1]: /genomics/gsa",
      operationId: 'genomics.pipelines.run',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/genomics'],
          Oauth2c: ['https://www.googleapis.com/auth/genomics'],
        },
      ],
    },
  })
  .get('/v2alpha1/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V2alpha1Model.genomicsProjectsOperationsListParams,
    query: V2alpha1Model.genomicsProjectsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        'Lists operations that match the specified filter in the request. Authorization requires the following [Google IAM](https://cloud.google.com/iam) permission: * `genomics.operations.list`',
      operationId: 'genomics.projects.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/genomics'],
          Oauth2c: ['https://www.googleapis.com/auth/genomics'],
        },
      ],
    },
  })
