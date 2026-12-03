import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AwsFiltersSchema,
  AwsRegionSchema,
  AwsRegionsSchema,
  ConsulSchema,
  ConsulsSchema,
} from '../components'

const t = initTRPC.create()

export const serviceDiscoveryRouter = t.router({
  getServiceDiscoveryAws: t.procedure.output(AwsRegionsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServiceDiscoveryAws: t.procedure
    .input(AwsRegionSchema)
    .output(AwsRegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceDiscoveryAwsId: t.procedure
    .input(type({ id: 'string' }))
    .output(AwsRegionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServiceDiscoveryAwsId: t.procedure
    .input(
      type({
        id: 'string',
        'access_key_id?': type('string').describe('AWS Access Key ID.'),
        'allowlist?': type(AwsFiltersSchema)
          .array()
          .describe('Specify the AWS filters used to filter the EC2 instances to add'),
        'denylist?': type(AwsFiltersSchema)
          .array()
          .describe('Specify the AWS filters used to filter the EC2 instances to ignore'),
        'description?': 'string',
        enabled: 'boolean',
        ipv4_address: type("'private' | 'public'").describe(
          'Select which IPv4 address the Service Discovery has to use for the backend server entry',
        ),
        name: 'string',
        region: 'string',
        retry_timeout: type('number.integer >= 1').describe(
          'Duration in seconds in-between data pulling requests to the AWS region',
        ),
        'secret_access_key?': type('string').describe('AWS Secret Access Key.'),
        'server_slots_base?': 'number.integer',
        'server_slots_growth_increment?': 'number.integer',
        'server_slots_growth_type?': "'linear' | 'exponential'",
      }),
    )
    .output(AwsRegionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServiceDiscoveryAwsId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getServiceDiscoveryConsul: t.procedure.output(ConsulsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postServiceDiscoveryConsul: t.procedure
    .input(ConsulSchema)
    .output(ConsulSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getServiceDiscoveryConsulId: t.procedure
    .input(type({ id: 'string' }))
    .output(ConsulSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putServiceDiscoveryConsulId: t.procedure
    .input(
      type({
        id: 'string',
        address: type('string').and(/^[^\s]+$/),
        'defaults?': type('string').describe(
          'Name of the defaults section to be used in backends created by this service',
        ),
        'description?': 'string',
        enabled: 'boolean',
        'health_check_policy?': type("'none' | 'any' | 'all' | 'min'").describe(
          "Defines the health check conditions required for each node to be considered valid for the service.\n  none: all nodes are considered valid\n  any: a node is considered valid if any one health check is 'passing'\n  all: a node is considered valid if all health checks are 'passing'\n  min: a node is considered valid if the number of 'passing' checks is greater or equal to the 'health_check_policy_min' value.\n    If the node has less health checks configured then 'health_check_policy_min' it is considered invalid.",
        ),
        'health_check_policy_min?': 'number.integer',
        'mode?': "'http' | 'https'",
        'name?': 'string',
        'namespace?': 'string',
        port: 'number.integer >= 1 & number.integer <= 65535',
        retry_timeout: type('number.integer >= 1').describe(
          'Duration in seconds in-between data pulling requests to the consul server',
        ),
        'server_slots_base?': 'number.integer',
        'server_slots_growth_increment?': 'number.integer',
        'server_slots_growth_type?': "'linear' | 'exponential'",
        'service_allowlist?': type(type('string').and(/^[^\s]+$/)).array(),
        'service_denylist?': type(type('string').and(/^[^\s]+$/)).array(),
        'service_name_regexp?': type('string').describe(
          'Regular expression used to filter services by name.',
        ),
        'token?': type('string').and(/^[^\s]+$/),
      }),
    )
    .output(ConsulSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteServiceDiscoveryConsulId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
