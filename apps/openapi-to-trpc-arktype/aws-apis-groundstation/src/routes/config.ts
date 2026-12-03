import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AntennaDownlinkConfigSchema,
  AntennaDownlinkDemodDecodeConfigSchema,
  AntennaUplinkConfigSchema,
  ConfigIdResponseSchema,
  DataflowEndpointConfigSchema,
  GetConfigResponseSchema,
  ListConfigsResponseSchema,
  S3RecordingConfigSchema,
  StringSchema,
  TrackingConfigSchema,
  UplinkEchoConfigSchema,
} from '../components'

const t = initTRPC.create()

export const configRouter = t.router({
  getConfig: t.procedure
    .input(
      type({
        'maxResults?': 'number.integer >= 0 & number.integer <= 100',
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9-\/+_.=]+$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    )
    .output(ListConfigsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postConfig: t.procedure
    .input(
      type({
        configData: type({
          'antennaDownlinkConfig?': type(AntennaDownlinkConfigSchema).and(
            type('unknown').describe(
              'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
            ),
          ),
          'antennaDownlinkDemodDecodeConfig?': type(AntennaDownlinkDemodDecodeConfigSchema).and(
            type('unknown').describe(
              'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
            ),
          ),
          'antennaUplinkConfig?': type(AntennaUplinkConfigSchema).and(
            type('unknown').describe(
              'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
            ),
          ),
          'dataflowEndpointConfig?': type(DataflowEndpointConfigSchema).and(
            type('unknown').describe(
              'Information about the dataflow endpoint <code>Config</code>.',
            ),
          ),
          's3RecordingConfig?': type(S3RecordingConfigSchema).and(
            type('unknown').describe('Information about an S3 recording <code>Config</code>.'),
          ),
          'trackingConfig?': type(TrackingConfigSchema).and(
            type('unknown').describe(
              'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
            ),
          ),
          'uplinkEchoConfig?': type(UplinkEchoConfigSchema).and(
            type('unknown').describe(
              '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
            ),
          ),
        }).describe(
          '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
        ),
        name: type('string')
          .and(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Name of a <code>Config</code>.'),
        'tags?': type({ '[string]': StringSchema }).describe(
          'Tags assigned to a <code>Config</code>.',
        ),
      }),
    )
    .output(ConfigIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getConfigConfigTypeConfigId: t.procedure
    .input(
      type({
        configId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        configType:
          "'antenna-downlink' | 'antenna-downlink-demod-decode' | 'antenna-uplink' | 'dataflow-endpoint' | 'tracking' | 'uplink-echo' | 's3-recording'",
      }),
    )
    .output(GetConfigResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putConfigConfigTypeConfigId: t.procedure
    .input(
      type({
        configId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        configType:
          "'antenna-downlink' | 'antenna-downlink-demod-decode' | 'antenna-uplink' | 'dataflow-endpoint' | 'tracking' | 'uplink-echo' | 's3-recording'",
        configData: type({
          'antennaDownlinkConfig?': type(AntennaDownlinkConfigSchema).and(
            type('unknown').describe(
              'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
            ),
          ),
          'antennaDownlinkDemodDecodeConfig?': type(AntennaDownlinkDemodDecodeConfigSchema).and(
            type('unknown').describe(
              'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
            ),
          ),
          'antennaUplinkConfig?': type(AntennaUplinkConfigSchema).and(
            type('unknown').describe(
              'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
            ),
          ),
          'dataflowEndpointConfig?': type(DataflowEndpointConfigSchema).and(
            type('unknown').describe(
              'Information about the dataflow endpoint <code>Config</code>.',
            ),
          ),
          's3RecordingConfig?': type(S3RecordingConfigSchema).and(
            type('unknown').describe('Information about an S3 recording <code>Config</code>.'),
          ),
          'trackingConfig?': type(TrackingConfigSchema).and(
            type('unknown').describe(
              'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
            ),
          ),
          'uplinkEchoConfig?': type(UplinkEchoConfigSchema).and(
            type('unknown').describe(
              '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
            ),
          ),
        }).describe(
          '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
        ),
        name: type('string')
          .and(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe('Name of a <code>Config</code>.'),
      }),
    )
    .output(ConfigIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteConfigConfigTypeConfigId: t.procedure
    .input(
      type({
        configId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        configType:
          "'antenna-downlink' | 'antenna-downlink-demod-decode' | 'antenna-uplink' | 'dataflow-endpoint' | 'tracking' | 'uplink-echo' | 's3-recording'",
      }),
    )
    .output(ConfigIdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
