import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ImportClientVpnClientCertificateRevocationListResultSchema } from '../components'

export const actionImportClientVpnClientCertificateRevocationListHandler = new Hono()
  .get(
    '/#Action=ImportClientVpnClientCertificateRevocationList',
    describeRoute({
      operationId: 'GET_ImportClientVpnClientCertificateRevocationList',
      description:
        '<p>Uploads a client certificate revocation list to the specified Client VPN endpoint. Uploading a client certificate revocation list overwrites the existing client certificate revocation list.</p> <p>Uploading a client certificate revocation list resets existing client connections.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(ImportClientVpnClientCertificateRevocationListResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ClientVpnEndpointId: v.string(),
        CertificateRevocationList: v.string(),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('ImportClientVpnClientCertificateRevocationList'),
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
    '/#Action=ImportClientVpnClientCertificateRevocationList',
    describeRoute({
      operationId: 'POST_ImportClientVpnClientCertificateRevocationList',
      description:
        '<p>Uploads a client certificate revocation list to the specified Client VPN endpoint. Uploading a client certificate revocation list overwrites the existing client certificate revocation list.</p> <p>Uploading a client certificate revocation list resets existing client connections.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': {
              schema: resolver(ImportClientVpnClientCertificateRevocationListResultSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('ImportClientVpnClientCertificateRevocationList'),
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
