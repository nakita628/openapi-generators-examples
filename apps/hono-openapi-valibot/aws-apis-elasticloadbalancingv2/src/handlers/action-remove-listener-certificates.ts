import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        ListenerArn: v.string(),
        Certificates: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  CertificateArn: v.intersect([
                    CertificateArnSchema,
                    v.pipe(
                      v.any(),
                      v.description('The Amazon Resource Name (ARN) of the certificate.'),
                    ),
                  ]),
                  IsDefault: v.intersect([
                    v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    v.pipe(
                      v.any(),
                      v.description(
                        'Indicates whether the certificate is the default certificate. Do not set this value when specifying a certificate as an input. This value is not included in the output when describing a listener, but is included when describing listener certificates.',
                      ),
                    ),
                  ]),
                }),
              ),
              v.description('Information about an SSL server certificate.'),
            ),
          ),
        ),
        Action: v.literal('RemoveListenerCertificates'),
        Version: v.literal('2015-12-01'),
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
    validator(
      'query',
      v.object({
        Action: v.literal('RemoveListenerCertificates'),
        Version: v.literal('2015-12-01'),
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
