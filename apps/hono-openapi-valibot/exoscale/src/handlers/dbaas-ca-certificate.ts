import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as v from 'valibot'

export const dbaasCaCertificateHandler = new Hono().get(
  '/dbaas-ca-certificate',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(v.partial(v.object({ certificate: v.string() }))),
          },
        },
      },
    },
    description:
      'Returns a CA Certificate required to reach a DBaaS service through a TLS-protected connection.',
    summary: 'Get DBaaS CA Certificate',
    operationId: 'get-dbaas-ca-certificate',
  }),
  (c) => { throw new Error('Not implemented') },
)
