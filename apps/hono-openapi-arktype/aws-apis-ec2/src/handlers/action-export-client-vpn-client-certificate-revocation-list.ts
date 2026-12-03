import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ExportClientVpnClientCertificateRevocationListResultSchema } from '../components'

export const actionExportClientVpnClientCertificateRevocationListHandler = new Hono()
  .get(
    '/#Action=ExportClientVpnClientCertificateRevocationList',
    describeRoute({
      operationId: 'GET_ExportClientVpnClientCertificateRevocationList',
      description:
        'Downloads the client certificate revocation list for the specified Client VPN endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(ExportClientVpnClientCertificateRevocationListResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        ClientVpnEndpointId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'ExportClientVpnClientCertificateRevocationList'",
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
    '/#Action=ExportClientVpnClientCertificateRevocationList',
    describeRoute({
      operationId: 'POST_ExportClientVpnClientCertificateRevocationList',
      description:
        'Downloads the client certificate revocation list for the specified Client VPN endpoint.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(ExportClientVpnClientCertificateRevocationListResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'ExportClientVpnClientCertificateRevocationList'", Version: "'2016-11-15'" }),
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
