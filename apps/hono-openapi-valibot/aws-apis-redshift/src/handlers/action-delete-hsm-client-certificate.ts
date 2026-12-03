import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  HsmClientCertificateNotFoundFaultSchema,
  InvalidHsmClientCertificateStateFaultSchema,
} from '../components'

export const actionDeleteHsmClientCertificateHandler = new Hono()
  .get(
    '/#Action=DeleteHsmClientCertificate',
    describeRoute({
      operationId: 'GET_DeleteHsmClientCertificate',
      description: 'Deletes the specified HSM client certificate.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidHsmClientCertificateStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidHsmClientCertificateStateFaultSchema) },
          },
        },
        '481': {
          description: 'HsmClientCertificateNotFoundFault',
          content: { 'text/xml': { schema: resolver(HsmClientCertificateNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        HsmClientCertificateIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        Action: v.literal('DeleteHsmClientCertificate'),
        Version: v.literal('2012-12-01'),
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
    '/#Action=DeleteHsmClientCertificate',
    describeRoute({
      operationId: 'POST_DeleteHsmClientCertificate',
      description: 'Deletes the specified HSM client certificate.',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'InvalidHsmClientCertificateStateFault',
          content: {
            'text/xml': { schema: resolver(InvalidHsmClientCertificateStateFaultSchema) },
          },
        },
        '481': {
          description: 'HsmClientCertificateNotFoundFault',
          content: { 'text/xml': { schema: resolver(HsmClientCertificateNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('DeleteHsmClientCertificate'),
        Version: v.literal('2012-12-01'),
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
