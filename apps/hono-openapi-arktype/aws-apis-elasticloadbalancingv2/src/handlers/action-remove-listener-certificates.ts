import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ListenerNotFoundExceptionSchema,
  OperationNotPermittedExceptionSchema,
  RemoveListenerCertificatesOutputSchema,
  CertificateArnSchema,
} from '../components'

export const actionRemoveListenerCertificatesHandler = new Hono()
  .get(
    '/#Action=RemoveListenerCertificates',
    describeRoute({
      operationId: 'GET_RemoveListenerCertificates',
      description:
        'Removes the specified certificate from the certificate list for the specified HTTPS or TLS listener.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RemoveListenerCertificatesOutputSchema) } },
        },
        '480': {
          description: 'ListenerNotFoundException',
          content: { 'text/xml': { schema: resolver(ListenerNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'OperationNotPermittedException',
          content: { 'text/xml': { schema: resolver(OperationNotPermittedExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        ListenerArn: 'string',
        Certificates: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              'CertificateArn?': type(CertificateArnSchema).and(
                type('unknown').describe('The Amazon Resource Name (ARN) of the certificate.'),
              ),
              'IsDefault?': type(
                type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
                  /^(?:true|1|yes|on|y|enabled)$/i.test(data),
                ),
              ).and(
                type('unknown').describe(
                  'Indicates whether the certificate is the default certificate. Do not set this value when specifying a certificate as an input. This value is not included in the output when describing a listener, but is included when describing listener certificates.',
                ),
              ),
            }).describe('Information about an SSL server certificate.'),
          ).array(),
        ),
        Action: "'RemoveListenerCertificates'",
        Version: "'2015-12-01'",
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
    '/#Action=RemoveListenerCertificates',
    describeRoute({
      operationId: 'POST_RemoveListenerCertificates',
      description:
        'Removes the specified certificate from the certificate list for the specified HTTPS or TLS listener.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RemoveListenerCertificatesOutputSchema) } },
        },
        '480': {
          description: 'ListenerNotFoundException',
          content: { 'text/xml': { schema: resolver(ListenerNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'OperationNotPermittedException',
          content: { 'text/xml': { schema: resolver(OperationNotPermittedExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'RemoveListenerCertificates'", Version: "'2015-12-01'" })),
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
