import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
            v.maxValue(100),
          ),
          nextToken: v.pipe(
            v.string(),
            v.regex(/^[A-Za-z0-9-\/+_.=]+$/),
            v.minCodePoints(3),
            v.maxCodePoints(1000),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        configData: v.pipe(
          v.partial(
            v.object({
              antennaDownlinkConfig: v.intersect([
                AntennaDownlinkConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
                  ),
                ),
              ]),
              antennaDownlinkDemodDecodeConfig: v.intersect([
                AntennaDownlinkDemodDecodeConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
                  ),
                ),
              ]),
              antennaUplinkConfig: v.intersect([
                AntennaUplinkConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
                  ),
                ),
              ]),
              dataflowEndpointConfig: v.intersect([
                DataflowEndpointConfigSchema,
                v.pipe(
                  v.any(),
                  v.description('Information about the dataflow endpoint <code>Config</code>.'),
                ),
              ]),
              s3RecordingConfig: v.intersect([
                S3RecordingConfigSchema,
                v.pipe(
                  v.any(),
                  v.description('Information about an S3 recording <code>Config</code>.'),
                ),
              ]),
              trackingConfig: v.intersect([
                TrackingConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
                  ),
                ),
              ]),
              uplinkEchoConfig: v.intersect([
                UplinkEchoConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
          ),
        ),
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[ a-zA-Z0-9_:-]{1,256}$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('Name of a <code>Config</code>.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description('Tags assigned to a <code>Config</code>.'),
          ),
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
      v.object({
        configId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        configType: v.picklist([
          'antenna-downlink',
          'antenna-downlink-demod-decode',
          'antenna-uplink',
          'dataflow-endpoint',
          'tracking',
          'uplink-echo',
          's3-recording',
        ]),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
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
      v.object({
        configId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        configType: v.picklist([
          'antenna-downlink',
          'antenna-downlink-demod-decode',
          'antenna-uplink',
          'dataflow-endpoint',
          'tracking',
          'uplink-echo',
          's3-recording',
        ]),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    validator(
      'json',
      v.object({
        configData: v.pipe(
          v.partial(
            v.object({
              antennaDownlinkConfig: v.intersect([
                AntennaDownlinkConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
                  ),
                ),
              ]),
              antennaDownlinkDemodDecodeConfig: v.intersect([
                AntennaDownlinkDemodDecodeConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
                  ),
                ),
              ]),
              antennaUplinkConfig: v.intersect([
                AntennaUplinkConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
                  ),
                ),
              ]),
              dataflowEndpointConfig: v.intersect([
                DataflowEndpointConfigSchema,
                v.pipe(
                  v.any(),
                  v.description('Information about the dataflow endpoint <code>Config</code>.'),
                ),
              ]),
              s3RecordingConfig: v.intersect([
                S3RecordingConfigSchema,
                v.pipe(
                  v.any(),
                  v.description('Information about an S3 recording <code>Config</code>.'),
                ),
              ]),
              trackingConfig: v.intersect([
                TrackingConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
                  ),
                ),
              ]),
              uplinkEchoConfig: v.intersect([
                UplinkEchoConfigSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
                  ),
                ),
              ]),
            }),
          ),
          v.description(
            '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
          ),
        ),
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[ a-zA-Z0-9_:-]{1,256}$/),
            v.minCodePoints(1),
            v.maxCodePoints(256),
          ),
          v.description('Name of a <code>Config</code>.'),
        ),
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
      v.object({
        configId: v.pipe(
          v.string(),
          v.regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/),
          v.minCodePoints(1),
          v.maxCodePoints(128),
        ),
        configType: v.picklist([
          'antenna-downlink',
          'antenna-downlink-demod-decode',
          'antenna-uplink',
          'dataflow-endpoint',
          'tracking',
          'uplink-echo',
          's3-recording',
        ]),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
