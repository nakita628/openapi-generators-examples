import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        CertificateArn: v.string(),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('GetAssociatedEnclaveCertificateIamRoles'),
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
      v.object({
        Action: v.literal('GetAssociatedEnclaveCertificateIamRoles'),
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
