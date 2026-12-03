import { Elysia } from 'elysia'
import {
  AdvanceChildRolloutJobSchema,
  AdvanceChildRolloutJobRunSchema,
  AnthosClusterSchema,
  BuildArtifactSchema,
  CanarySchema,
  CanaryDeploymentSchema,
  ChildRolloutJobsSchema,
  CloudRunConfigSchema,
  CloudRunLocationSchema,
  CloudRunMetadataSchema,
  CloudRunRenderMetadataSchema,
  CreateChildRolloutJobSchema,
  CreateChildRolloutJobRunSchema,
  CustomCanaryDeploymentSchema,
  DefaultPoolSchema,
  DeliveryPipelineSchema,
  DeployJobSchema,
  DeployJobRunSchema,
  DeployJobRunMetadataSchema,
  DeploymentJobsSchema,
  ExecutionConfigSchema,
  GatewayServiceMeshSchema,
  GkeClusterSchema,
  JobSchema,
  JobRunSchema,
  KubernetesConfigSchema,
  ListDeliveryPipelinesResponseSchema,
  ListJobRunsResponseSchema,
  ListLocationsResponseSchema,
  ListOperationsResponseSchema,
  ListReleasesResponseSchema,
  ListRolloutsResponseSchema,
  ListTargetsResponseSchema,
  LocationSchema,
  MetadataSchema,
  MultiTargetSchema,
  OperationSchema,
  PhaseSchema,
  PhaseArtifactSchema,
  PhaseConfigSchema,
  PipelineConditionSchema,
  PipelineReadyConditionSchema,
  PrivatePoolSchema,
  ReleaseSchema,
  ReleaseConditionSchema,
  ReleaseReadyConditionSchema,
  RenderMetadataSchema,
  RolloutSchema,
  RuntimeConfigSchema,
  SerialPipelineSchema,
  ServiceNetworkingSchema,
  SkaffoldSupportedConditionSchema,
  StageSchema,
  StandardSchema,
  StatusSchema,
  StrategySchema,
  TargetSchema,
  TargetArtifactSchema,
  TargetRenderSchema,
  TargetsPresentConditionSchema,
  TargetsTypeConditionSchema,
  VerifyJobSchema,
  VerifyJobRunSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AdvanceChildRolloutJob: AdvanceChildRolloutJobSchema,
    AdvanceChildRolloutJobRun: AdvanceChildRolloutJobRunSchema,
    AnthosCluster: AnthosClusterSchema,
    BuildArtifact: BuildArtifactSchema,
    Canary: CanarySchema,
    CanaryDeployment: CanaryDeploymentSchema,
    ChildRolloutJobs: ChildRolloutJobsSchema,
    CloudRunConfig: CloudRunConfigSchema,
    CloudRunLocation: CloudRunLocationSchema,
    CloudRunMetadata: CloudRunMetadataSchema,
    CloudRunRenderMetadata: CloudRunRenderMetadataSchema,
    CreateChildRolloutJob: CreateChildRolloutJobSchema,
    CreateChildRolloutJobRun: CreateChildRolloutJobRunSchema,
    CustomCanaryDeployment: CustomCanaryDeploymentSchema,
    DefaultPool: DefaultPoolSchema,
    DeliveryPipeline: DeliveryPipelineSchema,
    DeployJob: DeployJobSchema,
    DeployJobRun: DeployJobRunSchema,
    DeployJobRunMetadata: DeployJobRunMetadataSchema,
    DeploymentJobs: DeploymentJobsSchema,
    ExecutionConfig: ExecutionConfigSchema,
    GatewayServiceMesh: GatewayServiceMeshSchema,
    GkeCluster: GkeClusterSchema,
    Job: JobSchema,
    JobRun: JobRunSchema,
    KubernetesConfig: KubernetesConfigSchema,
    ListDeliveryPipelinesResponse: ListDeliveryPipelinesResponseSchema,
    ListJobRunsResponse: ListJobRunsResponseSchema,
    ListLocationsResponse: ListLocationsResponseSchema,
    ListOperationsResponse: ListOperationsResponseSchema,
    ListReleasesResponse: ListReleasesResponseSchema,
    ListRolloutsResponse: ListRolloutsResponseSchema,
    ListTargetsResponse: ListTargetsResponseSchema,
    Location: LocationSchema,
    Metadata: MetadataSchema,
    MultiTarget: MultiTargetSchema,
    Operation: OperationSchema,
    Phase: PhaseSchema,
    PhaseArtifact: PhaseArtifactSchema,
    PhaseConfig: PhaseConfigSchema,
    PipelineCondition: PipelineConditionSchema,
    PipelineReadyCondition: PipelineReadyConditionSchema,
    PrivatePool: PrivatePoolSchema,
    Release: ReleaseSchema,
    ReleaseCondition: ReleaseConditionSchema,
    ReleaseReadyCondition: ReleaseReadyConditionSchema,
    RenderMetadata: RenderMetadataSchema,
    Rollout: RolloutSchema,
    RuntimeConfig: RuntimeConfigSchema,
    SerialPipeline: SerialPipelineSchema,
    ServiceNetworking: ServiceNetworkingSchema,
    SkaffoldSupportedCondition: SkaffoldSupportedConditionSchema,
    Stage: StageSchema,
    Standard: StandardSchema,
    Status: StatusSchema,
    Strategy: StrategySchema,
    Target: TargetSchema,
    TargetArtifact: TargetArtifactSchema,
    TargetRender: TargetRenderSchema,
    TargetsPresentCondition: TargetsPresentConditionSchema,
    TargetsTypeCondition: TargetsTypeConditionSchema,
    VerifyJob: VerifyJobSchema,
    VerifyJobRun: VerifyJobRunSchema,
  })
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.clouddeployProjectsLocationsTargetsGetParams,
    query: V1Model.clouddeployProjectsLocationsTargetsGetQuery,
    response: { 200: 'Target' },
    detail: {
      tags: ['projects'],
      description: 'Gets details of a single Target.',
      operationId: 'clouddeploy.projects.locations.targets.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.clouddeployProjectsLocationsTargetsDeleteParams,
    query: V1Model.clouddeployProjectsLocationsTargetsDeleteQuery,
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a single Target.',
      operationId: 'clouddeploy.projects.locations.targets.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.clouddeployProjectsLocationsTargetsPatchParams,
    query: V1Model.clouddeployProjectsLocationsTargetsPatchQuery,
    body: 'Target',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Updates the parameters of a single Target.',
      operationId: 'clouddeploy.projects.locations.targets.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/locations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.clouddeployProjectsLocationsListParams,
    query: V1Model.clouddeployProjectsLocationsListQuery,
    response: { 200: 'ListLocationsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists information about the supported locations for this service.',
      operationId: 'clouddeploy.projects.locations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/operations', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.clouddeployProjectsLocationsOperationsListParams,
    query: V1Model.clouddeployProjectsLocationsOperationsListQuery,
    response: { 200: 'ListOperationsResponse' },
    detail: {
      tags: ['projects'],
      description:
        "Lists operations that match the specified filter in the request. If the server doesn't support this method, it returns `UNIMPLEMENTED`.",
      operationId: 'clouddeploy.projects.locations.operations.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/deliveryPipelines', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.clouddeployProjectsLocationsDeliveryPipelinesListParams,
    query: V1Model.clouddeployProjectsLocationsDeliveryPipelinesListQuery,
    response: { 200: 'ListDeliveryPipelinesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists DeliveryPipelines in a given project and location.',
      operationId: 'clouddeploy.projects.locations.deliveryPipelines.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/deliveryPipelines', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.clouddeployProjectsLocationsDeliveryPipelinesCreateParams,
    query: V1Model.clouddeployProjectsLocationsDeliveryPipelinesCreateQuery,
    body: 'DeliveryPipeline',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new DeliveryPipeline in a given project and location.',
      operationId: 'clouddeploy.projects.locations.deliveryPipelines.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/jobRuns', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.clouddeployProjectsLocationsDeliveryPipelinesReleasesRolloutsJobRunsListParams,
    query: V1Model.clouddeployProjectsLocationsDeliveryPipelinesReleasesRolloutsJobRunsListQuery,
    response: { 200: 'ListJobRunsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists JobRuns in a given project and location.',
      operationId:
        'clouddeploy.projects.locations.deliveryPipelines.releases.rollouts.jobRuns.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/releases', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.clouddeployProjectsLocationsDeliveryPipelinesReleasesListParams,
    query: V1Model.clouddeployProjectsLocationsDeliveryPipelinesReleasesListQuery,
    response: { 200: 'ListReleasesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Releases in a given project and location.',
      operationId: 'clouddeploy.projects.locations.deliveryPipelines.releases.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/releases', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.clouddeployProjectsLocationsDeliveryPipelinesReleasesCreateParams,
    query: V1Model.clouddeployProjectsLocationsDeliveryPipelinesReleasesCreateQuery,
    body: 'Release',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Release in a given project and location.',
      operationId: 'clouddeploy.projects.locations.deliveryPipelines.releases.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/rollouts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.clouddeployProjectsLocationsDeliveryPipelinesReleasesRolloutsListParams,
    query: V1Model.clouddeployProjectsLocationsDeliveryPipelinesReleasesRolloutsListQuery,
    response: { 200: 'ListRolloutsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Rollouts in a given project and location.',
      operationId: 'clouddeploy.projects.locations.deliveryPipelines.releases.rollouts.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/rollouts', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.clouddeployProjectsLocationsDeliveryPipelinesReleasesRolloutsCreateParams,
    query: V1Model.clouddeployProjectsLocationsDeliveryPipelinesReleasesRolloutsCreateQuery,
    body: 'Rollout',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Rollout in a given project and location.',
      operationId: 'clouddeploy.projects.locations.deliveryPipelines.releases.rollouts.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/targets', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.clouddeployProjectsLocationsTargetsListParams,
    query: V1Model.clouddeployProjectsLocationsTargetsListQuery,
    response: { 200: 'ListTargetsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists Targets in a given project and location.',
      operationId: 'clouddeploy.projects.locations.targets.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/targets', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.clouddeployProjectsLocationsTargetsCreateParams,
    query: V1Model.clouddeployProjectsLocationsTargetsCreateQuery,
    body: 'Target',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a new Target in a given project and location.',
      operationId: 'clouddeploy.projects.locations.targets.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
