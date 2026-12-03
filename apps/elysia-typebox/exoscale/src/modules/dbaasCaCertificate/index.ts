import { Elysia } from 'elysia'
import { DbaasCaCertificateModel } from './model'

export const dbaasCaCertificate = new Elysia().get('/dbaas-ca-certificate', () => { throw new Error('Not implemented') }, {
  response: { 200: DbaasCaCertificateModel.getDbaasCaCertificateResponse200 },
  detail: {
    tags: ['dbaas'],
    summary: 'Get DBaaS CA Certificate',
    description:
      'Returns a CA Certificate required to reach a DBaaS service through a TLS-protected connection.',
    operationId: 'get-dbaas-ca-certificate',
  },
})
