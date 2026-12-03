import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        VpnConnectionId: 'string',
        VpnConnectionDeviceTypeId: 'string',
        'InternetKeyExchangeVersion?': 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'GetVpnConnectionDeviceSampleConfiguration'",
        Version: "'2016-11-15'",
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
      type({ Action: "'GetVpnConnectionDeviceSampleConfiguration'", Version: "'2016-11-15'" }),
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
