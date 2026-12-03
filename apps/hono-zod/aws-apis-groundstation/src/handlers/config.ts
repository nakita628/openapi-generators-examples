import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
        nextToken: z
          .string()
          .regex(/^[A-Za-z0-9-\/+_.=]+$/)
          .min(3)
          .max(1000)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/config',
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        configData: z
          .object({
            antennaDownlinkConfig: z
              .intersection(
                AntennaDownlinkConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
                  }),
              )
              .exactOptional(),
            antennaDownlinkDemodDecodeConfig: z
              .intersection(
                AntennaDownlinkDemodDecodeConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
                  }),
              )
              .exactOptional(),
            antennaUplinkConfig: z
              .intersection(
                AntennaUplinkConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
                  }),
              )
              .exactOptional(),
            dataflowEndpointConfig: z
              .intersection(
                DataflowEndpointConfigSchema,
                z
                  .any()
                  .meta({
                    description: 'Information about the dataflow endpoint <code>Config</code>.',
                  }),
              )
              .exactOptional(),
            s3RecordingConfig: z
              .intersection(
                S3RecordingConfigSchema,
                z
                  .any()
                  .meta({ description: 'Information about an S3 recording <code>Config</code>.' }),
              )
              .exactOptional(),
            trackingConfig: z
              .intersection(
                TrackingConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
                  }),
              )
              .exactOptional(),
            uplinkEchoConfig: z
              .intersection(
                UplinkEchoConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
          }),
        name: z
          .string()
          .regex(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .min(1)
          .max(256)
          .meta({ description: 'Name of a <code>Config</code>.' }),
        tags: z
          .record(z.string(), StringSchema)
          .meta({ description: 'Tags assigned to a <code>Config</code>.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/config/:configType/:configId',
    sValidator(
      'param',
      z.object({
        configId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
        configType: z.enum([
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
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/config/:configType/:configId',
    sValidator(
      'param',
      z.object({
        configId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
        configType: z.enum([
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
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        configData: z
          .object({
            antennaDownlinkConfig: z
              .intersection(
                AntennaDownlinkConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Information about how AWS Ground Station should configure an antenna for downlink during a contact.',
                  }),
              )
              .exactOptional(),
            antennaDownlinkDemodDecodeConfig: z
              .intersection(
                AntennaDownlinkDemodDecodeConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Information about how AWS Ground Station should conﬁgure an antenna for downlink demod decode during a contact.',
                  }),
              )
              .exactOptional(),
            antennaUplinkConfig: z
              .intersection(
                AntennaUplinkConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Information about how AWS Ground Station should conﬁgure an antenna for uplink during a contact.',
                  }),
              )
              .exactOptional(),
            dataflowEndpointConfig: z
              .intersection(
                DataflowEndpointConfigSchema,
                z
                  .any()
                  .meta({
                    description: 'Information about the dataflow endpoint <code>Config</code>.',
                  }),
              )
              .exactOptional(),
            s3RecordingConfig: z
              .intersection(
                S3RecordingConfigSchema,
                z
                  .any()
                  .meta({ description: 'Information about an S3 recording <code>Config</code>.' }),
              )
              .exactOptional(),
            trackingConfig: z
              .intersection(
                TrackingConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Object that determines whether tracking should be used during a contact executed with this <code>Config</code> in the mission profile. ',
                  }),
              )
              .exactOptional(),
            uplinkEchoConfig: z
              .intersection(
                UplinkEchoConfigSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>Information about an uplink echo <code>Config</code>.</p> <p>Parameters from the <code>AntennaUplinkConfig</code>, corresponding to the specified <code>AntennaUplinkConfigArn</code>, are used when this <code>UplinkEchoConfig</code> is used in a contact.</p>',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p>Object containing the parameters of a <code>Config</code>.</p> <p>See the subtype definitions for what each type of <code>Config</code> contains.</p>',
          }),
        name: z
          .string()
          .regex(/^[ a-zA-Z0-9_:-]{1,256}$/)
          .min(1)
          .max(256)
          .meta({ description: 'Name of a <code>Config</code>.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/config/:configType/:configId',
    sValidator(
      'param',
      z.object({
        configId: z
          .string()
          .regex(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .min(1)
          .max(128),
        configType: z.enum([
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
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
