import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { GetVpnConnectionDeviceSampleConfigurationResultSchema } from '../components'

export const actionGetVpnConnectionDeviceSampleConfigurationHandler = new Hono()
  .get(
    '/#Action=GetVpnConnectionDeviceSampleConfiguration',
    describeRoute({
      operationId: 'GET_GetVpnConnectionDeviceSampleConfiguration',
      description:
        'Download an Amazon Web Services-provided sample configuration file to be used with the customer gateway device specified for your Site-to-Site VPN connection.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetVpnConnectionDeviceSampleConfigurationResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        VpnConnectionId: z.string(),
        VpnConnectionDeviceTypeId: z.string(),
        InternetKeyExchangeVersion: z.string().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('GetVpnConnectionDeviceSampleConfiguration'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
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
    '/#Action=GetVpnConnectionDeviceSampleConfiguration',
    describeRoute({
      operationId: 'POST_GetVpnConnectionDeviceSampleConfiguration',
      description:
        'Download an Amazon Web Services-provided sample configuration file to be used with the customer gateway device specified for your Site-to-Site VPN connection.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetVpnConnectionDeviceSampleConfigurationResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('GetVpnConnectionDeviceSampleConfiguration'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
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
