import { Elysia } from 'elysia'
import { CertificateSchema } from '../../components/schemas'
import { CertificateModel } from './model'

export const certificate = new Elysia()
  .model({ Certificate: CertificateSchema })
  .get('/certificate/:type', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: CertificateModel.getCertificateByTypeParams,
    query: CertificateModel.getCertificateByTypeQuery,
    response: { 200: 'Certificate' },
    detail: {
      tags: ['Authentication'],
      summary: 'Get the latest certificate of a type',
      operationId: 'getCertificateByType',
    },
  })
