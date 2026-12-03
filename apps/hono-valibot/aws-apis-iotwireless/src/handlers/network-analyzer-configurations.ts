import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  TagSchema,
  WirelessDeviceFrameInfoSchema,
  LogLevelSchema,
  WirelessDeviceIdSchema,
  WirelessGatewayIdSchema,
} from '../components'

export const networkAnalyzerConfigurationsHandler = new Hono()
  .get(
    '/network-analyzer-configurations',
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(250),
            ),
            v.description('The maximum number of results to return in this operation.'),
          ),
          nextToken: v.pipe(v.string(), v.maxCodePoints(4096)),
          MaxResults: v.string(),
          NextToken: v.string(),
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
    '/network-analyzer-configurations',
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
        Name: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Name of the network analyzer configuration.'),
        ),
        TraceContent: v.optional(
          v.pipe(
            v.partial(
              v.object({
                WirelessDeviceFrameInfo: WirelessDeviceFrameInfoSchema,
                LogLevel: LogLevelSchema,
              }),
            ),
            v.description('Trace content for your wireless gateway and wireless device resources.'),
          ),
        ),
        WirelessDevices: v.optional(
          v.pipe(
            v.pipe(v.array(WirelessDeviceIdSchema), v.minLength(0), v.maxLength(250)),
            v.description(
              'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
            ),
          ),
        ),
        WirelessGateways: v.optional(
          v.pipe(
            v.array(WirelessGatewayIdSchema),
            v.description(
              'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
            ),
          ),
        ),
        Description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
            ),
          ),
        ),
        ClientRequestToken: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^[a-zA-Z0-9-_]+$/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description(
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-analyzer-configurations/:ConfigurationName',
    sValidator(
      'param',
      v.object({
        ConfigurationName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Name of the network analyzer configuration.'),
        ),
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
  .delete(
    '/network-analyzer-configurations/:ConfigurationName',
    sValidator(
      'param',
      v.object({
        ConfigurationName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Name of the network analyzer configuration.'),
        ),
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
  .patch(
    '/network-analyzer-configurations/:ConfigurationName',
    sValidator(
      'param',
      v.object({
        ConfigurationName: v.pipe(
          v.pipe(v.string(), v.regex(/[a-zA-Z0-9-_]+/), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('Name of the network analyzer configuration.'),
        ),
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
      v.partial(
        v.object({
          TraceContent: v.pipe(
            v.partial(
              v.object({
                WirelessDeviceFrameInfo: WirelessDeviceFrameInfoSchema,
                LogLevel: LogLevelSchema,
              }),
            ),
            v.description('Trace content for your wireless gateway and wireless device resources.'),
          ),
          WirelessDevicesToAdd: v.pipe(
            v.pipe(v.array(WirelessDeviceIdSchema), v.minLength(0), v.maxLength(250)),
            v.description(
              'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
            ),
          ),
          WirelessDevicesToRemove: v.pipe(
            v.pipe(v.array(WirelessDeviceIdSchema), v.minLength(0), v.maxLength(250)),
            v.description(
              'Wireless device resources to remove from the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resources to remove in the input array.',
            ),
          ),
          WirelessGatewaysToAdd: v.pipe(
            v.array(WirelessGatewayIdSchema),
            v.description(
              'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
            ),
          ),
          WirelessGatewaysToRemove: v.pipe(
            v.array(WirelessGatewayIdSchema),
            v.description(
              'Wireless gateway resources to remove from the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resources to remove in the input array.',
            ),
          ),
          Description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(2048)),
            v.description('The description of the new resource.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
