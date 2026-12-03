import { t, type UnwrapSchema } from 'elysia'
import {
  ClusterIdSchema,
  ConfigurationListSchema,
  ContainerInfoSchema,
  ContainerProviderTypeSchema,
  JavaIntegerSchema,
  MonitoringConfigurationSchema,
  SparkSqlJobDriverSchema,
  SparkSubmitJobDriverSchema,
  String1024Schema,
  StringEmpty256Schema,
} from '../../components/schemas'

export const VirtualclustersModel = {
  DescribeJobRunParams: t.Object({
    jobRunId: t.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
    virtualClusterId: t.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
  }),
  DescribeJobRunHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CancelJobRunParams: t.Object({
    jobRunId: t.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
    virtualClusterId: t.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
  }),
  CancelJobRunHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListManagedEndpointsParams: t.Object({
    virtualClusterId: t.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
  }),
  ListManagedEndpointsQuery: t.Object({
    createdBefore: t.Optional(t.Date()),
    createdAfter: t.Optional(t.Date()),
    types: t.Optional(
      t.Array(t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 64 }), { maxItems: 10 }),
    ),
    states: t.Optional(
      t.Array(
        t.UnionEnum(['CREATING', 'ACTIVE', 'TERMINATING', 'TERMINATED', 'TERMINATED_WITH_ERRORS'], {
          default: undefined,
        }),
        { maxItems: 10 },
      ),
    ),
    maxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    nextToken: t.Optional(t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 1024 })),
  }),
  ListManagedEndpointsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateManagedEndpointParams: t.Object({
    virtualClusterId: t.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
  }),
  CreateManagedEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateManagedEndpointBody: t.Object({
    name: t.String({
      pattern: '[\\.\\-_/#A-Za-z0-9]+',
      minLength: 1,
      maxLength: 64,
      description: 'The name of the managed endpoint.',
    }),
    type: t.String({
      pattern: '.*\\S.*',
      minLength: 1,
      maxLength: 64,
      description: 'The type of the managed endpoint.',
    }),
    releaseLabel: t.String({
      pattern: '[\\.\\-_/A-Za-z0-9]+',
      minLength: 1,
      maxLength: 64,
      description: 'The Amazon EMR release version.',
    }),
    executionRoleArn: t.String({
      pattern:
        '^arn:(aws[a-zA-Z0-9-]*):iam::(\\d{12})?:(role((\\u002F)|(\\u002F[\\u0021-\\u007F]+\\u002F))[\\w+=,.@-]+)$',
      minLength: 20,
      maxLength: 2048,
      description: 'The ARN of the execution role.',
    }),
    certificateArn: t.Optional(
      t.String({
        pattern: '^arn:(aws[a-zA-Z0-9-]*):acm:.+:(\\d{12}):certificate/.+$',
        minLength: 44,
        maxLength: 2048,
        description:
          'The certificate ARN provided by users for the managed endpoint. This field is under deprecation and will be removed in future releases.',
      }),
    ),
    configurationOverrides: t.Optional(
      t.Object(
        {
          applicationConfiguration: t.Optional(t.Intersect([ConfigurationListSchema, t.Unknown()])),
          monitoringConfiguration: t.Optional(
            t.Intersect([MonitoringConfigurationSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'A configuration specification to be used to override existing configurations.',
        },
      ),
    ),
    clientToken: t.String({
      pattern: '.*\\S.*',
      minLength: 1,
      maxLength: 64,
      description: 'The client idempotency token for this create call.',
    }),
    tags: t.Optional(
      t.Record(t.String(), StringEmpty256Schema, {
        minProperties: 0,
        maxProperties: 50,
        description: 'The tags of the managed endpoint. ',
      }),
    ),
  }),
  ListVirtualClustersQuery: t.Object({
    containerProviderId: t.Optional(
      t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 1024 }),
    ),
    containerProviderType: t.Optional(t.Literal('EKS')),
    createdAfter: t.Optional(t.Date()),
    createdBefore: t.Optional(t.Date()),
    states: t.Optional(
      t.Array(
        t.UnionEnum(['RUNNING', 'TERMINATING', 'TERMINATED', 'ARRESTED'], { default: undefined }),
        { maxItems: 10 },
      ),
    ),
    maxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    nextToken: t.Optional(t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 1024 })),
  }),
  ListVirtualClustersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVirtualClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateVirtualClusterBody: t.Object({
    name: t.String({
      pattern: '[\\.\\-_/#A-Za-z0-9]+',
      minLength: 1,
      maxLength: 64,
      description: 'The specified name of the virtual cluster.',
    }),
    containerProvider: t.Object(
      {
        type: t.Optional(t.Intersect([ContainerProviderTypeSchema, t.Unknown()])),
        id: t.Optional(t.Intersect([ClusterIdSchema, t.Unknown()])),
        info: t.Optional(t.Intersect([ContainerInfoSchema, t.Unknown()])),
      },
      { description: 'The information about the container provider.' },
    ),
    clientToken: t.String({
      pattern: '.*\\S.*',
      minLength: 1,
      maxLength: 64,
      description: 'The client token of the virtual cluster.',
    }),
    tags: t.Optional(
      t.Record(t.String(), StringEmpty256Schema, {
        minProperties: 0,
        maxProperties: 50,
        description: 'The tags assigned to the virtual cluster.',
      }),
    ),
  }),
  DescribeManagedEndpointParams: t.Object({
    endpointId: t.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
    virtualClusterId: t.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
  }),
  DescribeManagedEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteManagedEndpointParams: t.Object({
    endpointId: t.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
    virtualClusterId: t.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
  }),
  DeleteManagedEndpointHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeVirtualClusterParams: t.Object({
    virtualClusterId: t.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
  }),
  DescribeVirtualClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteVirtualClusterParams: t.Object({
    virtualClusterId: t.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
  }),
  DeleteVirtualClusterHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListJobRunsParams: t.Object({
    virtualClusterId: t.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
  }),
  ListJobRunsQuery: t.Object({
    createdBefore: t.Optional(t.Date()),
    createdAfter: t.Optional(t.Date()),
    name: t.Optional(t.String({ pattern: '[\\.\\-_/#A-Za-z0-9]+', minLength: 1, maxLength: 64 })),
    states: t.Optional(
      t.Array(
        t.UnionEnum(
          ['PENDING', 'SUBMITTED', 'RUNNING', 'FAILED', 'CANCELLED', 'CANCEL_PENDING', 'COMPLETED'],
          { default: undefined },
        ),
        { maxItems: 10 },
      ),
    ),
    maxResults: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    nextToken: t.Optional(t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 1024 })),
  }),
  ListJobRunsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartJobRunParams: t.Object({
    virtualClusterId: t.String({ pattern: '[0-9a-z]+', minLength: 1, maxLength: 64 }),
  }),
  StartJobRunHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  StartJobRunBody: t.Object({
    name: t.Optional(
      t.String({
        pattern: '[\\.\\-_/#A-Za-z0-9]+',
        minLength: 1,
        maxLength: 64,
        description: 'The name of the job run.',
      }),
    ),
    clientToken: t.String({
      pattern: '.*\\S.*',
      minLength: 1,
      maxLength: 64,
      description: 'The client idempotency token of the job run request. ',
    }),
    executionRoleArn: t.Optional(
      t.String({
        pattern:
          '^arn:(aws[a-zA-Z0-9-]*):iam::(\\d{12})?:(role((\\u002F)|(\\u002F[\\u0021-\\u007F]+\\u002F))[\\w+=,.@-]+)$',
        minLength: 20,
        maxLength: 2048,
        description: 'The execution role ARN for the job run.',
      }),
    ),
    releaseLabel: t.Optional(
      t.String({
        pattern: '[\\.\\-_/A-Za-z0-9]+',
        minLength: 1,
        maxLength: 64,
        description: 'The Amazon EMR release version to use for the job run.',
      }),
    ),
    jobDriver: t.Optional(
      t.Object(
        {
          sparkSubmitJobDriver: t.Optional(t.Intersect([SparkSubmitJobDriverSchema, t.Unknown()])),
          sparkSqlJobDriver: t.Optional(t.Intersect([SparkSqlJobDriverSchema, t.Unknown()])),
        },
        {
          description:
            'Specify the driver that the job runs on. Exactly one of the two available job drivers is required, either sparkSqlJobDriver or sparkSubmitJobDriver.',
        },
      ),
    ),
    configurationOverrides: t.Optional(
      t.Object(
        {
          applicationConfiguration: t.Optional(t.Intersect([ConfigurationListSchema, t.Unknown()])),
          monitoringConfiguration: t.Optional(
            t.Intersect([MonitoringConfigurationSchema, t.Unknown()]),
          ),
        },
        {
          description:
            'A configuration specification to be used to override existing configurations.',
        },
      ),
    ),
    tags: t.Optional(
      t.Record(t.String(), StringEmpty256Schema, {
        minProperties: 0,
        maxProperties: 50,
        description: 'The tags assigned to job runs.',
      }),
    ),
    jobTemplateId: t.Optional(
      t.String({
        pattern: '[0-9a-z]+',
        minLength: 1,
        maxLength: 64,
        description: 'The job template ID to be used to start the job run.',
      }),
    ),
    jobTemplateParameters: t.Optional(
      t.Record(t.String(), String1024Schema, {
        maxProperties: 20,
        description: 'The values of job template parameters to start a job run.',
      }),
    ),
    retryPolicyConfiguration: t.Optional(
      t.Object(
        { maxAttempts: t.Optional(t.Intersect([JavaIntegerSchema, t.Unknown()])) },
        { description: 'The configuration of the retry policy that the job runs on.' },
      ),
    ),
  }),
} as const

export type VirtualclustersModel = {
  [k in keyof typeof VirtualclustersModel]: UnwrapSchema<(typeof VirtualclustersModel)[k]>
}
