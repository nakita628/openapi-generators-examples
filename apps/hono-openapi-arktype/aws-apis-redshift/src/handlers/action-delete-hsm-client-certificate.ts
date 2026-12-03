import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        HsmClientCertificateIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'DeleteHsmClientCertificate'",
        Version: "'2012-12-01'",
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
    validator('query', type({ Action: "'DeleteHsmClientCertificate'", Version: "'2012-12-01'" })),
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
