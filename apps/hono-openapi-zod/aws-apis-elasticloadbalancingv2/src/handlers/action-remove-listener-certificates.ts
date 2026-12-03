import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
        Action: z.literal('RemoveListenerCertificates'),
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
      z.object({
        Action: z.literal('RemoveListenerCertificates'),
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
