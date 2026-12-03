import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CancelJobRunResponseSchema,
  ClusterIdSchema,
  ConfigurationListSchema,
  ContainerInfoSchema,
  ContainerProviderTypeSchema,
  CreateManagedEndpointResponseSchema,
  CreateVirtualClusterResponseSchema,
  DeleteManagedEndpointResponseSchema,
  DeleteVirtualClusterResponseSchema,
  DescribeJobRunResponseSchema,
  DescribeManagedEndpointResponseSchema,
  DescribeVirtualClusterResponseSchema,
  EndpointStateSchema,
  EndpointTypeSchema,
  JavaIntegerSchema,
  JobRunStateSchema,
  ListJobRunsResponseSchema,
  ListManagedEndpointsResponseSchema,
  ListVirtualClustersResponseSchema,
  MonitoringConfigurationSchema,
  SparkSqlJobDriverSchema,
  SparkSubmitJobDriverSchema,
  StartJobRunResponseSchema,
  String1024Schema,
  StringEmpty256Schema,
  VirtualClusterStateSchema,
} from '../components'

const t = initTRPC.create()

export const virtualclustersRouter = t.router({
  getVirtualclustersVirtualClusterIdJobrunsJobRunId: t.procedure
    .input(
      type({
        jobRunId: type('string')
          .and(/[0-9a-z]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        virtualClusterId: type('string')
          .and(/[0-9a-z]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DescribeJobRunResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualclustersVirtualClusterIdJobrunsJobRunId: t.procedure
    .input(
      type({
        jobRunId: type('string')
          .and(/[0-9a-z]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        virtualClusterId: type('string')
          .and(/[0-9a-z]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(CancelJobRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualclustersVirtualClusterIdEndpoints: t.procedure
    .input(
      type({
        virtualClusterId: type('string')
          .and(/[0-9a-z]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'types?': type(type(EndpointTypeSchema).array()).and(type('unknown[] <= 10')),
        'states?': type(type(EndpointStateSchema).array()).and(type('unknown[] <= 10')),
        'maxResults?': 'number.integer',
        'nextToken?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      }),
    )
    .output(ListManagedEndpointsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVirtualclustersVirtualClusterIdEndpoints: t.procedure
    .input(
      type({
        virtualClusterId: type('string')
          .and(/[0-9a-z]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        name: type('string')
          .and(/[\.\-_\/#A-Za-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the managed endpoint.'),
        type: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The type of the managed endpoint.'),
        releaseLabel: type('string')
          .and(/[\.\-_\/A-Za-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The Amazon EMR release version.'),
        executionRoleArn: type('string')
          .and(
            /^arn:(aws[a-zA-Z0-9-]*):iam::(\d{12})?:(role((\u002F)|(\u002F[\u0021-\u007F]+\u002F))[\w+=,.@-]+)$/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The ARN of the execution role.'),
        'certificateArn?': type('string')
          .and(/^arn:(aws[a-zA-Z0-9-]*):acm:.+:(\d{12}):certificate\/.+$/)
          .narrow((data, ctx) => [...data].length >= 44 || ctx.mustBe('at least 44 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe(
            'The certificate ARN provided by users for the managed endpoint. This field is under deprecation and will be removed in future releases.',
          ),
        'configurationOverrides?': type({
          'applicationConfiguration?': type(ConfigurationListSchema).and(
            type('unknown').describe(
              'The configurations for the application running by the job run. ',
            ),
          ),
          'monitoringConfiguration?': type(MonitoringConfigurationSchema).and(
            type('unknown').describe('The configurations for monitoring.'),
          ),
        }).describe(
          'A configuration specification to be used to override existing configurations.',
        ),
        clientToken: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The client idempotency token for this create call.'),
        'tags?': type({ '[string]': StringEmpty256Schema }).describe(
          'The tags of the managed endpoint. ',
        ),
      }),
    )
    .output(CreateManagedEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualclusters: t.procedure
    .input(
      type({
        'containerProviderId?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
        'containerProviderType?': "'EKS'",
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'states?': type(type(VirtualClusterStateSchema).array()).and(type('unknown[] <= 10')),
        'maxResults?': 'number.integer',
        'nextToken?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      }),
    )
    .output(ListVirtualClustersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVirtualclusters: t.procedure
    .input(
      type({
        name: type('string')
          .and(/[\.\-_\/#A-Za-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The specified name of the virtual cluster.'),
        containerProvider: type({
          'type?': type(ContainerProviderTypeSchema).and(
            type('unknown').describe(
              'The type of the container provider. Amazon EKS is the only supported type as of now.',
            ),
          ),
          'id?': type(ClusterIdSchema).and(
            type('unknown').describe('The ID of the container cluster.'),
          ),
          'info?': type(ContainerInfoSchema).and(
            type('unknown').describe('The information about the container cluster.'),
          ),
        }).describe('The information about the container provider.'),
        clientToken: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The client token of the virtual cluster.'),
        'tags?': type({ '[string]': StringEmpty256Schema }).describe(
          'The tags assigned to the virtual cluster.',
        ),
      }),
    )
    .output(CreateVirtualClusterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualclustersVirtualClusterIdEndpointsEndpointId: t.procedure
    .input(
      type({
        endpointId: type('string')
          .and(/[0-9a-z]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        virtualClusterId: type('string')
          .and(/[0-9a-z]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DescribeManagedEndpointResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualclustersVirtualClusterIdEndpointsEndpointId: t.procedure
    .input(
      type({
        endpointId: type('string')
          .and(/[0-9a-z]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        virtualClusterId: type('string')
          .and(/[0-9a-z]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DeleteManagedEndpointResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualclustersVirtualClusterId: t.procedure
    .input(
      type({
        virtualClusterId: type('string')
          .and(/[0-9a-z]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DescribeVirtualClusterResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVirtualclustersVirtualClusterId: t.procedure
    .input(
      type({
        virtualClusterId: type('string')
          .and(/[0-9a-z]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      }),
    )
    .output(DeleteVirtualClusterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVirtualclustersVirtualClusterIdJobruns: t.procedure
    .input(
      type({
        virtualClusterId: type('string')
          .and(/[0-9a-z]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'createdBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'createdAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'name?': type('string')
          .and(/[\.\-_\/#A-Za-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'states?': type(type(JobRunStateSchema).array()).and(type('unknown[] <= 10')),
        'maxResults?': 'number.integer',
        'nextToken?': type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters')),
      }),
    )
    .output(ListJobRunsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVirtualclustersVirtualClusterIdJobruns: t.procedure
    .input(
      type({
        virtualClusterId: type('string')
          .and(/[0-9a-z]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
        'name?': type('string')
          .and(/[\.\-_\/#A-Za-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the job run.'),
        clientToken: type('string')
          .and(/.*\S.*/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The client idempotency token of the job run request. '),
        'executionRoleArn?': type('string')
          .and(
            /^arn:(aws[a-zA-Z0-9-]*):iam::(\d{12})?:(role((\u002F)|(\u002F[\u0021-\u007F]+\u002F))[\w+=,.@-]+)$/,
          )
          .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The execution role ARN for the job run.'),
        'releaseLabel?': type('string')
          .and(/[\.\-_\/A-Za-z0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The Amazon EMR release version to use for the job run.'),
        'jobDriver?': type({
          'sparkSubmitJobDriver?': type(SparkSubmitJobDriverSchema).and(
            type('unknown').describe('The job driver parameters specified for spark submit.'),
          ),
          'sparkSqlJobDriver?': type(SparkSqlJobDriverSchema).and(
            type('unknown').describe('The job driver for job type.'),
          ),
        }).describe(
          'Specify the driver that the job runs on. Exactly one of the two available job drivers is required, either sparkSqlJobDriver or sparkSubmitJobDriver.',
        ),
        'configurationOverrides?': type({
          'applicationConfiguration?': type(ConfigurationListSchema).and(
            type('unknown').describe(
              'The configurations for the application running by the job run. ',
            ),
          ),
          'monitoringConfiguration?': type(MonitoringConfigurationSchema).and(
            type('unknown').describe('The configurations for monitoring.'),
          ),
        }).describe(
          'A configuration specification to be used to override existing configurations.',
        ),
        'tags?': type({ '[string]': StringEmpty256Schema }).describe(
          'The tags assigned to job runs.',
        ),
        'jobTemplateId?': type('string')
          .and(/[0-9a-z]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The job template ID to be used to start the job run.'),
        'jobTemplateParameters?': type({ '[string]': String1024Schema }).describe(
          'The values of job template parameters to start a job run.',
        ),
        'retryPolicyConfiguration?': type({
          'maxAttempts?': type(JavaIntegerSchema).and(
            type('unknown').describe("The maximum number of attempts on the job's driver."),
          ),
        }).describe('The configuration of the retry policy that the job runs on.'),
      }),
    )
    .output(StartJobRunResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
