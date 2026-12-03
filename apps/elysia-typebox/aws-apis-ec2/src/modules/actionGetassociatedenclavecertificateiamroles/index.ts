import { Elysia, t } from 'elysia'
import { ActionGetassociatedenclavecertificateiamrolesModel } from './model'

export const actionGetassociatedenclavecertificateiamroles = new Elysia()
  .get('/#Action=GetAssociatedEnclaveCertificateIamRoles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGetassociatedenclavecertificateiamrolesModel.GET_GetAssociatedEnclaveCertificateIamRolesQuery,
    headers:
      ActionGetassociatedenclavecertificateiamrolesModel.GET_GetAssociatedEnclaveCertificateIamRolesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Returns the IAM roles that are associated with the specified ACM (ACM) certificate. It also returns the name of the Amazon S3 bucket and the Amazon S3 object key where the certificate, certificate chain, and encrypted private key bundle are stored, and the ARN of the KMS key that's used to encrypt the private key.",
      operationId: 'GET_GetAssociatedEnclaveCertificateIamRoles',
    },
  })
  .post('/#Action=GetAssociatedEnclaveCertificateIamRoles', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGetassociatedenclavecertificateiamrolesModel.POST_GetAssociatedEnclaveCertificateIamRolesQuery,
    headers:
      ActionGetassociatedenclavecertificateiamrolesModel.POST_GetAssociatedEnclaveCertificateIamRolesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "Returns the IAM roles that are associated with the specified ACM (ACM) certificate. It also returns the name of the Amazon S3 bucket and the Amazon S3 object key where the certificate, certificate chain, and encrypted private key bundle are stored, and the ARN of the KMS key that's used to encrypt the private key.",
      operationId: 'POST_GetAssociatedEnclaveCertificateIamRoles',
    },
  })
