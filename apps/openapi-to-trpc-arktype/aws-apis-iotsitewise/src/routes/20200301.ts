import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateGatewayResponseSchema,
  DescribeGatewayCapabilityConfigurationResponseSchema,
  DescribeGatewayResponseSchema,
  GreengrassSchema,
  GreengrassV2Schema,
  ListGatewaysResponseSchema,
  TagValueSchema,
  UpdateGatewayCapabilityConfigurationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const _20200301Router = t.router({
  get20200301Gateways: t.procedure
    .input(
      type({
        'nextToken?': type('string')
          .and(/[A-Za-z0-9+\/=]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
        'maxResults?': 'number.integer >= 1 & number.integer <= 250',
      }),
    )
    .output(ListGatewaysResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200301Gateways: t.procedure
    .input(
      type({
        gatewayName: type('string')
          .and(/[^\u0000-\u001F\u007F]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('A unique, friendly name for the gateway.'),
        gatewayPlatform: type({
          'greengrass?': type(GreengrassSchema).and(
            type('unknown').describe('A gateway that runs on IoT Greengrass.'),
          ),
          'greengrassV2?': type(GreengrassV2Schema).and(
            type('unknown').describe('A gateway that runs on IoT Greengrass V2.'),
          ),
        }).describe("Contains a gateway's platform information."),
        'tags?': type({ '[string]': TagValueSchema }).describe(
          'A list of key-value pairs that contain metadata for the gateway. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
        ),
      }),
    )
    .output(CreateGatewayResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200301GatewaysGatewayId: t.procedure
    .input(
      type({
        gatewayId: type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    )
    .output(DescribeGatewayResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  put20200301GatewaysGatewayId: t.procedure
    .input(
      type({
        gatewayId: type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        gatewayName: type('string')
          .and(/[^\u0000-\u001F\u007F]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('A unique, friendly name for the gateway.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  delete20200301GatewaysGatewayId: t.procedure
    .input(
      type({
        gatewayId: type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  get20200301GatewaysGatewayIdCapabilityCapabilityNamespace: t.procedure
    .input(
      type({
        gatewayId: type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        capabilityNamespace: type('string')
          .and(/^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters')),
      }),
    )
    .output(DescribeGatewayCapabilityConfigurationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  post20200301GatewaysGatewayIdCapability: t.procedure
    .input(
      type({
        gatewayId: type('string')
          .and(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters')),
        capabilityNamespace: type('string')
          .and(/^[a-zA-Z]+:[a-zA-Z]+:[0-9]+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
          .describe(
            'The namespace of the gateway capability configuration to be updated. For example, if you configure OPC-UA sources from the IoT SiteWise console, your OPC-UA capability configuration has the namespace <code>iotsitewise:opcuacollector:version</code>, where <code>version</code> is a number such as <code>1</code>.',
          ),
        capabilityConfiguration: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow(
            (data, ctx) =>
              [...data].length <= 104857600 || ctx.mustBe('at most 104857600 characters'),
          )
          .describe(
            'The JSON document that defines the configuration for the gateway capability. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/configure-sources.html#configure-source-cli">Configuring data sources (CLI)</a> in the <i>IoT SiteWise User Guide</i>.',
          ),
      }),
    )
    .output(UpdateGatewayCapabilityConfigurationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
