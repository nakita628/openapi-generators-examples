import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        HsmClientCertificateIdentifier: z.string().max(2147483647),
        Action: z.literal('DeleteHsmClientCertificate'),
        Version: z.literal('2012-12-01'),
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
      z.object({
        Action: z.literal('DeleteHsmClientCertificate'),
        Version: z.literal('2012-12-01'),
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
