import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        CertificateArn: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'GetAssociatedEnclaveCertificateIamRoles'",
        Version: "'2016-11-15'",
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
      type({ Action: "'GetAssociatedEnclaveCertificateIamRoles'", Version: "'2016-11-15'" }),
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
