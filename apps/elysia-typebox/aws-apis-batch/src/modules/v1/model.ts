import { t, type UnwrapSchema } from 'elysia'
import {
  BooleanSchema,
  CRAllocationStrategySchema,
  CRTypeSchema,
  CRUpdateAllocationStrategySchema,
  ComputeEnvironmentOrderSchema,
  Ec2ConfigurationListSchema,
  EksPodPropertiesSchema,
  EksPodPropertiesOverrideSchema,
  EnvironmentVariablesSchema,
  EphemeralStorageSchema,
  EvaluateOnExitListSchema,
  FargatePlatformConfigurationSchema,
  IntegerSchema,
  JobDependencySchema,
  JobExecutionTimeoutMinutesSchema,
  KeyValuesPairSchema,
  LaunchTemplateSpecificationSchema,
  LinuxParametersSchema,
  LogConfigurationSchema,
  MountPointsSchema,
  NetworkConfigurationSchema,
  NodePropertyOverridesSchema,
  NodeRangePropertiesSchema,
  PlatformCapabilitySchema,
  ResourceRequirementsSchema,
  RuntimePlatformSchema,
  SecretListSchema,
  ShareAttributesListSchema,
  StringSchema,
  StringListSchema,
  TagValueSchema,
  TagsMapSchema,
  UlimitsSchema,
  VolumesSchema,
} from '../../components/schemas'

export const V1Model = {
  CancelJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CancelJobBody: t.Object({
    jobId: t.String({ description: 'The Batch job ID of the job to cancel.' }),
    reason: t.String({
      description:
        'A message to attach to the job that explains the reason for canceling it. This message is returned by future <a>DescribeJobs</a> operations on the job. This message is also recorded in the Batch activity logs.',
    }),
  }),
  CreateComputeEnvironmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateComputeEnvironmentBody: t.Object({
    computeEnvironmentName: t.String({
      description:
        'The name for your compute environment. It can be up to 128 characters long. It can contain uppercase and lowercase letters, numbers, hyphens (-), and underscores (_).',
    }),
    type: t.UnionEnum(['MANAGED', 'UNMANAGED'], {
      description:
        'The type of the compute environment: <code>MANAGED</code> or <code>UNMANAGED</code>. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/compute_environments.html">Compute Environments</a> in the <i>Batch User Guide</i>.',
      default: undefined,
    }),
    state: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED'], {
        description:
          "<p>The state of the compute environment. If the state is <code>ENABLED</code>, then the compute environment accepts jobs from a queue and can scale out automatically based on queues.</p> <p>If the state is <code>ENABLED</code>, then the Batch scheduler can attempt to place jobs from an associated job queue on the compute resources within the environment. If the compute environment is managed, then it can scale its instances out or in automatically, based on the job queue demand.</p> <p>If the state is <code>DISABLED</code>, then the Batch scheduler doesn't attempt to place jobs within the environment. Jobs in a <code>STARTING</code> or <code>RUNNING</code> state continue to progress normally. Managed compute environments in the <code>DISABLED</code> state don't scale out. </p> <note> <p>Compute environments in a <code>DISABLED</code> state may continue to incur billing charges. To prevent additional charges, turn off and then delete the compute environment. For more information, see <a href=\"https://docs.aws.amazon.com/batch/latest/userguide/compute_environment_parameters.html#compute_environment_state\">State</a> in the <i>Batch User Guide</i>.</p> </note> <p>When an instance is idle, the instance scales down to the <code>minvCpus</code> value. However, the instance size doesn't change. For example, consider a <code>c5.8xlarge</code> instance with a <code>minvCpus</code> value of <code>4</code> and a <code>desiredvCpus</code> value of <code>36</code>. This instance doesn't scale down to a <code>c5.large</code> instance.</p>",
        default: undefined,
      }),
    ),
    unmanagedvCpus: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "<p>The maximum number of vCPUs for an unmanaged compute environment. This parameter is only used for fair share scheduling to reserve vCPU capacity for new share identifiers. If this parameter isn't provided for a fair share job queue, no vCPU capacity is reserved.</p> <note> <p>This parameter is only supported when the <code>type</code> parameter is set to <code>UNMANAGED</code>.</p> </note>",
      }),
    ),
    computeResources: t.Optional(
      t.Object(
        {
          type: t.Optional(t.Intersect([CRTypeSchema, t.Unknown()])),
          allocationStrategy: t.Optional(t.Intersect([CRAllocationStrategySchema, t.Unknown()])),
          minvCpus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          maxvCpus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          desiredvCpus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          instanceTypes: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
          imageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          subnets: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
          securityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
          ec2KeyPair: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          instanceRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
          placementGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          bidPercentage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          spotIamFleetRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          launchTemplate: t.Optional(t.Intersect([LaunchTemplateSpecificationSchema, t.Unknown()])),
          ec2Configuration: t.Optional(t.Intersect([Ec2ConfigurationListSchema, t.Unknown()])),
        },
        {
          description:
            'An object that represents an Batch compute resource. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/compute_environments.html">Compute environments</a> in the <i>Batch User Guide</i>.',
        },
      ),
    ),
    serviceRole: t.Optional(
      t.String({
        description:
          '<p>The full Amazon Resource Name (ARN) of the IAM role that allows Batch to make calls to other Amazon Web Services services on your behalf. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/service_IAM_role.html">Batch service IAM role</a> in the <i>Batch User Guide</i>.</p> <important> <p>If your account already created the Batch service-linked role, that role is used by default for your compute environment unless you specify a different role here. If the Batch service-linked role doesn\'t exist in your account, and no role is specified here, the service attempts to create the Batch service-linked role in your account.</p> </important> <p>If your specified role has a path other than <code>/</code>, then you must specify either the full role ARN (recommended) or prefix the role name with the path. For example, if a role with the name <code>bar</code> has a path of <code>/foo/</code>, specify <code>/foo/bar</code> as the role name. For more information, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_identifiers.html#identifiers-friendly-names">Friendly names and paths</a> in the <i>IAM User Guide</i>.</p> <note> <p>Depending on how you created your Batch service role, its ARN might contain the <code>service-role</code> path prefix. When you only specify the name of the service role, Batch assumes that your ARN doesn\'t use the <code>service-role</code> path prefix. Because of this, we recommend that you specify the full ARN of your service role when you create compute environments.</p> </note>',
      }),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          '<p>The tags that you apply to the compute environment to help you categorize and organize your resources. Each tag consists of a key and an optional value. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> in <i>Amazon Web Services General Reference</i>.</p> <p>These tags can be updated or removed using the <a href="https://docs.aws.amazon.com/batch/latest/APIReference/API_TagResource.html">TagResource</a> and <a href="https://docs.aws.amazon.com/batch/latest/APIReference/API_UntagResource.html">UntagResource</a> API operations. These tags don\'t propagate to the underlying compute resources.</p>',
      }),
    ),
    eksConfiguration: t.Optional(
      t.Object(
        {
          eksClusterArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          kubernetesNamespace: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        {
          description:
            'Configuration for the Amazon EKS cluster that supports the Batch compute environment. The cluster must exist before the compute environment can be created.',
        },
      ),
    ),
  }),
  CreateJobQueueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateJobQueueBody: t.Object({
    jobQueueName: t.String({
      description:
        'The name of the job queue. It can be up to 128 letters long. It can contain uppercase and lowercase letters, numbers, hyphens (-), and underscores (_).',
    }),
    state: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED'], {
        description:
          "The state of the job queue. If the job queue state is <code>ENABLED</code>, it is able to accept jobs. If the job queue state is <code>DISABLED</code>, new jobs can't be added to the queue, but jobs already in the queue can finish.",
        default: undefined,
      }),
    ),
    schedulingPolicyArn: t.Optional(
      t.String({
        description:
          "The Amazon Resource Name (ARN) of the fair share scheduling policy. If this parameter is specified, the job queue uses a fair share scheduling policy. If this parameter isn't specified, the job queue uses a first in, first out (FIFO) scheduling policy. After a job queue is created, you can replace but can't remove the fair share scheduling policy. The format is <code>aws:<i>Partition</i>:batch:<i>Region</i>:<i>Account</i>:scheduling-policy/<i>Name</i> </code>. An example is <code>aws:aws:batch:us-west-2:123456789012:scheduling-policy/MySchedulingPolicy</code>.",
      }),
    ),
    priority: t.Integer({
      maximum: 9007199254740991,
      description:
        "The priority of the job queue. Job queues with a higher priority (or a higher integer value for the <code>priority</code> parameter) are evaluated first when associated with the same compute environment. Priority is determined in descending order. For example, a job queue with a priority value of <code>10</code> is given scheduling preference over a job queue with a priority value of <code>1</code>. All of the compute environments must be either EC2 (<code>EC2</code> or <code>SPOT</code>) or Fargate (<code>FARGATE</code> or <code>FARGATE_SPOT</code>); EC2 and Fargate compute environments can't be mixed.",
    }),
    computeEnvironmentOrder: t.Array(ComputeEnvironmentOrderSchema, {
      description:
        "<p>The set of compute environments mapped to a job queue and their order relative to each other. The job scheduler uses this parameter to determine which compute environment runs a specific job. Compute environments must be in the <code>VALID</code> state before you can associate them with a job queue. You can associate up to three compute environments with a job queue. All of the compute environments must be either EC2 (<code>EC2</code> or <code>SPOT</code>) or Fargate (<code>FARGATE</code> or <code>FARGATE_SPOT</code>); EC2 and Fargate compute environments can't be mixed.</p> <note> <p>All compute environments that are associated with a job queue must share the same architecture. Batch doesn't support mixing compute environment architecture types in a single job queue.</p> </note>",
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'The tags that you apply to the job queue to help you categorize and organize your resources. Each tag consists of a key and an optional value. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/using-tags.html">Tagging your Batch resources</a> in <i>Batch User Guide</i>.',
      }),
    ),
  }),
  CreateSchedulingPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSchedulingPolicyBody: t.Object({
    name: t.String({
      description:
        'The name of the scheduling policy. It can be up to 128 letters long. It can contain uppercase and lowercase letters, numbers, hyphens (-), and underscores (_).',
    }),
    fairsharePolicy: t.Optional(
      t.Object(
        {
          shareDecaySeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          computeReservation: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          shareDistribution: t.Optional(t.Intersect([ShareAttributesListSchema, t.Unknown()])),
        },
        { description: 'The fair share policy for a scheduling policy.' },
      ),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          '<p>The tags that you apply to the scheduling policy to help you categorize and organize your resources. Each tag consists of a key and an optional value. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> in <i>Amazon Web Services General Reference</i>.</p> <p>These tags can be updated or removed using the <a href="https://docs.aws.amazon.com/batch/latest/APIReference/API_TagResource.html">TagResource</a> and <a href="https://docs.aws.amazon.com/batch/latest/APIReference/API_UntagResource.html">UntagResource</a> API operations.</p>',
      }),
    ),
  }),
  DeleteComputeEnvironmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteComputeEnvironmentBody: t.Object({
    computeEnvironment: t.String({
      description: 'The name or Amazon Resource Name (ARN) of the compute environment to delete.',
    }),
  }),
  DeleteJobQueueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteJobQueueBody: t.Object({
    jobQueue: t.String({
      description: 'The short name or full Amazon Resource Name (ARN) of the queue to delete.',
    }),
  }),
  DeleteSchedulingPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteSchedulingPolicyBody: t.Object({
    arn: t.String({
      description: 'The Amazon Resource Name (ARN) of the scheduling policy to delete.',
    }),
  }),
  DeregisterJobDefinitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeregisterJobDefinitionBody: t.Object({
    jobDefinition: t.String({
      description:
        'The name and revision (<code>name:revision</code>) or full Amazon Resource Name (ARN) of the job definition to deregister.',
    }),
  }),
  DescribeComputeEnvironmentsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  DescribeComputeEnvironmentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeComputeEnvironmentsBody: t.Object({
    computeEnvironments: t.Optional(
      t.Array(StringSchema, {
        description:
          'A list of up to 100 compute environment names or full Amazon Resource Name (ARN) entries.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The maximum number of cluster results returned by <code>DescribeComputeEnvironments</code> in paginated output. When this parameter is used, <code>DescribeComputeEnvironments</code> only returns <code>maxResults</code> results in a single page along with a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeComputeEnvironments</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>DescribeComputeEnvironments</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          "<p>The <code>nextToken</code> value returned from a previous paginated <code>DescribeComputeEnvironments</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return.</p> <note> <p>Treat this token as an opaque identifier that's only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
      }),
    ),
  }),
  DescribeJobDefinitionsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  DescribeJobDefinitionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeJobDefinitionsBody: t.Object({
    jobDefinitions: t.Optional(
      t.Array(StringSchema, {
        description:
          'A list of up to 100 job definitions. Each entry in the list can either be an ARN in the format <code>arn:aws:batch:${Region}:${Account}:job-definition/${JobDefinitionName}:${Revision}</code> or a short version using the form <code>${JobDefinitionName}:${Revision}</code>.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The maximum number of results returned by <code>DescribeJobDefinitions</code> in paginated output. When this parameter is used, <code>DescribeJobDefinitions</code> only returns <code>maxResults</code> results in a single page and a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeJobDefinitions</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>DescribeJobDefinitions</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
      }),
    ),
    jobDefinitionName: t.Optional(
      t.String({ description: 'The name of the job definition to describe.' }),
    ),
    status: t.Optional(t.String({ description: 'The status used to filter job definitions.' })),
    nextToken: t.Optional(
      t.String({
        description:
          "<p>The <code>nextToken</code> value returned from a previous paginated <code>DescribeJobDefinitions</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return.</p> <note> <p>Treat this token as an opaque identifier that's only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
      }),
    ),
  }),
  DescribeJobQueuesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  DescribeJobQueuesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeJobQueuesBody: t.Object({
    jobQueues: t.Optional(
      t.Array(StringSchema, {
        description:
          'A list of up to 100 queue names or full queue Amazon Resource Name (ARN) entries.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The maximum number of results returned by <code>DescribeJobQueues</code> in paginated output. When this parameter is used, <code>DescribeJobQueues</code> only returns <code>maxResults</code> results in a single page and a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>DescribeJobQueues</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>DescribeJobQueues</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          "<p>The <code>nextToken</code> value returned from a previous paginated <code>DescribeJobQueues</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return.</p> <note> <p>Treat this token as an opaque identifier that's only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
      }),
    ),
  }),
  DescribeJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeJobsBody: t.Object({
    jobs: t.Array(StringSchema, { description: 'A list of up to 100 job IDs.' }),
  }),
  DescribeSchedulingPoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeSchedulingPoliciesBody: t.Object({
    arns: t.Array(StringSchema, {
      description: 'A list of up to 100 scheduling policy Amazon Resource Name (ARN) entries.',
    }),
  }),
  ListJobsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListJobsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListJobsBody: t.Object({
    jobQueue: t.Optional(
      t.String({
        description:
          'The name or full Amazon Resource Name (ARN) of the job queue used to list jobs.',
      }),
    ),
    arrayJobId: t.Optional(
      t.String({
        description:
          'The job ID for an array job. Specifying an array job ID with this parameter lists all child jobs from within the specified array.',
      }),
    ),
    multiNodeJobId: t.Optional(
      t.String({
        description:
          'The job ID for a multi-node parallel job. Specifying a multi-node parallel job ID with this parameter lists all nodes that are associated with the specified job.',
      }),
    ),
    jobStatus: t.Optional(
      t.UnionEnum(
        ['SUBMITTED', 'PENDING', 'RUNNABLE', 'STARTING', 'RUNNING', 'SUCCEEDED', 'FAILED'],
        {
          description:
            "The job status used to filter jobs in the specified queue. If the <code>filters</code> parameter is specified, the <code>jobStatus</code> parameter is ignored and jobs with any status are returned. If you don't specify a status, only <code>RUNNING</code> jobs are returned.",
          default: undefined,
        },
      ),
    ),
    maxResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The maximum number of results returned by <code>ListJobs</code> in paginated output. When this parameter is used, <code>ListJobs</code> only returns <code>maxResults</code> results in a single page and a <code>nextToken</code> response element. The remaining results of the initial request can be seen by sending another <code>ListJobs</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, then <code>ListJobs</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          "<p>The <code>nextToken</code> value returned from a previous paginated <code>ListJobs</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return.</p> <note> <p>Treat this token as an opaque identifier that's only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
      }),
    ),
    filters: t.Optional(
      t.Array(KeyValuesPairSchema, {
        description:
          "<p>The filter to apply to the query. Only one filter can be used at a time. When the filter is used, <code>jobStatus</code> is ignored. The filter doesn't apply to child jobs in an array or multi-node parallel (MNP) jobs. The results are sorted by the <code>createdAt</code> field, with the most recent jobs being first.</p> <dl> <dt>JOB_NAME</dt> <dd> <p>The value of the filter is a case-insensitive match for the job name. If the value ends with an asterisk (*), the filter matches any job name that begins with the string before the '*'. This corresponds to the <code>jobName</code> value. For example, <code>test1</code> matches both <code>Test1</code> and <code>test1</code>, and <code>test1*</code> matches both <code>test1</code> and <code>Test10</code>. When the <code>JOB_NAME</code> filter is used, the results are grouped by the job name and version.</p> </dd> <dt>JOB_DEFINITION</dt> <dd> <p>The value for the filter is the name or Amazon Resource Name (ARN) of the job definition. This corresponds to the <code>jobDefinition</code> value. The value is case sensitive. When the value for the filter is the job definition name, the results include all the jobs that used any revision of that job definition name. If the value ends with an asterisk (*), the filter matches any job definition name that begins with the string before the '*'. For example, <code>jd1</code> matches only <code>jd1</code>, and <code>jd1*</code> matches both <code>jd1</code> and <code>jd1A</code>. The version of the job definition that's used doesn't affect the sort order. When the <code>JOB_DEFINITION</code> filter is used and the ARN is used (which is in the form <code>arn:${Partition}:batch:${Region}:${Account}:job-definition/${JobDefinitionName}:${Revision}</code>), the results include jobs that used the specified revision of the job definition. Asterisk (*) isn't supported when the ARN is used.</p> </dd> <dt>BEFORE_CREATED_AT</dt> <dd> <p>The value for the filter is the time that's before the job was created. This corresponds to the <code>createdAt</code> value. The value is a string representation of the number of milliseconds since 00:00:00 UTC (midnight) on January 1, 1970.</p> </dd> <dt>AFTER_CREATED_AT</dt> <dd> <p>The value for the filter is the time that's after the job was created. This corresponds to the <code>createdAt</code> value. The value is a string representation of the number of milliseconds since 00:00:00 UTC (midnight) on January 1, 1970.</p> </dd> </dl>",
      }),
    ),
  }),
  ListSchedulingPoliciesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  ListSchedulingPoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListSchedulingPoliciesBody: t.Object({
    maxResults: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The maximum number of results that's returned by <code>ListSchedulingPolicies</code> in paginated output. When this parameter is used, <code>ListSchedulingPolicies</code> only returns <code>maxResults</code> results in a single page and a <code>nextToken</code> response element. You can see the remaining results of the initial request by sending another <code>ListSchedulingPolicies</code> request with the returned <code>nextToken</code> value. This value can be between 1 and 100. If this parameter isn't used, <code>ListSchedulingPolicies</code> returns up to 100 results and a <code>nextToken</code> value if applicable.",
      }),
    ),
    nextToken: t.Optional(
      t.String({
        description:
          "<p>The <code>nextToken</code> value that's returned from a previous paginated <code>ListSchedulingPolicies</code> request where <code>maxResults</code> was used and the results exceeded the value of that parameter. Pagination continues from the end of the previous results that returned the <code>nextToken</code> value. This value is <code>null</code> when there are no more results to return.</p> <note> <p>Treat this token as an opaque identifier that's only used to retrieve the next items in a list and not for other programmatic purposes.</p> </note>",
      }),
    ),
  }),
  ListTagsForResourceParams: t.Object({ resourceArn: t.String() }),
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceParams: t.Object({ resourceArn: t.String() }),
  TagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceBody: t.Object({
    tags: t.Record(t.String(), TagValueSchema, {
      minProperties: 1,
      maxProperties: 50,
      description:
        'The tags that you apply to the resource to help you categorize and organize your resources. Each tag consists of a key and an optional value. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> in <i>Amazon Web Services General Reference</i>.',
    }),
  }),
  RegisterJobDefinitionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RegisterJobDefinitionBody: t.Object({
    jobDefinitionName: t.String({
      description:
        'The name of the job definition to register. It can be up to 128 letters long. It can contain uppercase and lowercase letters, numbers, hyphens (-), and underscores (_).',
    }),
    type: t.UnionEnum(['container', 'multinode'], {
      description:
        '<p>The type of job definition. For more information about multi-node parallel jobs, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/multi-node-job-def.html">Creating a multi-node parallel job definition</a> in the <i>Batch User Guide</i>.</p> <note> <p>If the job is run on Fargate resources, then <code>multinode</code> isn\'t supported.</p> </note>',
      default: undefined,
    }),
    parameters: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'Default parameter substitution placeholders to set in the job definition. Parameters are specified as a key-value pair mapping. Parameters in a <code>SubmitJob</code> request override any corresponding parameter defaults from the job definition.',
      }),
    ),
    schedulingPriority: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '<p>The scheduling priority for jobs that are submitted with this job definition. This only affects jobs in job queues with a fair share policy. Jobs with a higher scheduling priority are scheduled before jobs with a lower scheduling priority.</p> <p>The minimum supported value is 0 and the maximum supported value is 9999.</p>',
      }),
    ),
    containerProperties: t.Optional(
      t.Object(
        {
          image: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          vcpus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          memory: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          command: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
          jobRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          executionRoleArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          volumes: t.Optional(t.Intersect([VolumesSchema, t.Unknown()])),
          environment: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])),
          mountPoints: t.Optional(t.Intersect([MountPointsSchema, t.Unknown()])),
          readonlyRootFilesystem: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          privileged: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          ulimits: t.Optional(t.Intersect([UlimitsSchema, t.Unknown()])),
          user: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          instanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          resourceRequirements: t.Optional(t.Intersect([ResourceRequirementsSchema, t.Unknown()])),
          linuxParameters: t.Optional(t.Intersect([LinuxParametersSchema, t.Unknown()])),
          logConfiguration: t.Optional(t.Intersect([LogConfigurationSchema, t.Unknown()])),
          secrets: t.Optional(t.Intersect([SecretListSchema, t.Unknown()])),
          networkConfiguration: t.Optional(t.Intersect([NetworkConfigurationSchema, t.Unknown()])),
          fargatePlatformConfiguration: t.Optional(
            t.Intersect([FargatePlatformConfigurationSchema, t.Unknown()]),
          ),
          ephemeralStorage: t.Optional(t.Intersect([EphemeralStorageSchema, t.Unknown()])),
          runtimePlatform: t.Optional(RuntimePlatformSchema),
        },
        {
          description:
            "Container properties are used for Amazon ECS based job definitions. These properties to describe the container that's launched as part of a job.",
        },
      ),
    ),
    nodeProperties: t.Optional(
      t.Object(
        {
          numNodes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          mainNode: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          nodeRangeProperties: t.Optional(t.Intersect([NodeRangePropertiesSchema, t.Unknown()])),
        },
        {
          description:
            "<p>An object that represents the node properties of a multi-node parallel job.</p> <note> <p>Node properties can't be specified for Amazon EKS based job definitions.</p> </note>",
        },
      ),
    ),
    retryStrategy: t.Optional(
      t.Object(
        {
          attempts: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          evaluateOnExit: t.Optional(t.Intersect([EvaluateOnExitListSchema, t.Unknown()])),
        },
        {
          description:
            'The retry strategy that\'s associated with a job. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/job_retries.html">Automated job retries</a> in the <i>Batch User Guide</i>.',
        },
      ),
    ),
    propagateTags: t.Optional(
      t.Boolean({
        description:
          '<p>Specifies whether to propagate the tags from the job or job definition to the corresponding Amazon ECS task. If no value is specified, the tags are not propagated. Tags can only be propagated to the tasks during task creation. For tags with the same name, job tags are given priority over job definitions tags. If the total number of combined tags from the job and job definition is over 50, the job is moved to the <code>FAILED</code> state.</p> <note> <p>If the job runs on Amazon EKS resources, then you must not specify <code>propagateTags</code>.</p> </note>',
      }),
    ),
    timeout: t.Optional(
      t.Object(
        { attemptDurationSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
        { description: 'An object that represents a job timeout configuration.' },
      ),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'The tags that you apply to the job definition to help you categorize and organize your resources. Each tag consists of a key and an optional value. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/using-tags.html">Tagging Amazon Web Services Resources</a> in <i>Batch User Guide</i>.',
      }),
    ),
    platformCapabilities: t.Optional(
      t.Array(PlatformCapabilitySchema, {
        description:
          '<p>The platform capabilities required by the job definition. If no value is specified, it defaults to <code>EC2</code>. To run the job on Fargate resources, specify <code>FARGATE</code>.</p> <note> <p>If the job runs on Amazon EKS resources, then you must not specify <code>platformCapabilities</code>.</p> </note>',
      }),
    ),
    eksProperties: t.Optional(
      t.Object(
        { podProperties: t.Optional(t.Intersect([EksPodPropertiesSchema, t.Unknown()])) },
        {
          description:
            'An object that contains the properties for the Kubernetes resources of a job.',
        },
      ),
    ),
  }),
  SubmitJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SubmitJobBody: t.Object({
    jobName: t.String({
      description:
        'The name of the job. It can be up to 128 letters long. The first character must be alphanumeric, can contain uppercase and lowercase letters, numbers, hyphens (-), and underscores (_).',
    }),
    jobQueue: t.String({
      description:
        'The job queue where the job is submitted. You can specify either the name or the Amazon Resource Name (ARN) of the queue.',
    }),
    shareIdentifier: t.Optional(
      t.String({
        description:
          "<p>The share identifier for the job. Don't specify this parameter if the job queue doesn't have a scheduling policy. If the job queue has a scheduling policy, then this parameter must be specified.</p> <p>This string is limited to 255 alphanumeric characters, and can be followed by an asterisk (*).</p>",
      }),
    ),
    schedulingPriorityOverride: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '<p>The scheduling priority for the job. This only affects jobs in job queues with a fair share policy. Jobs with a higher scheduling priority are scheduled before jobs with a lower scheduling priority. This overrides any scheduling priority in the job definition.</p> <p>The minimum supported value is 0 and the maximum supported value is 9999.</p>',
      }),
    ),
    arrayProperties: t.Optional(
      t.Object(
        { size: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
        { description: 'An object that represents an Batch array job.' },
      ),
    ),
    dependsOn: t.Optional(
      t.Array(JobDependencySchema, {
        description:
          'A list of dependencies for the job. A job can depend upon a maximum of 20 jobs. You can specify a <code>SEQUENTIAL</code> type dependency without specifying a job ID for array jobs so that each child array job completes sequentially, starting at index 0. You can also specify an <code>N_TO_N</code> type dependency with a job ID for array jobs. In that case, each index child of this job must wait for the corresponding index child of each dependency to complete before it can begin.',
      }),
    ),
    jobDefinition: t.String({
      description:
        '<p>The job definition used by this job. This value can be one of <code>definition-name</code>, <code>definition-name:revision</code>, or the Amazon Resource Name (ARN) for the job definition, with or without the revision (<code>arn:aws:batch:<i>region</i>:<i>account</i>:job-definition/<i>definition-name</i>:<i>revision</i> </code>, or <code>arn:aws:batch:<i>region</i>:<i>account</i>:job-definition/<i>definition-name</i> </code>).</p> <p>If the revision is not specified, then the latest active revision is used.</p>',
    }),
    parameters: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'Additional parameters passed to the job that replace parameter substitution placeholders that are set in the job definition. Parameters are specified as a key and value pair mapping. Parameters in a <code>SubmitJob</code> request override any corresponding parameter defaults from the job definition.',
      }),
    ),
    containerOverrides: t.Optional(
      t.Object(
        {
          vcpus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          memory: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          command: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
          instanceType: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          environment: t.Optional(t.Intersect([EnvironmentVariablesSchema, t.Unknown()])),
          resourceRequirements: t.Optional(t.Intersect([ResourceRequirementsSchema, t.Unknown()])),
        },
        {
          description:
            '<p>The overrides that should be sent to a container.</p> <p>For information about using Batch overrides when you connect event sources to targets, see <a href="https://docs.aws.amazon.com/eventbridge/latest/pipes-reference/API_BatchContainerOverrides.html">BatchContainerOverrides</a>.</p>',
        },
      ),
    ),
    nodeOverrides: t.Optional(
      t.Object(
        {
          numNodes: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          nodePropertyOverrides: t.Optional(
            t.Intersect([NodePropertyOverridesSchema, t.Unknown()]),
          ),
        },
        {
          description:
            "<p>An object that represents any node overrides to a job definition that's used in a <a>SubmitJob</a> API operation.</p> <note> <p>This parameter isn't applicable to jobs that are running on Fargate resources. Don't provide it for these jobs. Rather, use <code>containerOverrides</code> instead.</p> </note>",
        },
      ),
    ),
    retryStrategy: t.Optional(
      t.Object(
        {
          attempts: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          evaluateOnExit: t.Optional(t.Intersect([EvaluateOnExitListSchema, t.Unknown()])),
        },
        {
          description:
            'The retry strategy that\'s associated with a job. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/job_retries.html">Automated job retries</a> in the <i>Batch User Guide</i>.',
        },
      ),
    ),
    propagateTags: t.Optional(
      t.Boolean({
        description:
          "Specifies whether to propagate the tags from the job or job definition to the corresponding Amazon ECS task. If no value is specified, the tags aren't propagated. Tags can only be propagated to the tasks during task creation. For tags with the same name, job tags are given priority over job definitions tags. If the total number of combined tags from the job and job definition is over 50, the job is moved to the <code>FAILED</code> state. When specified, this overrides the tag propagation setting in the job definition.",
      }),
    ),
    timeout: t.Optional(
      t.Object(
        { attemptDurationSeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])) },
        { description: 'An object that represents a job timeout configuration.' },
      ),
    ),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'The tags that you apply to the job request to help you categorize and organize your resources. Each tag consists of a key and an optional value. For more information, see <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> in <i>Amazon Web Services General Reference</i>.',
      }),
    ),
    eksPropertiesOverride: t.Optional(
      t.Object(
        { podProperties: t.Optional(t.Intersect([EksPodPropertiesOverrideSchema, t.Unknown()])) },
        { description: 'An object that contains overrides for the Kubernetes resources of a job.' },
      ),
    ),
  }),
  TerminateJobHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TerminateJobBody: t.Object({
    jobId: t.String({ description: 'The Batch job ID of the job to terminate.' }),
    reason: t.String({
      description:
        'A message to attach to the job that explains the reason for canceling it. This message is returned by future <a>DescribeJobs</a> operations on the job. This message is also recorded in the Batch activity logs.',
    }),
  }),
  UpdateComputeEnvironmentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateComputeEnvironmentBody: t.Object({
    computeEnvironment: t.String({
      description:
        'The name or full Amazon Resource Name (ARN) of the compute environment to update.',
    }),
    state: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED'], {
        description:
          "<p>The state of the compute environment. Compute environments in the <code>ENABLED</code> state can accept jobs from a queue and scale in or out automatically based on the workload demand of its associated queues.</p> <p>If the state is <code>ENABLED</code>, then the Batch scheduler can attempt to place jobs from an associated job queue on the compute resources within the environment. If the compute environment is managed, then it can scale its instances out or in automatically, based on the job queue demand.</p> <p>If the state is <code>DISABLED</code>, then the Batch scheduler doesn't attempt to place jobs within the environment. Jobs in a <code>STARTING</code> or <code>RUNNING</code> state continue to progress normally. Managed compute environments in the <code>DISABLED</code> state don't scale out. </p> <note> <p>Compute environments in a <code>DISABLED</code> state may continue to incur billing charges. To prevent additional charges, turn off and then delete the compute environment. For more information, see <a href=\"https://docs.aws.amazon.com/batch/latest/userguide/compute_environment_parameters.html#compute_environment_state\">State</a> in the <i>Batch User Guide</i>.</p> </note> <p>When an instance is idle, the instance scales down to the <code>minvCpus</code> value. However, the instance size doesn't change. For example, consider a <code>c5.8xlarge</code> instance with a <code>minvCpus</code> value of <code>4</code> and a <code>desiredvCpus</code> value of <code>36</code>. This instance doesn't scale down to a <code>c5.large</code> instance.</p>",
        default: undefined,
      }),
    ),
    unmanagedvCpus: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The maximum number of vCPUs expected to be used for an unmanaged compute environment. Don't specify this parameter for a managed compute environment. This parameter is only used for fair share scheduling to reserve vCPU capacity for new share identifiers. If this parameter isn't provided for a fair share job queue, no vCPU capacity is reserved.",
      }),
    ),
    computeResources: t.Optional(
      t.Object(
        {
          minvCpus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          maxvCpus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          desiredvCpus: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          subnets: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
          securityGroupIds: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
          allocationStrategy: t.Optional(
            t.Intersect([CRUpdateAllocationStrategySchema, t.Unknown()]),
          ),
          instanceTypes: t.Optional(t.Intersect([StringListSchema, t.Unknown()])),
          ec2KeyPair: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          instanceRole: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          tags: t.Optional(t.Intersect([TagsMapSchema, t.Unknown()])),
          placementGroup: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          bidPercentage: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          launchTemplate: t.Optional(t.Intersect([LaunchTemplateSpecificationSchema, t.Unknown()])),
          ec2Configuration: t.Optional(t.Intersect([Ec2ConfigurationListSchema, t.Unknown()])),
          updateToLatestImageVersion: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          type: t.Optional(t.Intersect([CRTypeSchema, t.Unknown()])),
          imageId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
        },
        {
          description:
            'An object that represents the attributes of a compute environment that can be updated. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>.',
        },
      ),
    ),
    serviceRole: t.Optional(
      t.String({
        description:
          '<p>The full Amazon Resource Name (ARN) of the IAM role that allows Batch to make calls to other Amazon Web Services services on your behalf. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/service_IAM_role.html">Batch service IAM role</a> in the <i>Batch User Guide</i>.</p> <important> <p>If the compute environment has a service-linked role, it can\'t be changed to use a regular IAM role. Likewise, if the compute environment has a regular IAM role, it can\'t be changed to use a service-linked role. To update the parameters for the compute environment that require an infrastructure update to change, the <b>AWSServiceRoleForBatch</b> service-linked role must be used. For more information, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>.</p> </important> <p>If your specified role has a path other than <code>/</code>, then you must either specify the full role ARN (recommended) or prefix the role name with the path.</p> <note> <p>Depending on how you created your Batch service role, its ARN might contain the <code>service-role</code> path prefix. When you only specify the name of the service role, Batch assumes that your ARN doesn\'t use the <code>service-role</code> path prefix. Because of this, we recommend that you specify the full ARN of your service role when you create compute environments.</p> </note>',
      }),
    ),
    updatePolicy: t.Optional(
      t.Object(
        {
          terminateJobsOnUpdate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
          jobExecutionTimeoutMinutes: t.Optional(
            t.Intersect([JobExecutionTimeoutMinutesSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'Specifies the infrastructure update policy for the compute environment. For more information about infrastructure updates, see <a href="https://docs.aws.amazon.com/batch/latest/userguide/updating-compute-environments.html">Updating compute environments</a> in the <i>Batch User Guide</i>.',
        },
      ),
    ),
  }),
  UpdateJobQueueHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateJobQueueBody: t.Object({
    jobQueue: t.String({
      description: 'The name or the Amazon Resource Name (ARN) of the job queue.',
    }),
    state: t.Optional(
      t.UnionEnum(['ENABLED', 'DISABLED'], {
        description:
          "Describes the queue's ability to accept new jobs. If the job queue state is <code>ENABLED</code>, it can accept jobs. If the job queue state is <code>DISABLED</code>, new jobs can't be added to the queue, but jobs already in the queue can finish.",
        default: undefined,
      }),
    ),
    schedulingPolicyArn: t.Optional(
      t.String({
        description:
          'Amazon Resource Name (ARN) of the fair share scheduling policy. Once a job queue is created, the fair share scheduling policy can be replaced but not removed. The format is <code>aws:<i>Partition</i>:batch:<i>Region</i>:<i>Account</i>:scheduling-policy/<i>Name</i> </code>. For example, <code>aws:aws:batch:us-west-2:123456789012:scheduling-policy/MySchedulingPolicy</code>.',
      }),
    ),
    priority: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The priority of the job queue. Job queues with a higher priority (or a higher integer value for the <code>priority</code> parameter) are evaluated first when associated with the same compute environment. Priority is determined in descending order. For example, a job queue with a priority value of <code>10</code> is given scheduling preference over a job queue with a priority value of <code>1</code>. All of the compute environments must be either EC2 (<code>EC2</code> or <code>SPOT</code>) or Fargate (<code>FARGATE</code> or <code>FARGATE_SPOT</code>). EC2 and Fargate compute environments can't be mixed.",
      }),
    ),
    computeEnvironmentOrder: t.Optional(
      t.Array(ComputeEnvironmentOrderSchema, {
        description:
          "<p>Details the set of compute environments mapped to a job queue and their order relative to each other. This is one of the parameters used by the job scheduler to determine which compute environment runs a given job. Compute environments must be in the <code>VALID</code> state before you can associate them with a job queue. All of the compute environments must be either EC2 (<code>EC2</code> or <code>SPOT</code>) or Fargate (<code>FARGATE</code> or <code>FARGATE_SPOT</code>). EC2 and Fargate compute environments can't be mixed.</p> <note> <p>All compute environments that are associated with a job queue must share the same architecture. Batch doesn't support mixing compute environment architecture types in a single job queue.</p> </note>",
      }),
    ),
  }),
  UpdateSchedulingPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdateSchedulingPolicyBody: t.Object({
    arn: t.String({
      description: 'The Amazon Resource Name (ARN) of the scheduling policy to update.',
    }),
    fairsharePolicy: t.Optional(
      t.Object(
        {
          shareDecaySeconds: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          computeReservation: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
          shareDistribution: t.Optional(t.Intersect([ShareAttributesListSchema, t.Unknown()])),
        },
        { description: 'The fair share policy for a scheduling policy.' },
      ),
    ),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
