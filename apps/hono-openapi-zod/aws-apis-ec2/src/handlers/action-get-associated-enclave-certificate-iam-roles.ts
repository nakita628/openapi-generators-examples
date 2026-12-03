import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { GetAssociatedEnclaveCertificateIamRolesResultSchema } from '../components'

export const actionGetAssociatedEnclaveCertificateIamRolesHandler = new Hono()
  .get(
    '/#Action=GetAssociatedEnclaveCertificateIamRoles',
    describeRoute({
      operationId: 'GET_GetAssociatedEnclaveCertificateIamRoles',
      description:
        "Returns the IAM roles that are associated with the specified ACM (ACM) certificate. It also returns the name of the Amazon S3 bucket and the Amazon S3 object key where the certificate, certificate chain, and encrypted private key bundle are stored, and the ARN of the KMS key that's used to encrypt the private key.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetAssociatedEnclaveCertificateIamRolesResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        CertificateArn: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('GetAssociatedEnclaveCertificateIamRoles'),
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
    '/#Action=GetAssociatedEnclaveCertificateIamRoles',
    describeRoute({
      operationId: 'POST_GetAssociatedEnclaveCertificateIamRoles',
      description:
        "Returns the IAM roles that are associated with the specified ACM (ACM) certificate. It also returns the name of the Amazon S3 bucket and the Amazon S3 object key where the certificate, certificate chain, and encrypted private key bundle are stored, and the ARN of the KMS key that's used to encrypt the private key.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(GetAssociatedEnclaveCertificateIamRolesResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('GetAssociatedEnclaveCertificateIamRoles'),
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
