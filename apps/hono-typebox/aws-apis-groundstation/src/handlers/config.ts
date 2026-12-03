import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({ pattern: '^[A-Za-z0-9-/+_.=]+$', minLength: 3, maxLength: 1000 }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/config',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        configData: Type.Object(
          {
            antennaDownlinkConfig: Type.Optional(
              Type.Intersect([
                AntennaDownlinkConfigSchema,
                Type.Any({
                  description:
                    'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
                }),
              ]),
            ),
            antennaDownlinkDemodDecodeConfig: Type.Optional(
              Type.Intersect([
                AntennaDownlinkDemodDecodeConfigSchema,
                Type.Any({
                  description:
                    'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
                }),
              ]),
            ),
            antennaUplinkConfig: Type.Optional(
              Type.Intersect([
                AntennaUplinkConfigSchema,
                Type.Any({
                  description:
                    'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
                }),
              ]),
            ),
            dataflowEndpointConfig: Type.Optional(
              Type.Intersect([
                DataflowEndpointConfigSchema,
                Type.Any({
                  description: 'Information about the dataflow endpoint <code>Config</code>.',
                }),
              ]),
            ),
            s3RecordingConfig: Type.Optional(
              Type.Intersect([
                S3RecordingConfigSchema,
                Type.Any({ description: 'Information about an S3 recording <code>Config</code>.' }),
              ]),
            ),
            trackingConfig: Type.Optional(
              Type.Intersect([
                TrackingConfigSchema,
                Type.Any({
                  description:
                    'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
                }),
              ]),
            ),
            uplinkEchoConfig: Type.Optional(
              Type.Intersect([
                UplinkEchoConfigSchema,
                Type.Any({
                  description:
                    '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
                }),
              ]),
            ),
          },
          {
            description:
              '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
          },
        ),
        name: Type.String({
          pattern: '^[ a-zA-Z0-9_:-]{1,256}$',
          minLength: 1,
          maxLength: 256,
          description: 'Name of a <code>Config</code>.',
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description: 'Tags assigned to a <code>Config</code>.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/config/:configType/:configId',
    tbValidator(
      'param',
      Type.Object({
        configId: Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 1,
          maxLength: 128,
        }),
        configType: Type.Union([
          Type.Literal('antenna-downlink'),
          Type.Literal('antenna-downlink-demod-decode'),
          Type.Literal('antenna-uplink'),
          Type.Literal('dataflow-endpoint'),
          Type.Literal('tracking'),
          Type.Literal('uplink-echo'),
          Type.Literal('s3-recording'),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/config/:configType/:configId',
    tbValidator(
      'param',
      Type.Object({
        configId: Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 1,
          maxLength: 128,
        }),
        configType: Type.Union([
          Type.Literal('antenna-downlink'),
          Type.Literal('antenna-downlink-demod-decode'),
          Type.Literal('antenna-uplink'),
          Type.Literal('dataflow-endpoint'),
          Type.Literal('tracking'),
          Type.Literal('uplink-echo'),
          Type.Literal('s3-recording'),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        configData: Type.Object(
          {
            antennaDownlinkConfig: Type.Optional(
              Type.Intersect([
                AntennaDownlinkConfigSchema,
                Type.Any({
                  description:
                    'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
                }),
              ]),
            ),
            antennaDownlinkDemodDecodeConfig: Type.Optional(
              Type.Intersect([
                AntennaDownlinkDemodDecodeConfigSchema,
                Type.Any({
                  description:
                    'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
                }),
              ]),
            ),
            antennaUplinkConfig: Type.Optional(
              Type.Intersect([
                AntennaUplinkConfigSchema,
                Type.Any({
                  description:
                    'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
                }),
              ]),
            ),
            dataflowEndpointConfig: Type.Optional(
              Type.Intersect([
                DataflowEndpointConfigSchema,
                Type.Any({
                  description: 'Information about the dataflow endpoint <code>Config</code>.',
                }),
              ]),
            ),
            s3RecordingConfig: Type.Optional(
              Type.Intersect([
                S3RecordingConfigSchema,
                Type.Any({ description: 'Information about an S3 recording <code>Config</code>.' }),
              ]),
            ),
            trackingConfig: Type.Optional(
              Type.Intersect([
                TrackingConfigSchema,
                Type.Any({
                  description:
                    'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
                }),
              ]),
            ),
            uplinkEchoConfig: Type.Optional(
              Type.Intersect([
                UplinkEchoConfigSchema,
                Type.Any({
                  description:
                    '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
                }),
              ]),
            ),
          },
          {
            description:
              '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
          },
        ),
        name: Type.String({
          pattern: '^[ a-zA-Z0-9_:-]{1,256}$',
          minLength: 1,
          maxLength: 256,
          description: 'Name of a <code>Config</code>.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/config/:configType/:configId',
    tbValidator(
      'param',
      Type.Object({
        configId: Type.String({
          pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
          minLength: 1,
          maxLength: 128,
        }),
        configType: Type.Union([
          Type.Literal('antenna-downlink'),
          Type.Literal('antenna-downlink-demod-decode'),
          Type.Literal('antenna-uplink'),
          Type.Literal('dataflow-endpoint'),
          Type.Literal('tracking'),
          Type.Literal('uplink-echo'),
          Type.Literal('s3-recording'),
        ]),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
