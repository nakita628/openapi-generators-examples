import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        ClientVpnEndpointId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('ExportClientVpnClientCertificateRevocationList'),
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
      z.object({
        Action: z.literal('ExportClientVpnClientCertificateRevocationList'),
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
