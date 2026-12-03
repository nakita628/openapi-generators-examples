import { Elysia } from 'elysia'
import {
  ACMCertArnSchema,
  Base64EncodedSchema,
  CancelJobRunResponseSchema,
  CertificateSchema,
  ClientTokenSchema,
  CloudWatchMonitoringConfigurationSchema,
  ClusterIdSchema,
  ConfigurationSchema,
  ConfigurationListSchema,
  ConfigurationOverridesSchema,
  ContainerInfoSchema,
  ContainerProviderSchema,
  ContainerProviderTypeSchema,
  CreateManagedEndpointResponseSchema,
  CreateVirtualClusterResponseSchema,
  DateSchema,
  DeleteManagedEndpointResponseSchema,
  DeleteVirtualClusterResponseSchema,
  DescribeJobRunResponseSchema,
  DescribeManagedEndpointResponseSchema,
  DescribeVirtualClusterResponseSchema,
  EksInfoSchema,
  EndpointSchema,
  EndpointArnSchema,
  EndpointStateSchema,
  EndpointTypeSchema,
  EndpointsSchema,
  EntryPointArgumentSchema,
  EntryPointArgumentsSchema,
  EntryPointPathSchema,
  FailureReasonSchema,
  IAMRoleArnSchema,
  InternalServerExceptionSchema,
  JavaIntegerSchema,
  JobArnSchema,
  JobDriverSchema,
  JobRunSchema,
  JobRunStateSchema,
  JobRunsSchema,
  KubernetesNamespaceSchema,
  ListJobRunsResponseSchema,
  ListManagedEndpointsResponseSchema,
  ListVirtualClustersResponseSchema,
  LogGroupNameSchema,
  MonitoringConfigurationSchema,
  NextTokenSchema,
  PersistentAppUISchema,
  ReleaseLabelSchema,
  RequestIdentityUserArnSchema,
  ResourceIdStringSchema,
  ResourceNameStringSchema,
  ResourceNotFoundExceptionSchema,
  RetryPolicyConfigurationSchema,
  RetryPolicyExecutionSchema,
  S3MonitoringConfigurationSchema,
  SparkSqlJobDriverSchema,
  SparkSqlParametersSchema,
  SparkSubmitJobDriverSchema,
  SparkSubmitParametersSchema,
  StartJobRunResponseSchema,
  String1024Schema,
  String256Schema,
  StringEmpty256Schema,
  SubnetIdsSchema,
  TagMapSchema,
  UriStringSchema,
  ValidationExceptionSchema,
  VirtualClusterSchema,
  VirtualClusterArnSchema,
  VirtualClusterStateSchema,
  VirtualClustersSchema,
} from '../../components/schemas'
import { VirtualclustersModel } from './model'

export const virtualclusters = new Elysia()
  .model({
    ACMCertArn: ACMCertArnSchema,
    Base64Encoded: Base64EncodedSchema,
    CancelJobRunResponse: CancelJobRunResponseSchema,
    Certificate: CertificateSchema,
    ClientToken: ClientTokenSchema,
    CloudWatchMonitoringConfiguration: CloudWatchMonitoringConfigurationSchema,
    ClusterId: ClusterIdSchema,
    Configuration: ConfigurationSchema,
    ConfigurationList: ConfigurationListSchema,
    ConfigurationOverrides: ConfigurationOverridesSchema,
    ContainerInfo: ContainerInfoSchema,
    ContainerProvider: ContainerProviderSchema,
    ContainerProviderType: ContainerProviderTypeSchema,
    CreateManagedEndpointResponse: CreateManagedEndpointResponseSchema,
    CreateVirtualClusterResponse: CreateVirtualClusterResponseSchema,
    Date: DateSchema,
    DeleteManagedEndpointResponse: DeleteManagedEndpointResponseSchema,
    DeleteVirtualClusterResponse: DeleteVirtualClusterResponseSchema,
    DescribeJobRunResponse: DescribeJobRunResponseSchema,
    DescribeManagedEndpointResponse: DescribeManagedEndpointResponseSchema,
    DescribeVirtualClusterResponse: DescribeVirtualClusterResponseSchema,
    EksInfo: EksInfoSchema,
    Endpoint: EndpointSchema,
    EndpointArn: EndpointArnSchema,
    EndpointState: EndpointStateSchema,
    EndpointType: EndpointTypeSchema,
    Endpoints: EndpointsSchema,
    EntryPointArgument: EntryPointArgumentSchema,
    EntryPointArguments: EntryPointArgumentsSchema,
    EntryPointPath: EntryPointPathSchema,
    FailureReason: FailureReasonSchema,
    IAMRoleArn: IAMRoleArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    JavaInteger: JavaIntegerSchema,
    JobArn: JobArnSchema,
    JobDriver: JobDriverSchema,
    JobRun: JobRunSchema,
    JobRunState: JobRunStateSchema,
    JobRuns: JobRunsSchema,
    KubernetesNamespace: KubernetesNamespaceSchema,
    ListJobRunsResponse: ListJobRunsResponseSchema,
    ListManagedEndpointsResponse: ListManagedEndpointsResponseSchema,
    ListVirtualClustersResponse: ListVirtualClustersResponseSchema,
    LogGroupName: LogGroupNameSchema,
    MonitoringConfiguration: MonitoringConfigurationSchema,
    NextToken: NextTokenSchema,
    PersistentAppUI: PersistentAppUISchema,
    ReleaseLabel: ReleaseLabelSchema,
    RequestIdentityUserArn: RequestIdentityUserArnSchema,
    ResourceIdString: ResourceIdStringSchema,
    ResourceNameString: ResourceNameStringSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RetryPolicyConfiguration: RetryPolicyConfigurationSchema,
    RetryPolicyExecution: RetryPolicyExecutionSchema,
    S3MonitoringConfiguration: S3MonitoringConfigurationSchema,
    SparkSqlJobDriver: SparkSqlJobDriverSchema,
    SparkSqlParameters: SparkSqlParametersSchema,
    SparkSubmitJobDriver: SparkSubmitJobDriverSchema,
    SparkSubmitParameters: SparkSubmitParametersSchema,
    StartJobRunResponse: StartJobRunResponseSchema,
    String1024: String1024Schema,
    String256: String256Schema,
    StringEmpty256: StringEmpty256Schema,
    SubnetIds: SubnetIdsSchema,
    TagMap: TagMapSchema,
    UriString: UriStringSchema,
    ValidationException: ValidationExceptionSchema,
    VirtualCluster: VirtualClusterSchema,
    VirtualClusterArn: VirtualClusterArnSchema,
    VirtualClusterState: VirtualClusterStateSchema,
    VirtualClusters: VirtualClustersSchema,
  })
  .get('/virtualclusters/:virtualClusterId/jobruns/:jobRunId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VirtualclustersModel.DescribeJobRunParams,
    headers: VirtualclustersModel.DescribeJobRunHeaders,
    response: {
      200: 'DescribeJobRunResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Displays detailed information about a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS.',
      operationId: 'DescribeJobRun',
    },
  })
  .delete('/virtualclusters/:virtualClusterId/jobruns/:jobRunId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VirtualclustersModel.CancelJobRunParams,
    headers: VirtualclustersModel.CancelJobRunHeaders,
    response: {
      200: 'CancelJobRunResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Cancels a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS.',
      operationId: 'CancelJobRun',
    },
  })
  .get('/virtualclusters/:virtualClusterId/endpoints', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: VirtualclustersModel.ListManagedEndpointsParams,
    query: VirtualclustersModel.ListManagedEndpointsQuery,
    headers: VirtualclustersModel.ListManagedEndpointsHeaders,
    response: {
      200: 'ListManagedEndpointsResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Lists managed endpoints based on a set of parameters. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster.',
      operationId: 'ListManagedEndpoints',
    },
  })
  .post('/virtualclusters/:virtualClusterId/endpoints', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: VirtualclustersModel.CreateManagedEndpointParams,
    headers: VirtualclustersModel.CreateManagedEndpointHeaders,
    body: VirtualclustersModel.CreateManagedEndpointBody,
    response: {
      200: 'CreateManagedEndpointResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Creates a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster.',
      operationId: 'CreateManagedEndpoint',
    },
  })
  .get('/virtualclusters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: VirtualclustersModel.ListVirtualClustersQuery,
    headers: VirtualclustersModel.ListVirtualClustersHeaders,
    response: {
      200: 'ListVirtualClustersResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Lists information about the specified virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements.',
      operationId: 'ListVirtualClusters',
    },
  })
  .post('/virtualclusters', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: VirtualclustersModel.CreateVirtualClusterHeaders,
    body: VirtualclustersModel.CreateVirtualClusterBody,
    response: {
      200: 'CreateVirtualClusterResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Creates a virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements.',
      operationId: 'CreateVirtualCluster',
    },
  })
  .get('/virtualclusters/:virtualClusterId/endpoints/:endpointId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VirtualclustersModel.DescribeManagedEndpointParams,
    headers: VirtualclustersModel.DescribeManagedEndpointHeaders,
    response: {
      200: 'DescribeManagedEndpointResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Displays detailed information about a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster.',
      operationId: 'DescribeManagedEndpoint',
    },
  })
  .delete('/virtualclusters/:virtualClusterId/endpoints/:endpointId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VirtualclustersModel.DeleteManagedEndpointParams,
    headers: VirtualclustersModel.DeleteManagedEndpointHeaders,
    response: {
      200: 'DeleteManagedEndpointResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a managed endpoint. A managed endpoint is a gateway that connects Amazon EMR Studio to Amazon EMR on EKS so that Amazon EMR Studio can communicate with your virtual cluster.',
      operationId: 'DeleteManagedEndpoint',
    },
  })
  .get('/virtualclusters/:virtualClusterId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VirtualclustersModel.DescribeVirtualClusterParams,
    headers: VirtualclustersModel.DescribeVirtualClusterHeaders,
    response: {
      200: 'DescribeVirtualClusterResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Displays detailed information about a specified virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements.',
      operationId: 'DescribeVirtualCluster',
    },
  })
  .delete('/virtualclusters/:virtualClusterId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: VirtualclustersModel.DeleteVirtualClusterParams,
    headers: VirtualclustersModel.DeleteVirtualClusterHeaders,
    response: {
      200: 'DeleteVirtualClusterResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Deletes a virtual cluster. Virtual cluster is a managed entity on Amazon EMR on EKS. You can create, describe, list and delete virtual clusters. They do not consume any additional resource in your system. A single virtual cluster maps to a single Kubernetes namespace. Given this relationship, you can model virtual clusters the same way you model Kubernetes namespaces to meet your requirements.',
      operationId: 'DeleteVirtualCluster',
    },
  })
  .get('/virtualclusters/:virtualClusterId/jobruns', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: VirtualclustersModel.ListJobRunsParams,
    query: VirtualclustersModel.ListJobRunsQuery,
    headers: VirtualclustersModel.ListJobRunsHeaders,
    response: {
      200: 'ListJobRunsResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Lists job runs based on a set of parameters. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS.',
      operationId: 'ListJobRuns',
    },
  })
  .post('/virtualclusters/:virtualClusterId/jobruns', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: VirtualclustersModel.StartJobRunParams,
    headers: VirtualclustersModel.StartJobRunHeaders,
    body: VirtualclustersModel.StartJobRunBody,
    response: {
      200: 'StartJobRunResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Starts a job run. A job run is a unit of work, such as a Spark jar, PySpark script, or SparkSQL query, that you submit to Amazon EMR on EKS.',
      operationId: 'StartJobRun',
    },
  })
