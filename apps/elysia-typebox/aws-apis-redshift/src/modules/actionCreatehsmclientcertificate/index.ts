import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreatehsmclientcertificateModel } from './model'

export const actionCreatehsmclientcertificate = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateHsmClientCertificate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatehsmclientcertificateModel.GET_CreateHsmClientCertificateQuery,
    headers: ActionCreatehsmclientcertificateModel.GET_CreateHsmClientCertificateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an HSM client certificate that an Amazon Redshift cluster will use to connect to the client\'s HSM in order to store and retrieve the keys used to encrypt the cluster databases.</p> <p>The command returns a public key, which you must store in the HSM. In addition to creating the HSM certificate, you must create an Amazon Redshift HSM configuration that provides a cluster the information needed to store and use encryption keys in the HSM. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html#working-with-HSM">Hardware Security Modules</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'GET_CreateHsmClientCertificate',
    },
  })
  .post('/#Action=CreateHsmClientCertificate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatehsmclientcertificateModel.POST_CreateHsmClientCertificateQuery,
    headers: ActionCreatehsmclientcertificateModel.POST_CreateHsmClientCertificateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an HSM client certificate that an Amazon Redshift cluster will use to connect to the client\'s HSM in order to store and retrieve the keys used to encrypt the cluster databases.</p> <p>The command returns a public key, which you must store in the HSM. In addition to creating the HSM certificate, you must create an Amazon Redshift HSM configuration that provides a cluster the information needed to store and use encryption keys in the HSM. For more information, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html#working-with-HSM">Hardware Security Modules</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'POST_CreateHsmClientCertificate',
    },
  })
