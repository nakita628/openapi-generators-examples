import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(250),
          )
          .meta({ description: 'The maximum number of results to return in this operation.' })
          .exactOptional(),
        nextToken: z.string().max(4096).exactOptional(),
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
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
    '/network-analyzer-configurations',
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
        Name: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .min(1)
          .max(1024)
          .meta({ description: 'Name of the network analyzer configuration.' }),
        TraceContent: z
          .object({
            WirelessDeviceFrameInfo: WirelessDeviceFrameInfoSchema.exactOptional(),
            LogLevel: LogLevelSchema.exactOptional(),
          })
          .meta({
            description: 'Trace content for your wireless gateway and wireless device resources.',
          })
          .exactOptional(),
        WirelessDevices: z
          .array(WirelessDeviceIdSchema)
          .min(0)
          .max(250)
          .meta({
            description:
              'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
          })
          .exactOptional(),
        WirelessGateways: z
          .array(WirelessGatewayIdSchema)
          .meta({
            description:
              'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
          })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
        Tags: z
          .array(TagSchema)
          .min(0)
          .max(200)
          .meta({
            description:
              'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
          })
          .exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/^[a-zA-Z0-9-_]+$/)
          .min(1)
          .max(64)
          .meta({
            description:
              'Each resource must have a unique client request token. If you try to create a new resource with the same token as a resource that already exists, an exception occurs. If you omit this value, AWS SDKs will automatically generate a unique client request.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-analyzer-configurations/:ConfigurationName',
    sValidator(
      'param',
      z.object({
        ConfigurationName: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .min(1)
          .max(1024)
          .meta({ description: 'Name of the network analyzer configuration.' }),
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
  .delete(
    '/network-analyzer-configurations/:ConfigurationName',
    sValidator(
      'param',
      z.object({
        ConfigurationName: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .min(1)
          .max(1024)
          .meta({ description: 'Name of the network analyzer configuration.' }),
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
  .patch(
    '/network-analyzer-configurations/:ConfigurationName',
    sValidator(
      'param',
      z.object({
        ConfigurationName: z
          .string()
          .regex(/[a-zA-Z0-9-_]+/)
          .min(1)
          .max(1024)
          .meta({ description: 'Name of the network analyzer configuration.' }),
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
        TraceContent: z
          .object({
            WirelessDeviceFrameInfo: WirelessDeviceFrameInfoSchema.exactOptional(),
            LogLevel: LogLevelSchema.exactOptional(),
          })
          .meta({
            description: 'Trace content for your wireless gateway and wireless device resources.',
          })
          .exactOptional(),
        WirelessDevicesToAdd: z
          .array(WirelessDeviceIdSchema)
          .min(0)
          .max(250)
          .meta({
            description:
              'Wireless device resources to add to the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resource to add in the input array.',
          })
          .exactOptional(),
        WirelessDevicesToRemove: z
          .array(WirelessDeviceIdSchema)
          .min(0)
          .max(250)
          .meta({
            description:
              'Wireless device resources to remove from the network analyzer configuration. Provide the <code>WirelessDeviceId</code> of the resources to remove in the input array.',
          })
          .exactOptional(),
        WirelessGatewaysToAdd: z
          .array(WirelessGatewayIdSchema)
          .meta({
            description:
              'Wireless gateway resources to add to the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resource to add in the input array.',
          })
          .exactOptional(),
        WirelessGatewaysToRemove: z
          .array(WirelessGatewayIdSchema)
          .meta({
            description:
              'Wireless gateway resources to remove from the network analyzer configuration. Provide the <code>WirelessGatewayId</code> of the resources to remove in the input array.',
          })
          .exactOptional(),
        Description: z
          .string()
          .max(2048)
          .meta({ description: 'The description of the new resource.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
