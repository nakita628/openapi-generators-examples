import { Elysia, t } from 'elysia'
import { CertificateSchema, CertificateArnSchema, DefaultSchema } from '../../components/schemas'
import { ActionRemovelistenercertificatesModel } from './model'

export const actionRemovelistenercertificates = new Elysia()
  .model({
    Certificate: CertificateSchema,
    CertificateArn: CertificateArnSchema,
    Default: DefaultSchema,
  })
  .get('/#Action=RemoveListenerCertificates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemovelistenercertificatesModel.GET_RemoveListenerCertificatesQuery,
    headers: ActionRemovelistenercertificatesModel.GET_RemoveListenerCertificatesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Removes the specified certificate from the certificate list for the specified HTTPS or TLS listener.',
      operationId: 'GET_RemoveListenerCertificates',
    },
  })
  .post('/#Action=RemoveListenerCertificates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemovelistenercertificatesModel.POST_RemoveListenerCertificatesQuery,
    headers: ActionRemovelistenercertificatesModel.POST_RemoveListenerCertificatesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Removes the specified certificate from the certificate list for the specified HTTPS or TLS listener.',
      operationId: 'POST_RemoveListenerCertificates',
    },
  })
