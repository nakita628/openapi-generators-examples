import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DisassociateEnclaveCertificateIamRoleResultSchema } from '../components'

export const actionDisassociateEnclaveCertificateIamRoleHandler = new Hono()
  .get(
    '/#Action=DisassociateEnclaveCertificateIamRole',
    describeRoute({
      operationId: 'GET_DisassociateEnclaveCertificateIamRole',
      description:
        "Disassociates an IAM role from an Certificate Manager (ACM) certificate. Disassociating an IAM role from an ACM certificate removes the Amazon S3 object that contains the certificate, certificate chain, and encrypted private key from the Amazon S3 bucket. It also revokes the IAM role's permission to use the KMS key used to encrypt the private key. This effectively revokes the role's permission to use the certificate.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DisassociateEnclaveCertificateIamRoleResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        CertificateArn: 'string',
        RoleArn: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DisassociateEnclaveCertificateIamRole'",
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
    '/#Action=DisassociateEnclaveCertificateIamRole',
    describeRoute({
      operationId: 'POST_DisassociateEnclaveCertificateIamRole',
      description:
        "Disassociates an IAM role from an Certificate Manager (ACM) certificate. Disassociating an IAM role from an ACM certificate removes the Amazon S3 object that contains the certificate, certificate chain, and encrypted private key from the Amazon S3 bucket. It also revokes the IAM role's permission to use the KMS key used to encrypt the private key. This effectively revokes the role's permission to use the certificate.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DisassociateEnclaveCertificateIamRoleResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'DisassociateEnclaveCertificateIamRole'", Version: "'2016-11-15'" }),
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
