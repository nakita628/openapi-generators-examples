import { Elysia, t } from 'elysia'
import { ActionDeletehsmclientcertificateModel } from './model'

export const actionDeletehsmclientcertificate = new Elysia()
  .get('/#Action=DeleteHsmClientCertificate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletehsmclientcertificateModel.GET_DeleteHsmClientCertificateQuery,
    headers: ActionDeletehsmclientcertificateModel.GET_DeleteHsmClientCertificateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified HSM client certificate.',
      operationId: 'GET_DeleteHsmClientCertificate',
    },
  })
  .post('/#Action=DeleteHsmClientCertificate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletehsmclientcertificateModel.POST_DeleteHsmClientCertificateQuery,
    headers: ActionDeletehsmclientcertificateModel.POST_DeleteHsmClientCertificateHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified HSM client certificate.',
      operationId: 'POST_DeleteHsmClientCertificate',
    },
  })
