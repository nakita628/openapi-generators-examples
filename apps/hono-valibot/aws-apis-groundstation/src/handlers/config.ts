import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
