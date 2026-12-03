import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateNetworkAnalyzerConfigurationResponseSchema,
  DeleteNetworkAnalyzerConfigurationResponseSchema,
  GetNetworkAnalyzerConfigurationResponseSchema,
  ListNetworkAnalyzerConfigurationsResponseSchema,
  LogLevelSchema,
  TagSchema,
  UpdateNetworkAnalyzerConfigurationResponseSchema,
  WirelessDeviceFrameInfoSchema,
  WirelessDeviceIdSchema,
  WirelessGatewayIdSchema,
} from '../components'

const t = initTRPC.create()

export const networkAnalyzerConfigurationsRouter = t.router({
  getNetworkAnalyzerConfigurations: t.procedure
    .input(
      type({
        'maxResults?': type('number.integer >= 0 & number.integer <= 250').describe(
          'The maximum number of results to return in this operation.',
        ),
        'nextToken?': type('string').narrow(
          (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
        ),
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListNetworkAnalyzerConfigurationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNetworkAnalyzerConfigurations: t.procedure
    .input(
      type({
        Name: type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Name of the network analyzer configuration.'),
        'TraceContent?': type({
          'WirelessDeviceFrameInfo?': WirelessDeviceFrameInfoSchema,
          'LogLevel?': LogLevelSchema,
        }).describe('Trace content for your wireless gateway and wireless device resources.'),
        'WirelessDevices?': type(type(WirelessDeviceIdSchema).array())
          .and(type('0 <= unknown[] <= 250'))
          .describe(
            'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
          ),
        'WirelessGateways?': type(WirelessGatewayIdSchema)
          .array()
          .describe(
            'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
          ),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The description of the new resource.'),
        'Tags?': type(type(TagSchema).array())
          .and(type('0 <= unknown[] <= 200'))
          .describe(
            'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          ),
        'ClientRequestToken?': type('string')
          .and(/^[a-zA-Z0-9-_]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe(
            'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          ),
      }),
    )
    .output(CreateNetworkAnalyzerConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNetworkAnalyzerConfigurationsConfigurationName: t.procedure
    .input(
      type({
        ConfigurationName: type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Name of the network analyzer configuration.'),
      }),
    )
    .output(GetNetworkAnalyzerConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteNetworkAnalyzerConfigurationsConfigurationName: t.procedure
    .input(
      type({
        ConfigurationName: type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Name of the network analyzer configuration.'),
      }),
    )
    .output(DeleteNetworkAnalyzerConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchNetworkAnalyzerConfigurationsConfigurationName: t.procedure
    .input(
      type({
        ConfigurationName: type('string')
          .and(/[a-zA-Z0-9-_]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('Name of the network analyzer configuration.'),
        'TraceContent?': type({
          'WirelessDeviceFrameInfo?': WirelessDeviceFrameInfoSchema,
          'LogLevel?': LogLevelSchema,
        }).describe('Trace content for your wireless gateway and wireless device resources.'),
        'WirelessDevicesToAdd?': type(type(WirelessDeviceIdSchema).array())
          .and(type('0 <= unknown[] <= 250'))
          .describe(
            'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
          ),
        'WirelessDevicesToRemove?': type(type(WirelessDeviceIdSchema).array())
          .and(type('0 <= unknown[] <= 250'))
          .describe(
            'Wireless device resources to remove from the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resources to remove in the input array.',
          ),
        'WirelessGatewaysToAdd?': type(WirelessGatewayIdSchema)
          .array()
          .describe(
            'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
          ),
        'WirelessGatewaysToRemove?': type(WirelessGatewayIdSchema)
          .array()
          .describe(
            'Wireless gateway resources to remove from the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resources to remove in the input array.',
          ),
        'Description?': type('string')
          .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
          .describe('The description of the new resource.'),
      }),
    )
    .output(UpdateNetworkAnalyzerConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
