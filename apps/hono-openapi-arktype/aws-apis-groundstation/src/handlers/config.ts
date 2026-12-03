import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidParameterExceptionSchema,
  DependencyExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ConfigIdResponseSchema,
  AntennaDownlinkConfigSchema,
  AntennaDownlinkDemodDecodeConfigSchema,
  AntennaUplinkConfigSchema,
  DataflowEndpointConfigSchema,
  S3RecordingConfigSchema,
  TrackingConfigSchema,
  UplinkEchoConfigSchema,
  StringSchema,
  ResourceLimitExceededExceptionSchema,
  GetConfigResponseSchema,
  ListConfigsResponseSchema,
} from '../components'

export const configHandler = new Hono()
  .get(
    '/config',
    describeRoute({
      operationId: 'ListConfigs',
      description: 'Returns a list of <code>Config</code> objects.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListConfigsResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'DependencyException',
          content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'CreateConfig',
      description:
        '<p>Creates a <code>Config</code> with the specified <code>configData</code> parameters.</p> <p>Only one type of <code>configData</code> can be specified.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ConfigIdResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'DependencyException',
          content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
        },
        '482': {
          description: 'ResourceLimitExceededException',
          content: {
            'application/json': { schema: resolver(ResourceLimitExceededExceptionSchema) },
          },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'GetConfig',
      description:
        '<p>Returns <code>Config</code> information.</p> <p>Only one <code>Config</code> response can be returned.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(GetConfigResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'DependencyException',
          content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'UpdateConfig',
      description:
        '<p>Updates the <code>Config</code> used when scheduling contacts.</p> <p>Updating a <code>Config</code> will not update the execution parameters for existing future contacts scheduled with this <code>Config</code>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ConfigIdResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'DependencyException',
          content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
    validator(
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
    describeRoute({
      operationId: 'DeleteConfig',
      description: 'Deletes a <code>Config</code>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ConfigIdResponseSchema) } },
        },
        '480': {
          description: 'InvalidParameterException',
          content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
        },
        '481': {
          description: 'DependencyException',
          content: { 'application/json': { schema: resolver(DependencyExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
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
    validator(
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
