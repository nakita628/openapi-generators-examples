import { Elysia, t } from 'elysia'
import { CaModel } from './model'

export const ca = new Elysia().post(
  '/ca/:account/:service_id/sign',
  ({ params, headers, body }) => { throw new Error('Not implemented') },
  {
    params: CaModel.signParams,
    headers: CaModel.signHeaders,
    body: CaModel.signBody,
    response: {
      201: CaModel.signResponse201,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
      422: t.Void(),
    },
    detail: {
      tags: ['certificate authority'],
      summary: 'Gets a signed certificate from the configured Certificate Authority service.',
      description:
        'Gets a signed certificate from the configured Certificate Authority service.\n\nThe request must include a valid Certificate Signing Request, and a desired TTL in ISO 8601 format.\n\n*** IMPORTANT ***\nThis endpoint is part of an early implementation of support for using Conjur as a certificate\nauthority, and is currently available at the Community (or early alpha) level.\nThis endpoint is still subject to breaking changes in the future.\n',
      operationId: 'sign',
      security: [{ conjurAuth: [] }],
    },
  },
)
