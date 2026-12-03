import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        VpnConnectionId: v.string(),
        VpnConnectionDeviceTypeId: v.string(),
        InternetKeyExchangeVersion: v.optional(v.string()),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('GetVpnConnectionDeviceSampleConfiguration'),
        Version: v.literal('2016-11-15'),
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
      v.object({
        Action: v.literal('GetVpnConnectionDeviceSampleConfiguration'),
        Version: v.literal('2016-11-15'),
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
