import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AntennaDownlinkConfigSchema,
  AntennaDownlinkDemodDecodeConfigSchema,
  AntennaUplinkConfigSchema,
  DataflowEndpointConfigSchema,
  S3RecordingConfigSchema,
  TrackingConfigSchema,
  UplinkEchoConfigSchema,
  StringSchema,
} from '../components'

export const configHandler = new Hono()
  .get(
    '/config',
    sValidator(
      'query',
      type({
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'nextToken?': type('string')
          .and(/^[A-Za-z0-9-\/+_.=]+$/)
          .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
          .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/config',
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/config/:configType/:configId',
    sValidator(
      'param',
      type({
        configId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        configType:
          "'antenna-downlink' | 'antenna-downlink-demod-decode' | 'antenna-uplink' | 'dataflow-endpoint' | 'tracking' | 'uplink-echo' | 's3-recording'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/config/:configType/:configId',
    sValidator(
      'param',
      type({
        configId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        configType:
          "'antenna-downlink' | 'antenna-downlink-demod-decode' | 'antenna-uplink' | 'dataflow-endpoint' | 'tracking' | 'uplink-echo' | 's3-recording'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/config/:configType/:configId',
    sValidator(
      'param',
      type({
        configId: type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
        configType:
          "'antenna-downlink' | 'antenna-downlink-demod-decode' | 'antenna-uplink' | 'dataflow-endpoint' | 'tracking' | 'uplink-echo' | 's3-recording'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
