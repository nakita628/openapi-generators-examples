import { Elysia } from 'elysia'
import {
  AcceleratorConfigSchema,
  AutoscalingConfigSchema,
  AutoscalingPolicySchema,
  AuxiliaryNodeGroupSchema,
  AuxiliaryServicesConfigSchema,
  BasicAutoscalingAlgorithmSchema,
  BasicYarnAutoscalingConfigSchema,
  BatchSchema,
  ClusterSchema,
  ClusterConfigSchema,
  ClusterMetricsSchema,
  ClusterSelectorSchema,
  ClusterStatusSchema,
  ConfidentialInstanceConfigSchema,
  DataprocMetricConfigSchema,
  DiskConfigSchema,
  DriverSchedulingConfigSchema,
  EmptySchema,
  EncryptionConfigSchema,
  EndpointConfigSchema,
  EnvironmentConfigSchema,
  ExecutionConfigSchema,
  GceClusterConfigSchema,
  GkeClusterConfigSchema,
  GkeNodeConfigSchema,
  GkeNodePoolAcceleratorConfigSchema,
  GkeNodePoolAutoscalingConfigSchema,
  GkeNodePoolConfigSchema,
  GkeNodePoolTargetSchema,
  HadoopJobSchema,
  HiveJobSchema,
  IdentityConfigSchema,
  InstanceGroupAutoscalingPolicyConfigSchema,
  InstanceGroupConfigSchema,
  InstanceReferenceSchema,
  JobSchema,
  JobPlacementSchema,
  JobReferenceSchema,
  JobSchedulingSchema,
  JobStatusSchema,
  KerberosConfigSchema,
  KubernetesClusterConfigSchema,
  KubernetesSoftwareConfigSchema,
  LifecycleConfigSchema,
  ListAutoscalingPoliciesResponseSchema,
  ListBatchesResponseSchema,
  ListClustersResponseSchema,
  ListJobsResponseSchema,
  ListWorkflowTemplatesResponseSchema,
  LoggingConfigSchema,
  ManagedClusterSchema,
  ManagedGroupConfigSchema,
  MetastoreConfigSchema,
  MetricSchema,
  NamespacedGkeDeploymentTargetSchema,
  NodeGroupSchema,
  NodeGroupAffinitySchema,
  NodeInitializationActionSchema,
  OperationSchema,
  OrderedJobSchema,
  ParameterValidationSchema,
  PeripheralsConfigSchema,
  PigJobSchema,
  PrestoJobSchema,
  PySparkBatchSchema,
  PySparkJobSchema,
  QueryListSchema,
  RegexValidationSchema,
  ReservationAffinitySchema,
  RuntimeConfigSchema,
  RuntimeInfoSchema,
  SecurityConfigSchema,
  ShieldedInstanceConfigSchema,
  SoftwareConfigSchema,
  SparkBatchSchema,
  SparkHistoryServerConfigSchema,
  SparkJobSchema,
  SparkRBatchSchema,
  SparkRJobSchema,
  SparkSqlBatchSchema,
  SparkSqlJobSchema,
  SparkStandaloneAutoscalingConfigSchema,
  StateHistorySchema,
  StatusSchema,
  SubmitJobRequestSchema,
  TemplateParameterSchema,
  TrinoJobSchema,
  UsageMetricsSchema,
  UsageSnapshotSchema,
  ValueValidationSchema,
  VirtualClusterConfigSchema,
  WorkflowTemplateSchema,
  WorkflowTemplatePlacementSchema,
  YarnApplicationSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AcceleratorConfig: AcceleratorConfigSchema,
    AutoscalingConfig: AutoscalingConfigSchema,
    AutoscalingPolicy: AutoscalingPolicySchema,
    AuxiliaryNodeGroup: AuxiliaryNodeGroupSchema,
    AuxiliaryServicesConfig: AuxiliaryServicesConfigSchema,
    BasicAutoscalingAlgorithm: BasicAutoscalingAlgorithmSchema,
    BasicYarnAutoscalingConfig: BasicYarnAutoscalingConfigSchema,
    Batch: BatchSchema,
    Cluster: ClusterSchema,
    ClusterConfig: ClusterConfigSchema,
    ClusterMetrics: ClusterMetricsSchema,
    ClusterSelector: ClusterSelectorSchema,
    ClusterStatus: ClusterStatusSchema,
    ConfidentialInstanceConfig: ConfidentialInstanceConfigSchema,
    DataprocMetricConfig: DataprocMetricConfigSchema,
    DiskConfig: DiskConfigSchema,
    DriverSchedulingConfig: DriverSchedulingConfigSchema,
    Empty: EmptySchema,
    EncryptionConfig: EncryptionConfigSchema,
    EndpointConfig: EndpointConfigSchema,
    EnvironmentConfig: EnvironmentConfigSchema,
    ExecutionConfig: ExecutionConfigSchema,
    GceClusterConfig: GceClusterConfigSchema,
    GkeClusterConfig: GkeClusterConfigSchema,
    GkeNodeConfig: GkeNodeConfigSchema,
    GkeNodePoolAcceleratorConfig: GkeNodePoolAcceleratorConfigSchema,
    GkeNodePoolAutoscalingConfig: GkeNodePoolAutoscalingConfigSchema,
    GkeNodePoolConfig: GkeNodePoolConfigSchema,
    GkeNodePoolTarget: GkeNodePoolTargetSchema,
    HadoopJob: HadoopJobSchema,
    HiveJob: HiveJobSchema,
    IdentityConfig: IdentityConfigSchema,
    InstanceGroupAutoscalingPolicyConfig: InstanceGroupAutoscalingPolicyConfigSchema,
    InstanceGroupConfig: InstanceGroupConfigSchema,
    InstanceReference: InstanceReferenceSchema,
    Job: JobSchema,
    JobPlacement: JobPlacementSchema,
    JobReference: JobReferenceSchema,
    JobScheduling: JobSchedulingSchema,
    JobStatus: JobStatusSchema,
    KerberosConfig: KerberosConfigSchema,
    KubernetesClusterConfig: KubernetesClusterConfigSchema,
    KubernetesSoftwareConfig: KubernetesSoftwareConfigSchema,
    LifecycleConfig: LifecycleConfigSchema,
    ListAutoscalingPoliciesResponse: ListAutoscalingPoliciesResponseSchema,
    ListBatchesResponse: ListBatchesResponseSchema,
    ListClustersResponse: ListClustersResponseSchema,
    ListJobsResponse: ListJobsResponseSchema,
    ListWorkflowTemplatesResponse: ListWorkflowTemplatesResponseSchema,
    LoggingConfig: LoggingConfigSchema,
    ManagedCluster: ManagedClusterSchema,
    ManagedGroupConfig: ManagedGroupConfigSchema,
    MetastoreConfig: MetastoreConfigSchema,
    Metric: MetricSchema,
    NamespacedGkeDeploymentTarget: NamespacedGkeDeploymentTargetSchema,
    NodeGroup: NodeGroupSchema,
    NodeGroupAffinity: NodeGroupAffinitySchema,
    NodeInitializationAction: NodeInitializationActionSchema,
    Operation: OperationSchema,
    OrderedJob: OrderedJobSchema,
    ParameterValidation: ParameterValidationSchema,
    PeripheralsConfig: PeripheralsConfigSchema,
    PigJob: PigJobSchema,
    PrestoJob: PrestoJobSchema,
    PySparkBatch: PySparkBatchSchema,
    PySparkJob: PySparkJobSchema,
    QueryList: QueryListSchema,
    RegexValidation: RegexValidationSchema,
    ReservationAffinity: ReservationAffinitySchema,
    RuntimeConfig: RuntimeConfigSchema,
    RuntimeInfo: RuntimeInfoSchema,
    SecurityConfig: SecurityConfigSchema,
    ShieldedInstanceConfig: ShieldedInstanceConfigSchema,
    SoftwareConfig: SoftwareConfigSchema,
    SparkBatch: SparkBatchSchema,
    SparkHistoryServerConfig: SparkHistoryServerConfigSchema,
    SparkJob: SparkJobSchema,
    SparkRBatch: SparkRBatchSchema,
    SparkRJob: SparkRJobSchema,
    SparkSqlBatch: SparkSqlBatchSchema,
    SparkSqlJob: SparkSqlJobSchema,
    SparkStandaloneAutoscalingConfig: SparkStandaloneAutoscalingConfigSchema,
    StateHistory: StateHistorySchema,
    Status: StatusSchema,
    SubmitJobRequest: SubmitJobRequestSchema,
    TemplateParameter: TemplateParameterSchema,
    TrinoJob: TrinoJobSchema,
    UsageMetrics: UsageMetricsSchema,
    UsageSnapshot: UsageSnapshotSchema,
    ValueValidation: ValueValidationSchema,
    VirtualClusterConfig: VirtualClusterConfigSchema,
    WorkflowTemplate: WorkflowTemplateSchema,
    WorkflowTemplatePlacement: WorkflowTemplatePlacementSchema,
    YarnApplication: YarnApplicationSchema,
  })
  .get('/v1/projects/:projectId/regions/:region/clusters', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataprocProjectsRegionsClustersListParams,
    query: V1Model.dataprocProjectsRegionsClustersListQuery,
    response: { 200: 'ListClustersResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists all regions/{region}/clusters in a project alphabetically.',
      operationId: 'dataproc.projects.regions.clusters.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/projects/:projectId/regions/:region/clusters', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataprocProjectsRegionsClustersCreateParams,
    query: V1Model.dataprocProjectsRegionsClustersCreateQuery,
    body: 'Cluster',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a cluster in a project. The returned Operation.metadata will be ClusterOperationMetadata (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#clusteroperationmetadata).',
      operationId: 'dataproc.projects.regions.clusters.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/projects/:projectId/regions/:region/clusters/:clusterName', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataprocProjectsRegionsClustersGetParams,
    query: V1Model.dataprocProjectsRegionsClustersGetQuery,
    response: { 200: 'Cluster' },
    detail: {
      tags: ['projects'],
      description: 'Gets the resource representation for a cluster in a project.',
      operationId: 'dataproc.projects.regions.clusters.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete(
    '/v1/projects/:projectId/regions/:region/clusters/:clusterName',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: V1Model.dataprocProjectsRegionsClustersDeleteParams,
      query: V1Model.dataprocProjectsRegionsClustersDeleteQuery,
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description:
          'Deletes a cluster in a project. The returned Operation.metadata will be ClusterOperationMetadata (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#clusteroperationmetadata).',
        operationId: 'dataproc.projects.regions.clusters.delete',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .patch(
    '/v1/projects/:projectId/regions/:region/clusters/:clusterName',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.dataprocProjectsRegionsClustersPatchParams,
      query: V1Model.dataprocProjectsRegionsClustersPatchQuery,
      body: 'Cluster',
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description:
          'Updates a cluster in a project. The returned Operation.metadata will be ClusterOperationMetadata (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#clusteroperationmetadata). The cluster must be in a RUNNING state or an error is returned.',
        operationId: 'dataproc.projects.regions.clusters.patch',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get('/v1/projects/:projectId/regions/:region/jobs', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataprocProjectsRegionsJobsListParams,
    query: V1Model.dataprocProjectsRegionsJobsListQuery,
    response: { 200: 'ListJobsResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists regions/{region}/jobs in a project.',
      operationId: 'dataproc.projects.regions.jobs.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/projects/:projectId/regions/:region/jobs/:jobId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataprocProjectsRegionsJobsGetParams,
    query: V1Model.dataprocProjectsRegionsJobsGetQuery,
    response: { 200: 'Job' },
    detail: {
      tags: ['projects'],
      description: 'Gets the resource representation for a job in a project.',
      operationId: 'dataproc.projects.regions.jobs.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/projects/:projectId/regions/:region/jobs/:jobId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataprocProjectsRegionsJobsDeleteParams,
    query: V1Model.dataprocProjectsRegionsJobsDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description:
        'Deletes the job from the project. If the job is active, the delete fails, and the response returns FAILED_PRECONDITION.',
      operationId: 'dataproc.projects.regions.jobs.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .patch('/v1/projects/:projectId/regions/:region/jobs/:jobId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataprocProjectsRegionsJobsPatchParams,
    query: V1Model.dataprocProjectsRegionsJobsPatchQuery,
    body: 'Job',
    response: { 200: 'Job' },
    detail: {
      tags: ['projects'],
      description: 'Updates a job in a project.',
      operationId: 'dataproc.projects.regions.jobs.patch',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/projects/:projectId/regions/:region/jobs:submit', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataprocProjectsRegionsJobsSubmitParams,
    query: V1Model.dataprocProjectsRegionsJobsSubmitQuery,
    body: 'SubmitJobRequest',
    response: { 200: 'Job' },
    detail: {
      tags: ['projects'],
      description: 'Submits a job to a cluster.',
      operationId: 'dataproc.projects.regions.jobs.submit',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post(
    '/v1/projects/:projectId/regions/:region/jobs:submitAsOperation',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: V1Model.dataprocProjectsRegionsJobsSubmitAsOperationParams,
      query: V1Model.dataprocProjectsRegionsJobsSubmitAsOperationQuery,
      body: 'SubmitJobRequest',
      response: { 200: 'Operation' },
      detail: {
        tags: ['projects'],
        description: 'Submits job to a cluster.',
        operationId: 'dataproc.projects.regions.jobs.submitAsOperation',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
            Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
          },
        ],
      },
    },
  )
  .get('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataprocProjectsRegionsWorkflowTemplatesGetParams,
    query: V1Model.dataprocProjectsRegionsWorkflowTemplatesGetQuery,
    response: { 200: 'WorkflowTemplate' },
    detail: {
      tags: ['projects'],
      description:
        'Retrieves the latest workflow template.Can retrieve previously instantiated template by specifying optional version parameter.',
      operationId: 'dataproc.projects.regions.workflowTemplates.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .put('/v1/:parent', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataprocProjectsRegionsWorkflowTemplatesUpdateParams,
    query: V1Model.dataprocProjectsRegionsWorkflowTemplatesUpdateQuery,
    body: 'WorkflowTemplate',
    response: { 200: 'WorkflowTemplate' },
    detail: {
      tags: ['projects'],
      description:
        'Updates (replaces) workflow template. The updated template must contain version that matches the current server version.',
      operationId: 'dataproc.projects.regions.workflowTemplates.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .delete('/v1/:parent', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataprocProjectsRegionsWorkflowTemplatesDeleteParams,
    query: V1Model.dataprocProjectsRegionsWorkflowTemplatesDeleteQuery,
    response: { 200: 'Empty' },
    detail: {
      tags: ['projects'],
      description: 'Deletes a workflow template. It does not cancel in-progress workflows.',
      operationId: 'dataproc.projects.regions.workflowTemplates.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/autoscalingPolicies', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataprocProjectsRegionsAutoscalingPoliciesListParams,
    query: V1Model.dataprocProjectsRegionsAutoscalingPoliciesListQuery,
    response: { 200: 'ListAutoscalingPoliciesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists autoscaling policies in the project.',
      operationId: 'dataproc.projects.regions.autoscalingPolicies.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/autoscalingPolicies', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataprocProjectsRegionsAutoscalingPoliciesCreateParams,
    query: V1Model.dataprocProjectsRegionsAutoscalingPoliciesCreateQuery,
    body: 'AutoscalingPolicy',
    response: { 200: 'AutoscalingPolicy' },
    detail: {
      tags: ['projects'],
      description: 'Creates new autoscaling policy.',
      operationId: 'dataproc.projects.regions.autoscalingPolicies.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/batches', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataprocProjectsLocationsBatchesListParams,
    query: V1Model.dataprocProjectsLocationsBatchesListQuery,
    response: { 200: 'ListBatchesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists batch workloads.',
      operationId: 'dataproc.projects.locations.batches.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/batches', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataprocProjectsLocationsBatchesCreateParams,
    query: V1Model.dataprocProjectsLocationsBatchesCreateQuery,
    body: 'Batch',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description: 'Creates a batch workload that executes asynchronously.',
      operationId: 'dataproc.projects.locations.batches.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/nodeGroups', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataprocProjectsRegionsClustersNodeGroupsCreateParams,
    query: V1Model.dataprocProjectsRegionsClustersNodeGroupsCreateQuery,
    body: 'NodeGroup',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Creates a node group in a cluster. The returned Operation.metadata is NodeGroupOperationMetadata (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#nodegroupoperationmetadata).',
      operationId: 'dataproc.projects.regions.clusters.nodeGroups.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .get('/v1/:parent/workflowTemplates', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataprocProjectsRegionsWorkflowTemplatesListParams,
    query: V1Model.dataprocProjectsRegionsWorkflowTemplatesListQuery,
    response: { 200: 'ListWorkflowTemplatesResponse' },
    detail: {
      tags: ['projects'],
      description: 'Lists workflows that match the specified filter in the request.',
      operationId: 'dataproc.projects.regions.workflowTemplates.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/workflowTemplates', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataprocProjectsRegionsWorkflowTemplatesCreateParams,
    query: V1Model.dataprocProjectsRegionsWorkflowTemplatesCreateQuery,
    body: 'WorkflowTemplate',
    response: { 200: 'WorkflowTemplate' },
    detail: {
      tags: ['projects'],
      description: 'Creates new workflow template.',
      operationId: 'dataproc.projects.regions.workflowTemplates.create',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
  .post('/v1/:parent/workflowTemplates:instantiateInline', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.dataprocProjectsRegionsWorkflowTemplatesInstantiateInlineParams,
    query: V1Model.dataprocProjectsRegionsWorkflowTemplatesInstantiateInlineQuery,
    body: 'WorkflowTemplate',
    response: { 200: 'Operation' },
    detail: {
      tags: ['projects'],
      description:
        'Instantiates a template and begins execution.This method is equivalent to executing the sequence CreateWorkflowTemplate, InstantiateWorkflowTemplate, DeleteWorkflowTemplate.The returned Operation can be used to track execution of workflow by polling operations.get. The Operation will complete when entire workflow is finished.The running workflow can be aborted via operations.cancel. This will cause any inflight jobs to be cancelled and workflow-owned clusters to be deleted.The Operation.metadata will be WorkflowMetadata (https://cloud.google.com/dataproc/docs/reference/rpc/google.cloud.dataproc.v1#workflowmetadata). Also see Using WorkflowMetadata (https://cloud.google.com/dataproc/docs/concepts/workflows/debugging#using_workflowmetadata).On successful completion, Operation.response will be Empty.',
      operationId: 'dataproc.projects.regions.workflowTemplates.instantiateInline',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
      ],
    },
  })
