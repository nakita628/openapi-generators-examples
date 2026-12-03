import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'

export const dbaasCaCertificateHandler = new Hono().get(
  '/dbaas-ca-certificate',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(z.object({ certificate: z.string().exactOptional() })),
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
