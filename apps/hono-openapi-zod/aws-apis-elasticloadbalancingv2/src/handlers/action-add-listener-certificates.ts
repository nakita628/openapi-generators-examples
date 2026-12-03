import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AddListenerCertificatesOutputSchema,
  ListenerNotFoundExceptionSchema,
  TooManyCertificatesExceptionSchema,
  CertificateNotFoundExceptionSchema,
  CertificateArnSchema,
} from '../components'

export const actionAddListenerCertificatesHandler = new Hono()
  .get(
    '/#Action=AddListenerCertificates',
    describeRoute({
      operationId: 'GET_AddListenerCertificates',
      description:
        '<p>Adds the specified SSL server certificate to the certificate list for the specified HTTPS or TLS listener.</p> <p>If the certificate in already in the certificate list, the call is successful but the certificate is not added again.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html">HTTPS listeners</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html">TLS listeners</a> in the <i>Network Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AddListenerCertificatesOutputSchema) } },
        },
        '480': {
          description: 'ListenerNotFoundException',
          content: { 'text/xml': { schema: resolver(ListenerNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyCertificatesException',
          content: { 'text/xml': { schema: resolver(TooManyCertificatesExceptionSchema) } },
        },
        '482': {
          description: 'CertificateNotFoundException',
          content: { 'text/xml': { schema: resolver(CertificateNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ListenerArn: z.string(),
        Certificates: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .object({
                CertificateArn: z
                  .intersection(
                    CertificateArnSchema,
                    z
                      .any()
                      .meta({ description: 'The Amazon Resource Name (ARN) of the certificate.' }),
                  )
                  .exactOptional(),
                IsDefault: z
                  .intersection(
                    z.stringbool(),
                    z
                      .any()
                      .meta({
                        description:
                          'Indicates whether the certificate is the default certificate. Do not set this value when specifying a certificate as an input. This value is not included in the output when describing a listener, but is included when describing listener certificates.',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({ description: 'Information about an SSL server certificate.' }),
          ),
        ),
        Action: z.literal('AddListenerCertificates'),
        Version: z.literal('2015-12-01'),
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
    '/#Action=AddListenerCertificates',
    describeRoute({
      operationId: 'POST_AddListenerCertificates',
      description:
        '<p>Adds the specified SSL server certificate to the certificate list for the specified HTTPS or TLS listener.</p> <p>If the certificate in already in the certificate list, the call is successful but the certificate is not added again.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html">HTTPS listeners</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html">TLS listeners</a> in the <i>Network Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AddListenerCertificatesOutputSchema) } },
        },
        '480': {
          description: 'ListenerNotFoundException',
          content: { 'text/xml': { schema: resolver(ListenerNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TooManyCertificatesException',
          content: { 'text/xml': { schema: resolver(TooManyCertificatesExceptionSchema) } },
        },
        '482': {
          description: 'CertificateNotFoundException',
          content: { 'text/xml': { schema: resolver(CertificateNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('AddListenerCertificates'), Version: z.literal('2015-12-01') }),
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
