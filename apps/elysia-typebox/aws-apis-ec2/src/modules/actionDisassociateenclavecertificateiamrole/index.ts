import { Elysia, t } from 'elysia'
import { ActionDisassociateenclavecertificateiamroleModel } from './model'

export const actionDisassociateenclavecertificateiamrole = new Elysia()
  .get('/#Action=DisassociateEnclaveCertificateIamRole', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisassociateenclavecertificateiamroleModel.GET_DisassociateEnclaveCertificateIamRoleQuery,
    headers:
      ActionDisassociateenclavecertificateiamroleModel.GET_DisassociateEnclaveCertificateIamRoleHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Disassociates an IAM role from an Certificate Manager (ACM) certificate. Disassociating an IAM role from an ACM certificate removes the Amazon S3 object that contains the certificate, certificate chain, and encrypted private key from the Amazon S3 bucket. It also revokes the IAM role's permission to use the KMS key used to encrypt the private key. This effectively revokes the role's permission to use the certificate.",
      operationId: 'GET_DisassociateEnclaveCertificateIamRole',
    },
  })
  .post('/#Action=DisassociateEnclaveCertificateIamRole', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDisassociateenclavecertificateiamroleModel.POST_DisassociateEnclaveCertificateIamRoleQuery,
    headers:
      ActionDisassociateenclavecertificateiamroleModel.POST_DisassociateEnclaveCertificateIamRoleHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Disassociates an IAM role from an Certificate Manager (ACM) certificate. Disassociating an IAM role from an ACM certificate removes the Amazon S3 object that contains the certificate, certificate chain, and encrypted private key from the Amazon S3 bucket. It also revokes the IAM role's permission to use the KMS key used to encrypt the private key. This effectively revokes the role's permission to use the certificate.",
      operationId: 'POST_DisassociateEnclaveCertificateIamRole',
    },
  })
