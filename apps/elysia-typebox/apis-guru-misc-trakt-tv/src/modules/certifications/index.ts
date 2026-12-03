import { Elysia, t } from 'elysia'
import { CertificationsModel } from './model'

export const certifications = new Elysia().get(
  '/certifications/:type',
  ({ params, headers }) => { throw new Error('Not implemented') },
  {
    params: CertificationsModel.GetCertificationsParams,
    headers: CertificationsModel.GetCertificationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Certifications'],
      summary: 'Get certifications',
      description: 'Get a list of all certifications, including names, slugs, and descriptions.',
      operationId: 'Get certifications',
    },
  },
)
